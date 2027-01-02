// Novel wave-154 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryredan, claimredan, ultimateredan, endowmentredan, releaseredan, graduationredan, dividendredan, yieldredan, panelredan.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave154(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 154: forgery redans, claim redans, ultimate
// redans, endowment redans, release redans, graduation
// redans, dividend redans, yield redans, panel redans.
// compound-auction redan precedents + buyback compounding,
// claim redan precedents + dissent compounding, ultimate
// redan precedents + lock compounding, endowment redan
// precedents + forfeit compounding, release redan precedents
// + reprieve compounding, graduation redan precedents +
// royalty compounding, dividend redan precedents + reunion
// compounding, yield redan precedents + resonance
// compounding, panel redan precedents + sunset compounding.
// All composed into wave 1–153 state: the redan cites the
// wave-152 fleche skim pool by 15%), first-in-pair compounding
// marks that fleche skim pool (+10% growth atop each new
// wave-152 fleche skim pools. Redan-suffixed law/mark aliases
// and counters complement wave 153's first-in-pair half: the
// route to the older commands. Redan-family names complement
// wave 153's first-in-pair half (plain 'tablet' already

cmd('forgeryredan', 'Provenance forgery-compound-auction-compound-auction redan precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryredan', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', compoundCounter: 'buybackCompoundAuctionCompoundAuctionRedanMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionRedanRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionRedanPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionredanlaw', 'buybackcompoundauctioncompoundauctionredanmark']);

cmd('claimredan', 'Precedent claim-compound-auction-compound-auction redan precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimredan', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', compoundCounter: 'dissentCompoundAuctionCompoundAuctionRedanMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionRedanRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', precedentCounter: 'claimCompoundAuctionCompoundAuctionRedanPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionredanlaw', 'dissentcompoundauctioncompoundauctionredanmark']);

cmd('ultimateredan', 'Raid ultimate-compound-auction-compound-auction redan precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateredan', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', compoundCounter: 'lockCompoundAuctionCompoundAuctionRedanMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionRedanRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionRedanPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionredanlaw', 'lockcompoundauctioncompoundauctionredanmark']);

cmd('endowmentredan', 'Regent endowment-compound-auction-compound-auction redan precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentredan', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionRedanMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionRedanRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionRedanPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionredanlaw', 'forfeitcompoundauctioncompoundauctionredanmark']);

cmd('releaseredan', 'Stable league release-compound-auction-compound-auction redan precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseredan', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionRedanMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionRedanRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', precedentCounter: 'releaseCompoundAuctionCompoundAuctionRedanPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionredanlaw', 'reprievecompoundauctioncompoundauctionredanmark']);

cmd('graduationredan', 'Lineage graduation-compound-auction-compound-auction redan precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationredan', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionRedanMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionRedanRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', precedentCounter: 'graduationCompoundAuctionCompoundAuctionRedanPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionredanlaw', 'royaltycompoundauctioncompoundauctionredanmark']);

cmd('dividendredan', 'Pet syndicate dividend-compound-auction-compound-auction redan precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendredan', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', compoundCounter: 'reunionCompoundAuctionCompoundAuctionRedanMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionRedanRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', precedentCounter: 'dividendCompoundAuctionCompoundAuctionRedanPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionredanlaw', 'reunioncompoundauctioncompoundauctionredanmark']);

cmd('yieldredan', 'Hunter guild hall yield-compound-auction-compound-auction redan precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldredan', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionRedanMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionRedanRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', precedentCounter: 'yieldCompoundAuctionCompoundAuctionRedanPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionredanlaw', 'resonancecompoundauctioncompoundauctionredanmark']);

cmd('panelredan', 'Heir-war panel-compound-auction-compound-auction redan precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelredan', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionRedanMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionRedanRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', precedentCounter: 'panelCompoundAuctionCompoundAuctionRedanPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionredanlaw', 'sunsetcompoundauctioncompoundauctionredanmark']);
}
