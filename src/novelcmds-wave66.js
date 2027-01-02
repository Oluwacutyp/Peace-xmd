// Novel wave-66 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerydolmen, claimdolmen, ultimatedolmen, endowmentdolmen, releasedolmen, graduationdolmen, dividenddolmen, yielddolmen, paneldolmen.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave66(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 66: forgery dolmens, claim dolmens, ultimate dolmens,
// endowment dolmens, release dolmens, graduation dolmens,
// dividend dolmens, yield dolmens, panel dolmens.
// compound-auction dolmen precedents + buyback compounding,
// claim dolmen precedents + dissent compounding, ultimate
// dolmen precedents + lock compounding, endowment dolmen
// precedents + forfeit compounding, release dolmen precedents
// + reprieve compounding, graduation dolmen precedents +
// royalty compounding, dividend dolmen precedents + reunion
// compounding, yield dolmen precedents + resonance compounding,
// panel dolmen precedents + sunset compounding.
// All composed into wave 1–65 state: the dolmen cites the
// wave-64 menhir skim pool by 15%), first-in-pair compounding
// marks that menhir skim pool (+10% growth atop each new
// levels.
// Reuses the wave 23 compoundPrecedentCmd body over wave 64
// counters complement wave 65's: the plain compound-auction-
// compound-auction law/mark aliases and the ledger/charter/
// tome/scroll/stele/obelisk/monolith/pylon/menhir law/mark
// aliases already route to the older commands. Plain 'tablet'
// already routes to .enlighten and is never a family name;
// plain 'dolmen'/'dolmens'/'sectdolmen' stay free.

cmd('forgerydolmen', 'Provenance forgery-compound-auction-compound-auction dolmen precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerydolmen', icon: '👑🏺🗿💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', compoundCounter: 'buybackCompoundAuctionCompoundAuctionDolmenMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionDolmenRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionDolmenPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctiondolmenlaw', 'buybackcompoundauctioncompoundauctiondolmenmark']);

cmd('claimdolmen', 'Precedent claim-compound-auction-compound-auction dolmen precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimdolmen', icon: '👑⚖️⛓️📈💎🗿🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', compoundCounter: 'dissentCompoundAuctionCompoundAuctionDolmenMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionDolmenRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', precedentCounter: 'claimCompoundAuctionCompoundAuctionDolmenPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctiondolmenlaw', 'dissentcompoundauctioncompoundauctiondolmenmark']);

cmd('ultimatedolmen', 'Raid ultimate-compound-auction-compound-auction dolmen precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatedolmen', icon: '🏷️🌕🔒💥🔨🗿', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', compoundCounter: 'lockCompoundAuctionCompoundAuctionDolmenMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionDolmenRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionDolmenPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctiondolmenlaw', 'lockcompoundauctioncompoundauctiondolmenmark']);

cmd('endowmentdolmen', 'Regent endowment-compound-auction-compound-auction dolmen precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentdolmen', icon: '🏛️👑⚖️🔨🗿💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionDolmenMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionDolmenRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionDolmenPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctiondolmenlaw', 'forfeitcompoundauctioncompoundauctiondolmenmark']);

cmd('releasedolmen', 'Stable league release-compound-auction-compound-auction dolmen precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasedolmen', icon: '🐎⬆️🕊️🔨💎🗿', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionDolmenMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionDolmenRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', precedentCounter: 'releaseCompoundAuctionCompoundAuctionDolmenPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctiondolmenlaw', 'reprievecompoundauctioncompoundauctiondolmenmark']);

cmd('graduationdolmen', 'Lineage graduation-compound-auction-compound-auction dolmen precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationdolmen', icon: '💉🎓🗿🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionDolmenMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionDolmenRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', precedentCounter: 'graduationCompoundAuctionCompoundAuctionDolmenPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctiondolmenlaw', 'royaltycompoundauctioncompoundauctiondolmenmark']);

cmd('dividenddolmen', 'Pet syndicate dividend-compound-auction-compound-auction dolmen precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividenddolmen', icon: '🐾🤝🪑🔨💎🗿', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', compoundCounter: 'reunionCompoundAuctionCompoundAuctionDolmenMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionDolmenRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', precedentCounter: 'dividendCompoundAuctionCompoundAuctionDolmenPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctiondolmenlaw', 'reunioncompoundauctioncompoundauctiondolmenmark']);

cmd('yielddolmen', 'Hunter guild hall yield-compound-auction-compound-auction dolmen precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yielddolmen', icon: '🎯🏛️👑🎼🔔🗿🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionDolmenMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionDolmenRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', precedentCounter: 'yieldCompoundAuctionCompoundAuctionDolmenPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctiondolmenlaw', 'resonancecompoundauctioncompoundauctiondolmenmark']);

cmd('paneldolmen', 'Heir-war panel-compound-auction-compound-auction dolmen precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'paneldolmen', icon: '🕊️🔏🗿💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionDolmenMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionDolmenRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-DOLMEN', precedentCounter: 'panelCompoundAuctionCompoundAuctionDolmenPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_DOLMEN_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctiondolmenlaw', 'sunsetcompoundauctioncompoundauctiondolmenmark']);
}
