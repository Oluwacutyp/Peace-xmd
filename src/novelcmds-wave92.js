// Novel wave-92 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerybroch, claimbroch, ultimatebroch, endowmentbroch, releasebroch, graduationbroch, dividendbroch, yieldbroch, panelbroch.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave92(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 92: forgery brochs, claim brochs, ultimate
// brochs, endowment brochs, release brochs, graduation
// brochs, dividend brochs, yield brochs, panel brochs.
// compound-auction broch precedents + buyback compounding,
// claim broch precedents + dissent compounding, ultimate
// broch precedents + lock compounding, endowment broch
// precedents + forfeit compounding, release broch precedents
// + reprieve compounding, graduation broch precedents +
// royalty compounding, dividend broch precedents + reunion
// compounding, yield broch precedents + resonance
// compounding, panel broch precedents + sunset compounding.
// All composed into wave 1–91 state: the broch cites the
// wave-90 quern skim pool by 15%), first-in-pair compounding
// marks that quern skim pool (+10% growth atop each new
// wave 90 quern skim pools. Broch-suffixed law/mark aliases
// and counters complement wave 91's: the plain
// compound-auction-compound-auction law/mark aliases and the
// ledger/charter/writ/decree/edict/mandate/ordinance/statute/
// canon/codex/tome/scroll/stele/obelisk/monolith/pylon/menhir/
// dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern law/mark aliases already
// in the registry before wave 91 (plain 'tablet' already

cmd('forgerybroch', 'Provenance forgery-compound-auction-compound-auction broch precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerybroch', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', compoundCounter: 'buybackCompoundAuctionCompoundAuctionBrochMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionBrochRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionBrochPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionbrochlaw', 'buybackcompoundauctioncompoundauctionbrochmark']);

cmd('claimbroch', 'Precedent claim-compound-auction-compound-auction broch precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimbroch', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', compoundCounter: 'dissentCompoundAuctionCompoundAuctionBrochMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionBrochRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', precedentCounter: 'claimCompoundAuctionCompoundAuctionBrochPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionbrochlaw', 'dissentcompoundauctioncompoundauctionbrochmark']);

cmd('ultimatebroch', 'Raid ultimate-compound-auction-compound-auction broch precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatebroch', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', compoundCounter: 'lockCompoundAuctionCompoundAuctionBrochMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionBrochRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionBrochPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionbrochlaw', 'lockcompoundauctioncompoundauctionbrochmark']);

cmd('endowmentbroch', 'Regent endowment-compound-auction-compound-auction broch precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentbroch', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionBrochMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionBrochRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionBrochPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionbrochlaw', 'forfeitcompoundauctioncompoundauctionbrochmark']);

cmd('releasebroch', 'Stable league release-compound-auction-compound-auction broch precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasebroch', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionBrochMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionBrochRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', precedentCounter: 'releaseCompoundAuctionCompoundAuctionBrochPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionbrochlaw', 'reprievecompoundauctioncompoundauctionbrochmark']);

cmd('graduationbroch', 'Lineage graduation-compound-auction-compound-auction broch precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationbroch', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionBrochMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionBrochRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', precedentCounter: 'graduationCompoundAuctionCompoundAuctionBrochPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionbrochlaw', 'royaltycompoundauctioncompoundauctionbrochmark']);

cmd('dividendbroch', 'Pet syndicate dividend-compound-auction-compound-auction broch precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendbroch', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', compoundCounter: 'reunionCompoundAuctionCompoundAuctionBrochMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionBrochRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', precedentCounter: 'dividendCompoundAuctionCompoundAuctionBrochPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionbrochlaw', 'reunioncompoundauctioncompoundauctionbrochmark']);

cmd('yieldbroch', 'Hunter guild hall yield-compound-auction-compound-auction broch precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldbroch', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionBrochMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionBrochRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', precedentCounter: 'yieldCompoundAuctionCompoundAuctionBrochPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionbrochlaw', 'resonancecompoundauctioncompoundauctionbrochmark']);

cmd('panelbroch', 'Heir-war panel-compound-auction-compound-auction broch precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelbroch', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionBrochMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionBrochRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BROCH', precedentCounter: 'panelCompoundAuctionCompoundAuctionBrochPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_BROCH_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionbrochlaw', 'sunsetcompoundauctioncompoundauctionbrochmark']);
}
