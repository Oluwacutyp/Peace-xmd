// Novel wave-40 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryedict, claimedict, ultimateedict, endowmentedict, releaseedict, graduationedict, dividendedict, yieldedict, paneledict.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave40(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 40: forgery edicts, claim edicts, ultimate edicts,
// endowment edicts, release edicts, graduation edicts,
// dividend edicts, yield edicts, panel edicts.
// compound-auction edict precedents + buyback compounding,
// claim edict precedents + dissent compounding, ultimate
// edict precedents + lock compounding, endowment edict
// precedents + forfeit compounding, release edict precedents
// + reprieve compounding, graduation edict precedents +
// royalty compounding, dividend edict precedents + reunion
// compounding, yield edict precedents + resonance compounding,
// panel edict precedents + sunset compounding. All composed
// into wave 1–39 state: the edict cites the
// wave-38 decree skim pool by 15%), first-in-pair compounding
// marks that decree skim pool (+10% growth atop each new
// skim), and the royalty claim collects skim + citations and
// writes fresh law back into the precedent pool. VIP dormant,
// gear combat-only (races/raids/duels grade the body), body
// levels. Reuses the wave 23 compoundPrecedentCmd body over
// wave 38 decree skim pools. Edict-suffixed mark/law aliases
// and counters: the plain compound-auction-compound-auction
// law/mark aliases already route to the wave-32 ledger
// commands, the charter-mark aliases to wave-34 charters, the
// writ-mark/writ-law aliases to wave-36 writs, the
// decree-mark/decree-law aliases to wave-38 decrees and the
// wave-39 edict-law/edict-mark aliases to first-in-pair
// edicts. Plain 'edict'/'edicts'/'sectedict' stay free.

cmd('forgeryedict', 'Provenance forgery-compound-auction-compound-auction edict precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryedict', icon: '👑🏺📜💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', compoundCounter: 'buybackCompoundAuctionCompoundAuctionEdictMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionEdictRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionEdictPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionedictlaw', 'buybackcompoundauctioncompoundauctionedictmark']);

cmd('claimedict', 'Precedent claim-compound-auction-compound-auction edict precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimedict', icon: '👑⚖️⛓️📈💎🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', compoundCounter: 'dissentCompoundAuctionCompoundAuctionEdictMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionEdictRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', precedentCounter: 'claimCompoundAuctionCompoundAuctionEdictPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionedictlaw', 'dissentcompoundauctioncompoundauctionedictmark']);

cmd('ultimateedict', 'Raid ultimate-compound-auction-compound-auction edict precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateedict', icon: '🏷️🌕🔒💥🔨📜', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', compoundCounter: 'lockCompoundAuctionCompoundAuctionEdictMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionEdictRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionEdictPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionedictlaw', 'lockcompoundauctioncompoundauctionedictmark']);

cmd('endowmentedict', 'Regent endowment-compound-auction-compound-auction edict precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentedict', icon: '🏛️👑⚖️🔨📜💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionEdictMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionEdictRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionEdictPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionedictlaw', 'forfeitcompoundauctioncompoundauctionedictmark']);

cmd('releaseedict', 'Stable league release-compound-auction-compound-auction edict precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseedict', icon: '🐎⬆️🕊️🔨💎📜', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionEdictMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionEdictRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', precedentCounter: 'releaseCompoundAuctionCompoundAuctionEdictPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionedictlaw', 'reprievecompoundauctioncompoundauctionedictmark']);

cmd('graduationedict', 'Lineage graduation-compound-auction-compound-auction edict precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationedict', icon: '💉🎓📜🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionEdictMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionEdictRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', precedentCounter: 'graduationCompoundAuctionCompoundAuctionEdictPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionedictlaw', 'royaltycompoundauctioncompoundauctionedictmark']);

cmd('dividendedict', 'Pet syndicate dividend-compound-auction-compound-auction edict precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendedict', icon: '🐾🤝🪑🔨💎📜', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', compoundCounter: 'reunionCompoundAuctionCompoundAuctionEdictMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionEdictRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', precedentCounter: 'dividendCompoundAuctionCompoundAuctionEdictPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionedictlaw', 'reunioncompoundauctioncompoundauctionedictmark']);

cmd('yieldedict', 'Hunter guild hall yield-compound-auction-compound-auction edict precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldedict', icon: '🎯🏛️👑🎼🔔🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionEdictMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionEdictRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', precedentCounter: 'yieldCompoundAuctionCompoundAuctionEdictPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionedictlaw', 'resonancecompoundauctioncompoundauctionedictmark']);

cmd('paneledict', 'Heir-war panel-compound-auction-compound-auction edict precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'paneledict', icon: '🕊️🔏📜💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionEdictMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionEdictRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', precedentCounter: 'panelCompoundAuctionCompoundAuctionEdictPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionedictlaw', 'sunsetcompoundauctioncompoundauctionedictmark']);
}
