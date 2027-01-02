// Novel wave-130 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerycurtain, claimcurtain, ultimatecurtain, endowmentcurtain, releasecurtain, graduationcurtain, dividendcurtain, yieldcurtain, panelcurtain.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave130(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 130: forgery curtains, claim curtains, ultimate
// curtains, endowment curtains, release curtains, graduation
// curtains, dividend curtains, yield curtains, panel curtains.
// compound-auction curtain precedents + buyback compounding,
// claim curtain precedents + dissent compounding, ultimate
// curtain precedents + lock compounding, endowment curtain
// precedents + forfeit compounding, release curtain precedents
// + reprieve compounding, graduation curtain precedents +
// royalty compounding, dividend curtain precedents + reunion
// compounding, yield curtain precedents + resonance
// compounding, panel curtain precedents + sunset compounding.
// All composed into wave 1–129 state: the curtain cites the
// wave-128 casemate skim pool by 15%), first-in-pair compounding
// marks that casemate skim pool (+10% growth atop each new
// wave-128 casemate skim pools. Curtain-suffixed law/mark aliases
// and counters complement wave 129's first-in-pair half: the
// route to the older commands. Curtain-family names complement
// wave 129's first-in-pair half (plain 'tablet' already

cmd('forgerycurtain', 'Provenance forgery-compound-auction-compound-auction curtain precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerycurtain', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', compoundCounter: 'buybackCompoundAuctionCompoundAuctionCurtainMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionCurtainRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionCurtainPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctioncurtainlaw', 'buybackcompoundauctioncompoundauctioncurtainmark']);

cmd('claimcurtain', 'Precedent claim-compound-auction-compound-auction curtain precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimcurtain', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', compoundCounter: 'dissentCompoundAuctionCompoundAuctionCurtainMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionCurtainRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', precedentCounter: 'claimCompoundAuctionCompoundAuctionCurtainPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctioncurtainlaw', 'dissentcompoundauctioncompoundauctioncurtainmark']);

cmd('ultimatecurtain', 'Raid ultimate-compound-auction-compound-auction curtain precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatecurtain', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', compoundCounter: 'lockCompoundAuctionCompoundAuctionCurtainMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionCurtainRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionCurtainPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctioncurtainlaw', 'lockcompoundauctioncompoundauctioncurtainmark']);

cmd('endowmentcurtain', 'Regent endowment-compound-auction-compound-auction curtain precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentcurtain', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionCurtainMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionCurtainRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionCurtainPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctioncurtainlaw', 'forfeitcompoundauctioncompoundauctioncurtainmark']);

cmd('releasecurtain', 'Stable league release-compound-auction-compound-auction curtain precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasecurtain', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionCurtainMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionCurtainRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', precedentCounter: 'releaseCompoundAuctionCompoundAuctionCurtainPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctioncurtainlaw', 'reprievecompoundauctioncompoundauctioncurtainmark']);

cmd('graduationcurtain', 'Lineage graduation-compound-auction-compound-auction curtain precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationcurtain', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionCurtainMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionCurtainRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', precedentCounter: 'graduationCompoundAuctionCompoundAuctionCurtainPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctioncurtainlaw', 'royaltycompoundauctioncompoundauctioncurtainmark']);

cmd('dividendcurtain', 'Pet syndicate dividend-compound-auction-compound-auction curtain precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendcurtain', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', compoundCounter: 'reunionCompoundAuctionCompoundAuctionCurtainMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionCurtainRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', precedentCounter: 'dividendCompoundAuctionCompoundAuctionCurtainPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctioncurtainlaw', 'reunioncompoundauctioncompoundauctioncurtainmark']);

cmd('yieldcurtain', 'Hunter guild hall yield-compound-auction-compound-auction curtain precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldcurtain', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionCurtainMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionCurtainRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', precedentCounter: 'yieldCompoundAuctionCompoundAuctionCurtainPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctioncurtainlaw', 'resonancecompoundauctioncompoundauctioncurtainmark']);

cmd('panelcurtain', 'Heir-war panel-compound-auction-compound-auction curtain precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelcurtain', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionCurtainMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionCurtainRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', precedentCounter: 'panelCompoundAuctionCompoundAuctionCurtainPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctioncurtainlaw', 'sunsetcompoundauctioncompoundauctioncurtainmark']);
}
