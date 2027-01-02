// Novel wave-120 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerybastion, claimbastion, ultimatebastion, endowmentbastion, releasebastion, graduationbastion, dividendbastion, yieldbastion, panelbastion.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave120(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 120: forgery bastions, claim bastions, ultimate
// bastions, endowment bastions, release bastions, graduation
// bastions, dividend bastions, yield bastions, panel bastions.
// compound-auction bastion precedents + buyback compounding,
// claim bastion precedents + dissent compounding, ultimate
// bastion precedents + lock compounding, endowment bastion
// precedents + forfeit compounding, release bastion precedents
// + reprieve compounding, graduation bastion precedents +
// royalty compounding, dividend bastion precedents + reunion
// compounding, yield bastion precedents + resonance
// compounding, panel bastion precedents + sunset compounding.
// All composed into wave 1–119 state: the bastion cites the
// wave-118 turret skim pool by 15%), first-in-pair compounding
// marks that turret skim pool (+10% growth atop each new
// wave-118 turret skim pools. Bastion-suffixed law/mark aliases
// and counters complement wave 119's first-in-pair half: the
// plain compound-auction-compound-auction law/mark aliases and
// the ledger/charter/writ/decree/edict/mandate/ordinance/statute/
// dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/turret/bastion law/mark aliases already
// route to the older commands. Bastion-family names complement
// wave 119's first-in-pair half (plain 'tablet' already

cmd('forgerybastion', 'Provenance forgery-compound-auction-compound-auction bastion precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerybastion', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', compoundCounter: 'buybackCompoundAuctionCompoundAuctionBastionMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionBastionRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionBastionPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionbastionlaw', 'buybackcompoundauctioncompoundauctionbastionmark']);

cmd('claimbastion', 'Precedent claim-compound-auction-compound-auction bastion precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimbastion', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', compoundCounter: 'dissentCompoundAuctionCompoundAuctionBastionMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionBastionRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', precedentCounter: 'claimCompoundAuctionCompoundAuctionBastionPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionbastionlaw', 'dissentcompoundauctioncompoundauctionbastionmark']);

cmd('ultimatebastion', 'Raid ultimate-compound-auction-compound-auction bastion precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatebastion', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', compoundCounter: 'lockCompoundAuctionCompoundAuctionBastionMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionBastionRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionBastionPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionbastionlaw', 'lockcompoundauctioncompoundauctionbastionmark']);

cmd('endowmentbastion', 'Regent endowment-compound-auction-compound-auction bastion precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentbastion', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionBastionMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionBastionRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionBastionPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionbastionlaw', 'forfeitcompoundauctioncompoundauctionbastionmark']);

cmd('releasebastion', 'Stable league release-compound-auction-compound-auction bastion precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasebastion', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionBastionMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionBastionRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', precedentCounter: 'releaseCompoundAuctionCompoundAuctionBastionPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionbastionlaw', 'reprievecompoundauctioncompoundauctionbastionmark']);

cmd('graduationbastion', 'Lineage graduation-compound-auction-compound-auction bastion precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationbastion', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionBastionMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionBastionRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', precedentCounter: 'graduationCompoundAuctionCompoundAuctionBastionPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionbastionlaw', 'royaltycompoundauctioncompoundauctionbastionmark']);

cmd('dividendbastion', 'Pet syndicate dividend-compound-auction-compound-auction bastion precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendbastion', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', compoundCounter: 'reunionCompoundAuctionCompoundAuctionBastionMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionBastionRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', precedentCounter: 'dividendCompoundAuctionCompoundAuctionBastionPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionbastionlaw', 'reunioncompoundauctioncompoundauctionbastionmark']);

cmd('yieldbastion', 'Hunter guild hall yield-compound-auction-compound-auction bastion precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldbastion', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionBastionMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionBastionRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', precedentCounter: 'yieldCompoundAuctionCompoundAuctionBastionPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionbastionlaw', 'resonancecompoundauctioncompoundauctionbastionmark']);

cmd('panelbastion', 'Heir-war panel-compound-auction-compound-auction bastion precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelbastion', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionBastionMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionBastionRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTION', precedentCounter: 'panelCompoundAuctionCompoundAuctionBastionPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTION_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionbastionlaw', 'sunsetcompoundauctioncompoundauctionbastionmark']);
}
