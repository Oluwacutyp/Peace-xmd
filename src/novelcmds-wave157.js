// Novel wave-157 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackbonnet, dissentbonnet, lockbonnet, forfeitbonnet, reprievebonnet, royaltybonnet, reunionbonnet, resonancebonnet, sunsetbonnet.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave157(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 157: buyback bonnets, dissent bonnets, lock
// bonnets, forfeit bonnets, reprieve bonnets, royalty
// bonnets, reunion bonnets, resonance bonnets, sunset
// bonnets.
// Compound-auction-compound-auction bonnet precedents /
// compound-auction bonnet precedents + forgery compounding,
// dissent bonnet precedents + claim compounding, lock bonnet
// precedents + ultimate compounding, forfeit bonnet precedents
// + endowment compounding, reprieve bonnet precedents +
// release compounding, royalty bonnet precedents + graduation
// compounding, reunion bonnet precedents + dividend
// compounding, resonance bonnet precedents + yield
// compounding, sunset bonnet precedents + panel compounding.
// All composed into wave 1–156 state: the bonnet cites the
// wave-155 lunette skim pool by 15%), partner compounding marks
// that lunette skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-155
// lunette skim pools. Bonnet-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet law/mark aliases already
// route to the older commands. No bonnet-family name existed
// 'bonnet'/'bonnets'/'sectbonnet' stay free.

cmd('buybackbonnet', 'Provenance buyback-compound-auction-compound-auction bonnet precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackbonnet', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionBonnetMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionBonnetRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', precedentCounter: 'buybackCompoundAuctionCompoundAuctionBonnetPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionbonnetlaw', 'forgerycompoundauctioncompoundauctionbonnetmark']);

cmd('dissentbonnet', 'Precedent dissent-compound-auction-compound-auction bonnet precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentbonnet', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', compoundCounter: 'claimCompoundAuctionCompoundAuctionBonnetMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionBonnetRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', precedentCounter: 'dissentCompoundAuctionCompoundAuctionBonnetPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionbonnetlaw', 'claimcompoundauctioncompoundauctionbonnetmark']);

cmd('lockbonnet', 'Raid lock-compound-auction-compound-auction bonnet precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockbonnet', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionBonnetMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionBonnetRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', precedentCounter: 'lockCompoundAuctionCompoundAuctionBonnetPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionbonnetlaw', 'ultimatecompoundauctioncompoundauctionbonnetmark']);

cmd('forfeitbonnet', 'Regent forfeit-compound-auction-compound-auction bonnet precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitbonnet', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionBonnetMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionBonnetRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionBonnetPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionbonnetlaw', 'endowmentcompoundauctioncompoundauctionbonnetmark']);

cmd('reprievebonnet', 'Stable league reprieve-compound-auction-compound-auction bonnet precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievebonnet', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', compoundCounter: 'releaseCompoundAuctionCompoundAuctionBonnetMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionBonnetRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionBonnetPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionbonnetlaw', 'releasecompoundauctioncompoundauctionbonnetmark']);

cmd('royaltybonnet', 'Patent royalty-compound-auction-compound-auction bonnet precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltybonnet', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', compoundCounter: 'graduationCompoundAuctionCompoundAuctionBonnetMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionBonnetRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionBonnetPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionbonnetlaw', 'graduationcompoundauctioncompoundauctionbonnetmark']);

cmd('reunionbonnet', 'Pet syndicate reunion-compound-auction-compound-auction bonnet precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionbonnet', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', compoundCounter: 'dividendCompoundAuctionCompoundAuctionBonnetMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionBonnetRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', precedentCounter: 'reunionCompoundAuctionCompoundAuctionBonnetPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionbonnetlaw', 'dividendcompoundauctioncompoundauctionbonnetmark']);

cmd('resonancebonnet', 'Hunter guild hall resonance-compound-auction-compound-auction bonnet precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancebonnet', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', compoundCounter: 'yieldCompoundAuctionCompoundAuctionBonnetMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionBonnetRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionBonnetPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionbonnetlaw', 'yieldcompoundauctioncompoundauctionbonnetmark']);

cmd('sunsetbonnet', 'Heir-war sunset-compound-auction-compound-auction bonnet precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetbonnet', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', compoundCounter: 'panelCompoundAuctionCompoundAuctionBonnetMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionBonnetRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BONNET', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionBonnetPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BONNET_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionbonnetlaw', 'panelcompoundauctioncompoundauctionbonnetmark']);
}
