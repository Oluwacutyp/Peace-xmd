// Novel wave-39 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackedict, dissentedict, lockedict, forfeitedict, reprieveedict, royaltyedict, reunionedict, resonanceedict, sunsetedict.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave39(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 39: buyback edicts, dissent edicts, lock edicts,
// forfeit edicts, reprieve edicts, royalty edicts, reunion
// edicts, resonance edicts, sunset edicts.
// Compound-auction-compound-auction edict precedents /
// compound-auction edict precedents + forgery compounding,
// dissent edict precedents + claim compounding, lock edict
// precedents + ultimate compounding, forfeit edict precedents
// + endowment compounding, reprieve edict precedents + release
// compounding, royalty edict precedents + graduation
// compounding, reunion edict precedents + dividend
// compounding, resonance edict precedents + yield compounding,
// sunset edict precedents + panel compounding. All composed
// into wave 1–38 state: the edict cites the
// wave-37 decree skim pool by 15%), partner compounding marks
// that edict skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave 37
// decree skim pools. Edict-suffixed mark/law aliases and
// charter-mark aliases to wave-33 charters, the writ-mark/
// writ-law aliases to wave-35 writs and the decree-mark/
// decree-law aliases to wave-37 decrees. No edict-family name
// existed in the registry before this wave.

cmd('buybackedict', 'Provenance buyback-compound-auction-compound-auction edict precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackedict', icon: '👑🏺📜🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionEdictMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionEdictRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', precedentCounter: 'buybackCompoundAuctionCompoundAuctionEdictPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionedictlaw', 'forgerycompoundauctioncompoundauctionedictmark']);

cmd('dissentedict', 'Precedent dissent-compound-auction-compound-auction edict precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentedict', icon: '👑⚖️📜🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', compoundCounter: 'claimCompoundAuctionCompoundAuctionEdictMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionEdictRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', precedentCounter: 'dissentCompoundAuctionCompoundAuctionEdictPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionedictlaw', 'claimcompoundauctioncompoundauctionedictmark']);

cmd('lockedict', 'Raid lock-compound-auction-compound-auction edict precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockedict', icon: '🏷️🌕🔒📜🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionEdictMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionEdictRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', precedentCounter: 'lockCompoundAuctionCompoundAuctionEdictPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionedictlaw', 'ultimatecompoundauctioncompoundauctionedictmark']);

cmd('forfeitedict', 'Regent forfeit-compound-auction-compound-auction edict precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitedict', icon: '🏛️👑⚖️🔨📜💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionEdictMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionEdictRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionEdictPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionedictlaw', 'endowmentcompoundauctioncompoundauctionedictmark']);

cmd('reprieveedict', 'Stable league reprieve-compound-auction-compound-auction edict precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveedict', icon: '🐎⬆️🕊️📜🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', compoundCounter: 'releaseCompoundAuctionCompoundAuctionEdictMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionEdictRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionEdictPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionedictlaw', 'releasecompoundauctioncompoundauctionedictmark']);

cmd('royaltyedict', 'Patent royalty-compound-auction-compound-auction edict precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyedict', icon: '☠️📜⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', compoundCounter: 'graduationCompoundAuctionCompoundAuctionEdictMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionEdictRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionEdictPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionedictlaw', 'graduationcompoundauctioncompoundauctionedictmark']);

cmd('reunionedict', 'Pet syndicate reunion-compound-auction-compound-auction edict precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionedict', icon: '🐾🤝↩️📜🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', compoundCounter: 'dividendCompoundAuctionCompoundAuctionEdictMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionEdictRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', precedentCounter: 'reunionCompoundAuctionCompoundAuctionEdictPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionedictlaw', 'dividendcompoundauctioncompoundauctionedictmark']);

cmd('resonanceedict', 'Hunter guild hall resonance-compound-auction-compound-auction edict precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceedict', icon: '🎯🏛️👑🎼🔔📜', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', compoundCounter: 'yieldCompoundAuctionCompoundAuctionEdictMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionEdictRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionEdictPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionedictlaw', 'yieldcompoundauctioncompoundauctionedictmark']);

cmd('sunsetedict', 'Heir-war sunset-compound-auction-compound-auction edict precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetedict', icon: '👑🌑🕊️🌇📜🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', compoundCounter: 'panelCompoundAuctionCompoundAuctionEdictMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionEdictRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-EDICT', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionEdictPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_EDICT_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionedictlaw', 'panelcompoundauctioncompoundauctionedictmark']);
}
