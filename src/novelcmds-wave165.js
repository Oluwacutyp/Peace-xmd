// Novel wave-165 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackscarp, dissentscarp, lockscarp, forfeitscarp, reprievescarp, royaltyscarp, reunionscarp, resonancescarp, sunsetscarp.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave165(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 165: buyback scarps, dissent scarps, lock
// scarps, forfeit scarps, reprieve scarps, royalty
// scarps, reunion scarps, resonance scarps, sunset
// scarps.
// Compound-auction-compound-auction scarp precedents /
// compound-auction scarp precedents + forgery compounding,
// dissent scarp precedents + claim compounding, lock scarp
// precedents + ultimate compounding, forfeit scarp precedents
// + endowment compounding, reprieve scarp precedents +
// release compounding, royalty scarp precedents + graduation
// compounding, reunion scarp precedents + dividend
// compounding, resonance scarp precedents + yield
// compounding, sunset scarp precedents + panel compounding.
// All composed into wave 1–164 state: the scarp cites the
// wave-163 terreplein skim pool by 15%), partner compounding marks
// that terreplein skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-163
// terreplein skim pools. Scarp-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp law/mark aliases already
// route to the older commands. No scarp-family name existed
// 'scarp'/'scarps'/'sectscarp' stay free.

cmd('buybackscarp', 'Provenance buyback-compound-auction-compound-auction scarp precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackscarp', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionScarpMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionScarpRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', precedentCounter: 'buybackCompoundAuctionCompoundAuctionScarpPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionscarplaw', 'forgerycompoundauctioncompoundauctionscarpmark']);

cmd('dissentscarp', 'Precedent dissent-compound-auction-compound-auction scarp precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentscarp', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', compoundCounter: 'claimCompoundAuctionCompoundAuctionScarpMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionScarpRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', precedentCounter: 'dissentCompoundAuctionCompoundAuctionScarpPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionscarplaw', 'claimcompoundauctioncompoundauctionscarpmark']);

cmd('lockscarp', 'Raid lock-compound-auction-compound-auction scarp precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockscarp', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionScarpMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionScarpRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', precedentCounter: 'lockCompoundAuctionCompoundAuctionScarpPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionscarplaw', 'ultimatecompoundauctioncompoundauctionscarpmark']);

cmd('forfeitscarp', 'Regent forfeit-compound-auction-compound-auction scarp precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitscarp', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionScarpMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionScarpRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionScarpPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionscarplaw', 'endowmentcompoundauctioncompoundauctionscarpmark']);

cmd('reprievescarp', 'Stable league reprieve-compound-auction-compound-auction scarp precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievescarp', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', compoundCounter: 'releaseCompoundAuctionCompoundAuctionScarpMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionScarpRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionScarpPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionscarplaw', 'releasecompoundauctioncompoundauctionscarpmark']);

cmd('royaltyscarp', 'Patent royalty-compound-auction-compound-auction scarp precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyscarp', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', compoundCounter: 'graduationCompoundAuctionCompoundAuctionScarpMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionScarpRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionScarpPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionscarplaw', 'graduationcompoundauctioncompoundauctionscarpmark']);

cmd('reunionscarp', 'Pet syndicate reunion-compound-auction-compound-auction scarp precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionscarp', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', compoundCounter: 'dividendCompoundAuctionCompoundAuctionScarpMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionScarpRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', precedentCounter: 'reunionCompoundAuctionCompoundAuctionScarpPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionscarplaw', 'dividendcompoundauctioncompoundauctionscarpmark']);

cmd('resonancescarp', 'Hunter guild hall resonance-compound-auction-compound-auction scarp precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancescarp', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', compoundCounter: 'yieldCompoundAuctionCompoundAuctionScarpMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionScarpRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionScarpPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionscarplaw', 'yieldcompoundauctioncompoundauctionscarpmark']);

cmd('sunsetscarp', 'Heir-war sunset-compound-auction-compound-auction scarp precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetscarp', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', compoundCounter: 'panelCompoundAuctionCompoundAuctionScarpMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionScarpRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-SCARP', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionScarpPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_SCARP_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionscarplaw', 'panelcompoundauctioncompoundauctionscarpmark']);
}
