// Novel wave-191 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackmoat, dissentmoat, lockmoat, forfeitmoat, reprievemoat, royaltymoat, reunionmoat, resonancemoat, sunsetmoat.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave191(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 191: buyback moats, dissent moats, lock
// moats, forfeit moats, reprieve moats, royalty
// moats, reunion moats, resonance moats, sunset
// moats.
// Compound-auction-compound-auction moat precedents /
// compound-auction moat precedents + forgery compounding,
// dissent moat precedents + claim compounding, lock moat
// precedents + ultimate compounding, forfeit moat precedents
// + endowment compounding, reprieve moat precedents +
// release compounding, royalty moat precedents + graduation
// compounding, reunion moat precedents + dividend
// compounding, resonance moat precedents + yield
// compounding, sunset moat precedents + panel compounding.
// All composed into wave 1–190 state: the moat cites the
// wave-189 enceinte skim pool by 15%), partner compounding marks
// that enceinte skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-189
// enceinte skim pools. Moat-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat law/mark aliases already
// route to the older commands. No moat-family name existed
// 'moat'/'moats'/'sectmoat' stay free.

cmd('buybackmoat', 'Provenance buyback-compound-auction-compound-auction moat precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackmoat', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionMoatMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionMoatRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', precedentCounter: 'buybackCompoundAuctionCompoundAuctionMoatPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionmoatlaw', 'forgerycompoundauctioncompoundauctionmoatmark']);

cmd('dissentmoat', 'Precedent dissent-compound-auction-compound-auction moat precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentmoat', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', compoundCounter: 'claimCompoundAuctionCompoundAuctionMoatMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionMoatRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', precedentCounter: 'dissentCompoundAuctionCompoundAuctionMoatPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionmoatlaw', 'claimcompoundauctioncompoundauctionmoatmark']);

cmd('lockmoat', 'Raid lock-compound-auction-compound-auction moat precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockmoat', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionMoatMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionMoatRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', precedentCounter: 'lockCompoundAuctionCompoundAuctionMoatPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionmoatlaw', 'ultimatecompoundauctioncompoundauctionmoatmark']);

cmd('forfeitmoat', 'Regent forfeit-compound-auction-compound-auction moat precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitmoat', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionMoatMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionMoatRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionMoatPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionmoatlaw', 'endowmentcompoundauctioncompoundauctionmoatmark']);

cmd('reprievemoat', 'Stable league reprieve-compound-auction-compound-auction moat precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievemoat', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', compoundCounter: 'releaseCompoundAuctionCompoundAuctionMoatMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionMoatRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionMoatPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionmoatlaw', 'releasecompoundauctioncompoundauctionmoatmark']);

cmd('royaltymoat', 'Patent royalty-compound-auction-compound-auction moat precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltymoat', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', compoundCounter: 'graduationCompoundAuctionCompoundAuctionMoatMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionMoatRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionMoatPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionmoatlaw', 'graduationcompoundauctioncompoundauctionmoatmark']);

cmd('reunionmoat', 'Pet syndicate reunion-compound-auction-compound-auction moat precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionmoat', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', compoundCounter: 'dividendCompoundAuctionCompoundAuctionMoatMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionMoatRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', precedentCounter: 'reunionCompoundAuctionCompoundAuctionMoatPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionmoatlaw', 'dividendcompoundauctioncompoundauctionmoatmark']);

cmd('resonancemoat', 'Hunter guild hall resonance-compound-auction-compound-auction moat precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancemoat', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', compoundCounter: 'yieldCompoundAuctionCompoundAuctionMoatMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionMoatRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionMoatPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionmoatlaw', 'yieldcompoundauctioncompoundauctionmoatmark']);

cmd('sunsetmoat', 'Heir-war sunset-compound-auction-compound-auction moat precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetmoat', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', compoundCounter: 'panelCompoundAuctionCompoundAuctionMoatMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionMoatRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-MOAT', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionMoatPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_MOAT_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionmoatlaw', 'panelcompoundauctioncompoundauctionmoatmark']);
}
