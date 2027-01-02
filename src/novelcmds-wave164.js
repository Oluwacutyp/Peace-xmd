// Novel wave-164 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryterreplein, claimterreplein, ultimateterreplein, endowmentterreplein, releaseterreplein, graduationterreplein, dividendterreplein, yieldterreplein, panelterreplein.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave164(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 164: forgery terrepleins, claim terrepleins, ultimate
// terrepleins, endowment terrepleins, release terrepleins, graduation
// terrepleins, dividend terrepleins, yield terrepleins, panel terrepleins.
// compound-auction terreplein precedents + buyback compounding,
// claim terreplein precedents + dissent compounding, ultimate
// terreplein precedents + lock compounding, endowment terreplein
// precedents + forfeit compounding, release terreplein precedents
// + reprieve compounding, graduation terreplein precedents +
// royalty compounding, dividend terreplein precedents + reunion
// compounding, yield terreplein precedents + resonance
// compounding, panel terreplein precedents + sunset compounding.
// All composed into wave 1–163 state: the terreplein cites the
// wave-162 banquette skim pool by 15%), first-in-pair compounding
// marks that banquette skim pool (+10% growth atop each new
// wave-162 banquette skim pools. Terreplein-suffixed law/mark aliases
// and counters complement wave 163's first-in-pair half: the
// route to the older commands. Terreplein-family names complement
// wave 163's first-in-pair half (plain 'tablet' already

cmd('forgeryterreplein', 'Provenance forgery-compound-auction-compound-auction terreplein precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryterreplein', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', compoundCounter: 'buybackCompoundAuctionCompoundAuctionTerrepleinMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionTerrepleinRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionTerrepleinPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionterrepleinlaw', 'buybackcompoundauctioncompoundauctionterrepleinmark']);

cmd('claimterreplein', 'Precedent claim-compound-auction-compound-auction terreplein precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimterreplein', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', compoundCounter: 'dissentCompoundAuctionCompoundAuctionTerrepleinMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionTerrepleinRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', precedentCounter: 'claimCompoundAuctionCompoundAuctionTerrepleinPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionterrepleinlaw', 'dissentcompoundauctioncompoundauctionterrepleinmark']);

cmd('ultimateterreplein', 'Raid ultimate-compound-auction-compound-auction terreplein precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateterreplein', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', compoundCounter: 'lockCompoundAuctionCompoundAuctionTerrepleinMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionTerrepleinRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionTerrepleinPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionterrepleinlaw', 'lockcompoundauctioncompoundauctionterrepleinmark']);

cmd('endowmentterreplein', 'Regent endowment-compound-auction-compound-auction terreplein precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentterreplein', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionTerrepleinMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionTerrepleinRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionTerrepleinPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionterrepleinlaw', 'forfeitcompoundauctioncompoundauctionterrepleinmark']);

cmd('releaseterreplein', 'Stable league release-compound-auction-compound-auction terreplein precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseterreplein', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionTerrepleinMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionTerrepleinRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', precedentCounter: 'releaseCompoundAuctionCompoundAuctionTerrepleinPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionterrepleinlaw', 'reprievecompoundauctioncompoundauctionterrepleinmark']);

cmd('graduationterreplein', 'Lineage graduation-compound-auction-compound-auction terreplein precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationterreplein', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionTerrepleinMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionTerrepleinRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', precedentCounter: 'graduationCompoundAuctionCompoundAuctionTerrepleinPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionterrepleinlaw', 'royaltycompoundauctioncompoundauctionterrepleinmark']);

cmd('dividendterreplein', 'Pet syndicate dividend-compound-auction-compound-auction terreplein precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendterreplein', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', compoundCounter: 'reunionCompoundAuctionCompoundAuctionTerrepleinMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionTerrepleinRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', precedentCounter: 'dividendCompoundAuctionCompoundAuctionTerrepleinPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionterrepleinlaw', 'reunioncompoundauctioncompoundauctionterrepleinmark']);

cmd('yieldterreplein', 'Hunter guild hall yield-compound-auction-compound-auction terreplein precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldterreplein', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionTerrepleinMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionTerrepleinRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', precedentCounter: 'yieldCompoundAuctionCompoundAuctionTerrepleinPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionterrepleinlaw', 'resonancecompoundauctioncompoundauctionterrepleinmark']);

cmd('panelterreplein', 'Heir-war panel-compound-auction-compound-auction terreplein precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelterreplein', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionTerrepleinMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionTerrepleinRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-TERREPLEIN', precedentCounter: 'panelCompoundAuctionCompoundAuctionTerrepleinPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_TERREPLEIN_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionterrepleinlaw', 'sunsetcompoundauctioncompoundauctionterrepleinmark']);
}
