// Novel wave-129 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackcurtain, dissentcurtain, lockcurtain, forfeitcurtain, reprievecurtain, royaltycurtain, reunioncurtain, resonancecurtain, sunsetcurtain.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave129(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 129: buyback curtains, dissent curtains, lock
// curtains, forfeit curtains, reprieve curtains, royalty
// curtains, reunion curtains, resonance curtains, sunset
// curtains.
// Compound-auction-compound-auction curtain precedents /
// compound-auction curtain precedents + forgery compounding,
// dissent curtain precedents + claim compounding, lock curtain
// precedents + ultimate compounding, forfeit curtain precedents
// + endowment compounding, reprieve curtain precedents +
// release compounding, royalty curtain precedents + graduation
// compounding, reunion curtain precedents + dividend
// compounding, resonance curtain precedents + yield
// compounding, sunset curtain precedents + panel compounding.
// All composed into wave 1–128 state: the curtain cites the
// wave-127 casemate skim pool by 15%), partner compounding marks
// that casemate skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-127
// casemate skim pools. Curtain-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain law/mark aliases already
// route to the older commands. No curtain-family name existed
// 'curtain'/'curtains'/'sectcurtain' stay free.

cmd('buybackcurtain', 'Provenance buyback-compound-auction-compound-auction curtain precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackcurtain', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionCurtainMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionCurtainRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', precedentCounter: 'buybackCompoundAuctionCompoundAuctionCurtainPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctioncurtainlaw', 'forgerycompoundauctioncompoundauctioncurtainmark']);

cmd('dissentcurtain', 'Precedent dissent-compound-auction-compound-auction curtain precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentcurtain', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', compoundCounter: 'claimCompoundAuctionCompoundAuctionCurtainMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionCurtainRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', precedentCounter: 'dissentCompoundAuctionCompoundAuctionCurtainPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctioncurtainlaw', 'claimcompoundauctioncompoundauctioncurtainmark']);

cmd('lockcurtain', 'Raid lock-compound-auction-compound-auction curtain precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockcurtain', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionCurtainMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionCurtainRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', precedentCounter: 'lockCompoundAuctionCompoundAuctionCurtainPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctioncurtainlaw', 'ultimatecompoundauctioncompoundauctioncurtainmark']);

cmd('forfeitcurtain', 'Regent forfeit-compound-auction-compound-auction curtain precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitcurtain', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionCurtainMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionCurtainRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionCurtainPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctioncurtainlaw', 'endowmentcompoundauctioncompoundauctioncurtainmark']);

cmd('reprievecurtain', 'Stable league reprieve-compound-auction-compound-auction curtain precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievecurtain', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', compoundCounter: 'releaseCompoundAuctionCompoundAuctionCurtainMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionCurtainRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionCurtainPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctioncurtainlaw', 'releasecompoundauctioncompoundauctioncurtainmark']);

cmd('royaltycurtain', 'Patent royalty-compound-auction-compound-auction curtain precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltycurtain', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', compoundCounter: 'graduationCompoundAuctionCompoundAuctionCurtainMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionCurtainRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionCurtainPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctioncurtainlaw', 'graduationcompoundauctioncompoundauctioncurtainmark']);

cmd('reunioncurtain', 'Pet syndicate reunion-compound-auction-compound-auction curtain precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunioncurtain', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', compoundCounter: 'dividendCompoundAuctionCompoundAuctionCurtainMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionCurtainRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', precedentCounter: 'reunionCompoundAuctionCompoundAuctionCurtainPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctioncurtainlaw', 'dividendcompoundauctioncompoundauctioncurtainmark']);

cmd('resonancecurtain', 'Hunter guild hall resonance-compound-auction-compound-auction curtain precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancecurtain', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', compoundCounter: 'yieldCompoundAuctionCompoundAuctionCurtainMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionCurtainRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionCurtainPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctioncurtainlaw', 'yieldcompoundauctioncompoundauctioncurtainmark']);

cmd('sunsetcurtain', 'Heir-war sunset-compound-auction-compound-auction curtain precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetcurtain', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', compoundCounter: 'panelCompoundAuctionCompoundAuctionCurtainMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionCurtainRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CURTAIN', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionCurtainPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CURTAIN_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctioncurtainlaw', 'panelcompoundauctioncompoundauctioncurtainmark']);
}
