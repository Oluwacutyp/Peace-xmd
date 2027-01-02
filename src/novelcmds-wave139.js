// Novel wave-139 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackcaponier, dissentcaponier, lockcaponier, forfeitcaponier, reprievecaponier, royaltycaponier, reunioncaponier, resonancecaponier, sunsetcaponier.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave139(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 139: buyback caponiers, dissent caponiers, lock
// caponiers, forfeit caponiers, reprieve caponiers, royalty
// caponiers, reunion caponiers, resonance caponiers, sunset
// caponiers.
// Compound-auction-compound-auction caponier precedents /
// compound-auction caponier precedents + forgery compounding,
// dissent caponier precedents + claim compounding, lock caponier
// precedents + ultimate compounding, forfeit caponier precedents
// + endowment compounding, reprieve caponier precedents +
// release compounding, royalty caponier precedents + graduation
// compounding, reunion caponier precedents + dividend
// compounding, resonance caponier precedents + yield
// compounding, sunset caponier precedents + panel compounding.
// All composed into wave 1–138 state: the caponier cites the
// wave-137 tenaille skim pool by 15%), partner compounding marks
// that tenaille skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-137
// tenaille skim pools. Caponier-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier law/mark aliases already
// route to the older commands. No caponier-family name existed
// 'caponier'/'caponiers'/'sectcaponier' stay free.

cmd('buybackcaponier', 'Provenance buyback-compound-auction-compound-auction caponier precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackcaponier', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionCaponierMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionCaponierRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', precedentCounter: 'buybackCompoundAuctionCompoundAuctionCaponierPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctioncaponierlaw', 'forgerycompoundauctioncompoundauctioncaponiermark']);

cmd('dissentcaponier', 'Precedent dissent-compound-auction-compound-auction caponier precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentcaponier', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', compoundCounter: 'claimCompoundAuctionCompoundAuctionCaponierMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionCaponierRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', precedentCounter: 'dissentCompoundAuctionCompoundAuctionCaponierPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctioncaponierlaw', 'claimcompoundauctioncompoundauctioncaponiermark']);

cmd('lockcaponier', 'Raid lock-compound-auction-compound-auction caponier precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockcaponier', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionCaponierMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionCaponierRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', precedentCounter: 'lockCompoundAuctionCompoundAuctionCaponierPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctioncaponierlaw', 'ultimatecompoundauctioncompoundauctioncaponiermark']);

cmd('forfeitcaponier', 'Regent forfeit-compound-auction-compound-auction caponier precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitcaponier', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionCaponierMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionCaponierRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionCaponierPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctioncaponierlaw', 'endowmentcompoundauctioncompoundauctioncaponiermark']);

cmd('reprievecaponier', 'Stable league reprieve-compound-auction-compound-auction caponier precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievecaponier', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', compoundCounter: 'releaseCompoundAuctionCompoundAuctionCaponierMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionCaponierRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionCaponierPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctioncaponierlaw', 'releasecompoundauctioncompoundauctioncaponiermark']);

cmd('royaltycaponier', 'Patent royalty-compound-auction-compound-auction caponier precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltycaponier', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', compoundCounter: 'graduationCompoundAuctionCompoundAuctionCaponierMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionCaponierRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionCaponierPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctioncaponierlaw', 'graduationcompoundauctioncompoundauctioncaponiermark']);

cmd('reunioncaponier', 'Pet syndicate reunion-compound-auction-compound-auction caponier precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunioncaponier', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', compoundCounter: 'dividendCompoundAuctionCompoundAuctionCaponierMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionCaponierRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', precedentCounter: 'reunionCompoundAuctionCompoundAuctionCaponierPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctioncaponierlaw', 'dividendcompoundauctioncompoundauctioncaponiermark']);

cmd('resonancecaponier', 'Hunter guild hall resonance-compound-auction-compound-auction caponier precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancecaponier', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', compoundCounter: 'yieldCompoundAuctionCompoundAuctionCaponierMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionCaponierRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionCaponierPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctioncaponierlaw', 'yieldcompoundauctioncompoundauctioncaponiermark']);

cmd('sunsetcaponier', 'Heir-war sunset-compound-auction-compound-auction caponier precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetcaponier', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', compoundCounter: 'panelCompoundAuctionCompoundAuctionCaponierMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionCaponierRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CAPONIER', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionCaponierPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CAPONIER_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctioncaponierlaw', 'panelcompoundauctioncompoundauctioncaponiermark']);
}
