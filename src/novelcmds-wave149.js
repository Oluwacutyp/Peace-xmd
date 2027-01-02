// Novel wave-149 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackmerlon, dissentmerlon, lockmerlon, forfeitmerlon, reprievemerlon, royaltymerlon, reunionmerlon, resonancemerlon, sunsetmerlon.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave149(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 149: buyback merlons, dissent merlons, lock
// merlons, forfeit merlons, reprieve merlons, royalty
// merlons, reunion merlons, resonance merlons, sunset
// merlons.
// Compound-auction-compound-auction merlon precedents /
// compound-auction merlon precedents + forgery compounding,
// dissent merlon precedents + claim compounding, lock merlon
// precedents + ultimate compounding, forfeit merlon precedents
// + endowment compounding, reprieve merlon precedents +
// release compounding, royalty merlon precedents + graduation
// compounding, reunion merlon precedents + dividend
// compounding, resonance merlon precedents + yield
// compounding, sunset merlon precedents + panel compounding.
// All composed into wave 1–148 state: the merlon cites the
// wave-147 embrasure skim pool by 15%), partner compounding marks
// that embrasure skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-147
// embrasure skim pools. Merlon-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon law/mark aliases already
// route to the older commands. No merlon-family name existed
// 'merlon'/'merlons'/'sectmerlon' stay free.

cmd('buybackmerlon', 'Provenance buyback-compound-auction-compound-auction merlon precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackmerlon', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionMerlonMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionMerlonRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', precedentCounter: 'buybackCompoundAuctionCompoundAuctionMerlonPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionmerlonlaw', 'forgerycompoundauctioncompoundauctionmerlonmark']);

cmd('dissentmerlon', 'Precedent dissent-compound-auction-compound-auction merlon precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentmerlon', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', compoundCounter: 'claimCompoundAuctionCompoundAuctionMerlonMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionMerlonRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', precedentCounter: 'dissentCompoundAuctionCompoundAuctionMerlonPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionmerlonlaw', 'claimcompoundauctioncompoundauctionmerlonmark']);

cmd('lockmerlon', 'Raid lock-compound-auction-compound-auction merlon precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockmerlon', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionMerlonMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionMerlonRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', precedentCounter: 'lockCompoundAuctionCompoundAuctionMerlonPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionmerlonlaw', 'ultimatecompoundauctioncompoundauctionmerlonmark']);

cmd('forfeitmerlon', 'Regent forfeit-compound-auction-compound-auction merlon precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitmerlon', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionMerlonMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionMerlonRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionMerlonPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionmerlonlaw', 'endowmentcompoundauctioncompoundauctionmerlonmark']);

cmd('reprievemerlon', 'Stable league reprieve-compound-auction-compound-auction merlon precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievemerlon', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', compoundCounter: 'releaseCompoundAuctionCompoundAuctionMerlonMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionMerlonRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionMerlonPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionmerlonlaw', 'releasecompoundauctioncompoundauctionmerlonmark']);

cmd('royaltymerlon', 'Patent royalty-compound-auction-compound-auction merlon precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltymerlon', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', compoundCounter: 'graduationCompoundAuctionCompoundAuctionMerlonMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionMerlonRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionMerlonPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionmerlonlaw', 'graduationcompoundauctioncompoundauctionmerlonmark']);

cmd('reunionmerlon', 'Pet syndicate reunion-compound-auction-compound-auction merlon precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionmerlon', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', compoundCounter: 'dividendCompoundAuctionCompoundAuctionMerlonMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionMerlonRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', precedentCounter: 'reunionCompoundAuctionCompoundAuctionMerlonPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionmerlonlaw', 'dividendcompoundauctioncompoundauctionmerlonmark']);

cmd('resonancemerlon', 'Hunter guild hall resonance-compound-auction-compound-auction merlon precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancemerlon', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', compoundCounter: 'yieldCompoundAuctionCompoundAuctionMerlonMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionMerlonRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionMerlonPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionmerlonlaw', 'yieldcompoundauctioncompoundauctionmerlonmark']);

cmd('sunsetmerlon', 'Heir-war sunset-compound-auction-compound-auction merlon precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetmerlon', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', compoundCounter: 'panelCompoundAuctionCompoundAuctionMerlonMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionMerlonRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MERLON', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionMerlonPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_MERLON_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionmerlonlaw', 'panelcompoundauctioncompoundauctionmerlonmark']);
}
