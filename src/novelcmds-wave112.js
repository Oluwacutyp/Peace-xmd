// Novel wave-112 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryportcullis, claimportcullis, ultimateportcullis, endowmentportcullis, releaseportcullis, graduationportcullis, dividendportcullis, yieldportcullis, panelportcullis.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave112(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 112: forgery portcullises, claim portcullises, ultimate
// portcullises, endowment portcullises, release portcullises,
// graduation portcullises, dividend portcullises, yield portcullises,
// panel portcullises.
// compound-auction portcullis precedents + buyback compounding,
// claim portcullis precedents + dissent compounding, ultimate
// portcullis precedents + lock compounding, endowment portcullis
// precedents + forfeit compounding, release portcullis precedents
// + reprieve compounding, graduation portcullis precedents +
// royalty compounding, dividend portcullis precedents + reunion
// compounding, yield portcullis precedents + resonance
// compounding, panel portcullis precedents + sunset compounding.
// All composed into wave 1–111 state: the portcullis cites the
// wave-110 machicolation skim pool by 15%), first-in-pair compounding
// marks that machicolation skim pool (+10% growth atop each new
// wave 110 machicolation skim pools. Portcullis-suffixed law/mark aliases
// and counters complement wave 111's: the plain
// dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis law/mark aliases already
// route to the older commands. Portcullis-family names complement
// wave 111's first-in-pair half (plain 'tablet' already

cmd('forgeryportcullis', 'Provenance forgery-compound-auction-compound-auction portcullis precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryportcullis', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', compoundCounter: 'buybackCompoundAuctionCompoundAuctionPortcullisMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionPortcullisRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionPortcullisPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionportcullislaw', 'buybackcompoundauctioncompoundauctionportcullismark']);

cmd('claimportcullis', 'Precedent claim-compound-auction-compound-auction portcullis precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimportcullis', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', compoundCounter: 'dissentCompoundAuctionCompoundAuctionPortcullisMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionPortcullisRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', precedentCounter: 'claimCompoundAuctionCompoundAuctionPortcullisPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionportcullislaw', 'dissentcompoundauctioncompoundauctionportcullismark']);

cmd('ultimateportcullis', 'Raid ultimate-compound-auction-compound-auction portcullis precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateportcullis', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', compoundCounter: 'lockCompoundAuctionCompoundAuctionPortcullisMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionPortcullisRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionPortcullisPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionportcullislaw', 'lockcompoundauctioncompoundauctionportcullismark']);

cmd('endowmentportcullis', 'Regent endowment-compound-auction-compound-auction portcullis precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentportcullis', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionPortcullisMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionPortcullisRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionPortcullisPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionportcullislaw', 'forfeitcompoundauctioncompoundauctionportcullismark']);

cmd('releaseportcullis', 'Stable league release-compound-auction-compound-auction portcullis precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseportcullis', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionPortcullisMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionPortcullisRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', precedentCounter: 'releaseCompoundAuctionCompoundAuctionPortcullisPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionportcullislaw', 'reprievecompoundauctioncompoundauctionportcullismark']);

cmd('graduationportcullis', 'Lineage graduation-compound-auction-compound-auction portcullis precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationportcullis', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionPortcullisMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionPortcullisRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', precedentCounter: 'graduationCompoundAuctionCompoundAuctionPortcullisPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionportcullislaw', 'royaltycompoundauctioncompoundauctionportcullismark']);

cmd('dividendportcullis', 'Pet syndicate dividend-compound-auction-compound-auction portcullis precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendportcullis', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', compoundCounter: 'reunionCompoundAuctionCompoundAuctionPortcullisMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionPortcullisRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', precedentCounter: 'dividendCompoundAuctionCompoundAuctionPortcullisPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionportcullislaw', 'reunioncompoundauctioncompoundauctionportcullismark']);

cmd('yieldportcullis', 'Hunter guild hall yield-compound-auction-compound-auction portcullis precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldportcullis', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionPortcullisMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionPortcullisRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', precedentCounter: 'yieldCompoundAuctionCompoundAuctionPortcullisPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionportcullislaw', 'resonancecompoundauctioncompoundauctionportcullismark']);

cmd('panelportcullis', 'Heir-war panel-compound-auction-compound-auction portcullis precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelportcullis', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionPortcullisMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionPortcullisRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PORTCULLIS', precedentCounter: 'panelCompoundAuctionCompoundAuctionPortcullisPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_PORTCULLIS_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionportcullislaw', 'sunsetcompoundauctioncompoundauctionportcullismark']);
}
