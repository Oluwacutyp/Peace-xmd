// Novel wave-169 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackberm, dissentberm, lockberm, forfeitberm, reprieveberm, royaltyberm, reunionberm, resonanceberm, sunsetberm.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave169(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 169: buyback berms, dissent berms, lock
// berms, forfeit berms, reprieve berms, royalty
// berms, reunion berms, resonance berms, sunset
// berms.
// Compound-auction-compound-auction berm precedents /
// compound-auction berm precedents + forgery compounding,
// dissent berm precedents + claim compounding, lock berm
// precedents + ultimate compounding, forfeit berm precedents
// + endowment compounding, reprieve berm precedents +
// release compounding, royalty berm precedents + graduation
// compounding, reunion berm precedents + dividend
// compounding, resonance berm precedents + yield
// compounding, sunset berm precedents + panel compounding.
// All composed into wave 1–168 state: the berm cites the
// wave-167 ditch skim pool by 15%), partner compounding marks
// that ditch skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-167
// ditch skim pools. Berm-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm law/mark aliases already
// route to the older commands. No berm-family name existed
// 'berm'/'berms'/'sectberm' stay free.

cmd('buybackberm', 'Provenance buyback-compound-auction-compound-auction berm precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackberm', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionBermMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionBermRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', precedentCounter: 'buybackCompoundAuctionCompoundAuctionBermPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionbermlaw', 'forgerycompoundauctioncompoundauctionbermmark']);

cmd('dissentberm', 'Precedent dissent-compound-auction-compound-auction berm precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentberm', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', compoundCounter: 'claimCompoundAuctionCompoundAuctionBermMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionBermRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', precedentCounter: 'dissentCompoundAuctionCompoundAuctionBermPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionbermlaw', 'claimcompoundauctioncompoundauctionbermmark']);

cmd('lockberm', 'Raid lock-compound-auction-compound-auction berm precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockberm', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionBermMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionBermRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', precedentCounter: 'lockCompoundAuctionCompoundAuctionBermPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionbermlaw', 'ultimatecompoundauctioncompoundauctionbermmark']);

cmd('forfeitberm', 'Regent forfeit-compound-auction-compound-auction berm precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitberm', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionBermMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionBermRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionBermPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionbermlaw', 'endowmentcompoundauctioncompoundauctionbermmark']);

cmd('reprieveberm', 'Stable league reprieve-compound-auction-compound-auction berm precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveberm', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', compoundCounter: 'releaseCompoundAuctionCompoundAuctionBermMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionBermRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionBermPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionbermlaw', 'releasecompoundauctioncompoundauctionbermmark']);

cmd('royaltyberm', 'Patent royalty-compound-auction-compound-auction berm precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyberm', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', compoundCounter: 'graduationCompoundAuctionCompoundAuctionBermMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionBermRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionBermPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionbermlaw', 'graduationcompoundauctioncompoundauctionbermmark']);

cmd('reunionberm', 'Pet syndicate reunion-compound-auction-compound-auction berm precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionberm', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', compoundCounter: 'dividendCompoundAuctionCompoundAuctionBermMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionBermRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', precedentCounter: 'reunionCompoundAuctionCompoundAuctionBermPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionbermlaw', 'dividendcompoundauctioncompoundauctionbermmark']);

cmd('resonanceberm', 'Hunter guild hall resonance-compound-auction-compound-auction berm precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceberm', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', compoundCounter: 'yieldCompoundAuctionCompoundAuctionBermMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionBermRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionBermPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionbermlaw', 'yieldcompoundauctioncompoundauctionbermmark']);

cmd('sunsetberm', 'Heir-war sunset-compound-auction-compound-auction berm precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetberm', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', compoundCounter: 'panelCompoundAuctionCompoundAuctionBermMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionBermRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BERM', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionBermPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BERM_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionbermlaw', 'panelcompoundauctioncompoundauctionbermmark']);
}
