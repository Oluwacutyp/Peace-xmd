// Novel wave-145 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackparapet, dissentparapet, lockparapet, forfeitparapet, reprieveparapet, royaltyparapet, reunionparapet, resonanceparapet, sunsetparapet.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave145(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 145: buyback parapets, dissent parapets, lock
// parapets, forfeit parapets, reprieve parapets, royalty
// parapets, reunion parapets, resonance parapets, sunset
// parapets.
// Compound-auction-compound-auction parapet precedents /
// compound-auction parapet precedents + forgery compounding,
// dissent parapet precedents + claim compounding, lock parapet
// precedents + ultimate compounding, forfeit parapet precedents
// + endowment compounding, reprieve parapet precedents +
// release compounding, royalty parapet precedents + graduation
// compounding, reunion parapet precedents + dividend
// compounding, resonance parapet precedents + yield
// compounding, sunset parapet precedents + panel compounding.
// All composed into wave 1–144 state: the parapet cites the
// wave-143 coveredway skim pool by 15%), partner compounding marks
// that coveredway skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-143
// coveredway skim pools. Parapet-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet law/mark aliases already
// route to the older commands. No parapet-family name existed
// 'parapet'/'parapets'/'sectparapet' stay free.

cmd('buybackparapet', 'Provenance buyback-compound-auction-compound-auction parapet precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackparapet', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionParapetMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionParapetRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', precedentCounter: 'buybackCompoundAuctionCompoundAuctionParapetPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionparapetlaw', 'forgerycompoundauctioncompoundauctionparapetmark']);

cmd('dissentparapet', 'Precedent dissent-compound-auction-compound-auction parapet precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentparapet', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', compoundCounter: 'claimCompoundAuctionCompoundAuctionParapetMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionParapetRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', precedentCounter: 'dissentCompoundAuctionCompoundAuctionParapetPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionparapetlaw', 'claimcompoundauctioncompoundauctionparapetmark']);

cmd('lockparapet', 'Raid lock-compound-auction-compound-auction parapet precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockparapet', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionParapetMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionParapetRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', precedentCounter: 'lockCompoundAuctionCompoundAuctionParapetPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionparapetlaw', 'ultimatecompoundauctioncompoundauctionparapetmark']);

cmd('forfeitparapet', 'Regent forfeit-compound-auction-compound-auction parapet precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitparapet', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionParapetMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionParapetRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionParapetPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionparapetlaw', 'endowmentcompoundauctioncompoundauctionparapetmark']);

cmd('reprieveparapet', 'Stable league reprieve-compound-auction-compound-auction parapet precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveparapet', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', compoundCounter: 'releaseCompoundAuctionCompoundAuctionParapetMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionParapetRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionParapetPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionparapetlaw', 'releasecompoundauctioncompoundauctionparapetmark']);

cmd('royaltyparapet', 'Patent royalty-compound-auction-compound-auction parapet precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyparapet', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', compoundCounter: 'graduationCompoundAuctionCompoundAuctionParapetMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionParapetRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionParapetPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionparapetlaw', 'graduationcompoundauctioncompoundauctionparapetmark']);

cmd('reunionparapet', 'Pet syndicate reunion-compound-auction-compound-auction parapet precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionparapet', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', compoundCounter: 'dividendCompoundAuctionCompoundAuctionParapetMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionParapetRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', precedentCounter: 'reunionCompoundAuctionCompoundAuctionParapetPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionparapetlaw', 'dividendcompoundauctioncompoundauctionparapetmark']);

cmd('resonanceparapet', 'Hunter guild hall resonance-compound-auction-compound-auction parapet precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceparapet', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', compoundCounter: 'yieldCompoundAuctionCompoundAuctionParapetMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionParapetRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionParapetPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionparapetlaw', 'yieldcompoundauctioncompoundauctionparapetmark']);

cmd('sunsetparapet', 'Heir-war sunset-compound-auction-compound-auction parapet precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetparapet', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', compoundCounter: 'panelCompoundAuctionCompoundAuctionParapetMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionParapetRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-PARAPET', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionParapetPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_PARAPET_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionparapetlaw', 'panelcompoundauctioncompoundauctionparapetmark']);
}
