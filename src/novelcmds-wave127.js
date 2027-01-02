// Novel wave-127 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackcasemate, dissentcasemate, lockcasemate, forfeitcasemate, reprievecasemate, royaltycasemate, reunioncasemate, resonancecasemate, sunsetcasemate.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave127(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 127: buyback casemates, dissent casemates, lock
// casemates, forfeit casemates, reprieve casemates, royalty
// casemates, reunion casemates, resonance casemates, sunset
// casemates.
// Compound-auction-compound-auction casemate precedents /
// compound-auction casemate precedents + forgery compounding,
// dissent casemate precedents + claim compounding, lock casemate
// precedents + ultimate compounding, forfeit casemate precedents
// + endowment compounding, reprieve casemate precedents +
// release compounding, royalty casemate precedents + graduation
// compounding, reunion casemate precedents + dividend
// compounding, resonance casemate precedents + yield
// compounding, sunset casemate precedents + panel compounding.
// All composed into wave 1–126 state: the casemate cites the
// wave-125 ravelin skim pool by 15%), partner compounding marks
// that ravelin skim pool (+10% growth atop each new skim), and
// ravelin skim pools. Casemate-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate law/mark aliases already
// route to the older commands. No casemate-family name existed
// 'casemate'/'casemates'/'sectcasemate' stay free.

cmd('buybackcasemate', 'Provenance buyback-compound-auction-compound-auction casemate precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackcasemate', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionCasemateMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionCasemateRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionCasematePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctioncasematelaw', 'forgerycompoundauctioncompoundauctioncasematemark']);

cmd('dissentcasemate', 'Precedent dissent-compound-auction-compound-auction casemate precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentcasemate', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', compoundCounter: 'claimCompoundAuctionCompoundAuctionCasemateMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionCasemateRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionCasematePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctioncasematelaw', 'claimcompoundauctioncompoundauctioncasematemark']);

cmd('lockcasemate', 'Raid lock-compound-auction-compound-auction casemate precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockcasemate', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionCasemateMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionCasemateRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', precedentCounter: 'lockCompoundAuctionCompoundAuctionCasematePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctioncasematelaw', 'ultimatecompoundauctioncompoundauctioncasematemark']);

cmd('forfeitcasemate', 'Regent forfeit-compound-auction-compound-auction casemate precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitcasemate', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionCasemateMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionCasemateRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionCasematePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctioncasematelaw', 'endowmentcompoundauctioncompoundauctioncasematemark']);

cmd('reprievecasemate', 'Stable league reprieve-compound-auction-compound-auction casemate precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievecasemate', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionCasemateMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionCasemateRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionCasematePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctioncasematelaw', 'releasecompoundauctioncompoundauctioncasematemark']);

cmd('royaltycasemate', 'Patent royalty-compound-auction-compound-auction casemate precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltycasemate', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionCasemateMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionCasemateRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionCasematePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctioncasematelaw', 'graduationcompoundauctioncompoundauctioncasematemark']);

cmd('reunioncasemate', 'Pet syndicate reunion-compound-auction-compound-auction casemate precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunioncasemate', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionCasemateMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionCasemateRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionCasematePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctioncasematelaw', 'dividendcompoundauctioncompoundauctioncasematemark']);

cmd('resonancecasemate', 'Hunter guild hall resonance-compound-auction-compound-auction casemate precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancecasemate', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionCasemateMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionCasemateRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionCasematePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctioncasematelaw', 'yieldcompoundauctioncompoundauctioncasematemark']);

cmd('sunsetcasemate', 'Heir-war sunset-compound-auction-compound-auction casemate precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetcasemate', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', compoundCounter: 'panelCompoundAuctionCompoundAuctionCasemateMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionCasemateRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-CASEMATE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionCasematePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_CASEMATE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctioncasematelaw', 'panelcompoundauctioncompoundauctioncasematemark']);
}
