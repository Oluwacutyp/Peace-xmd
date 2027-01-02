// Novel wave-153 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackredan, dissentredan, lockredan, forfeitredan, reprieveredan, royaltyredan, reunionredan, resonanceredan, sunsetredan.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave153(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 153: buyback redans, dissent redans, lock
// redans, forfeit redans, reprieve redans, royalty
// redans, reunion redans, resonance redans, sunset
// redans.
// Compound-auction-compound-auction redan precedents /
// compound-auction redan precedents + forgery compounding,
// dissent redan precedents + claim compounding, lock redan
// precedents + ultimate compounding, forfeit redan precedents
// + endowment compounding, reprieve redan precedents +
// release compounding, royalty redan precedents + graduation
// compounding, reunion redan precedents + dividend
// compounding, resonance redan precedents + yield
// compounding, sunset redan precedents + panel compounding.
// All composed into wave 1–152 state: the redan cites the
// wave-151 fleche skim pool by 15%), partner compounding marks
// that fleche skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-151
// fleche skim pools. Redan-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan law/mark aliases already
// route to the older commands. No redan-family name existed
// 'redan'/'redans'/'sectredan' stay free.

cmd('buybackredan', 'Provenance buyback-compound-auction-compound-auction redan precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackredan', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionRedanMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionRedanRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', precedentCounter: 'buybackCompoundAuctionCompoundAuctionRedanPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionredanlaw', 'forgerycompoundauctioncompoundauctionredanmark']);

cmd('dissentredan', 'Precedent dissent-compound-auction-compound-auction redan precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentredan', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', compoundCounter: 'claimCompoundAuctionCompoundAuctionRedanMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionRedanRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', precedentCounter: 'dissentCompoundAuctionCompoundAuctionRedanPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionredanlaw', 'claimcompoundauctioncompoundauctionredanmark']);

cmd('lockredan', 'Raid lock-compound-auction-compound-auction redan precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockredan', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionRedanMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionRedanRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', precedentCounter: 'lockCompoundAuctionCompoundAuctionRedanPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionredanlaw', 'ultimatecompoundauctioncompoundauctionredanmark']);

cmd('forfeitredan', 'Regent forfeit-compound-auction-compound-auction redan precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitredan', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionRedanMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionRedanRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionRedanPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionredanlaw', 'endowmentcompoundauctioncompoundauctionredanmark']);

cmd('reprieveredan', 'Stable league reprieve-compound-auction-compound-auction redan precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveredan', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', compoundCounter: 'releaseCompoundAuctionCompoundAuctionRedanMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionRedanRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionRedanPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionredanlaw', 'releasecompoundauctioncompoundauctionredanmark']);

cmd('royaltyredan', 'Patent royalty-compound-auction-compound-auction redan precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyredan', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', compoundCounter: 'graduationCompoundAuctionCompoundAuctionRedanMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionRedanRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionRedanPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionredanlaw', 'graduationcompoundauctioncompoundauctionredanmark']);

cmd('reunionredan', 'Pet syndicate reunion-compound-auction-compound-auction redan precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionredan', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', compoundCounter: 'dividendCompoundAuctionCompoundAuctionRedanMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionRedanRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', precedentCounter: 'reunionCompoundAuctionCompoundAuctionRedanPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionredanlaw', 'dividendcompoundauctioncompoundauctionredanmark']);

cmd('resonanceredan', 'Hunter guild hall resonance-compound-auction-compound-auction redan precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceredan', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', compoundCounter: 'yieldCompoundAuctionCompoundAuctionRedanMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionRedanRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionRedanPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionredanlaw', 'yieldcompoundauctioncompoundauctionredanmark']);

cmd('sunsetredan', 'Heir-war sunset-compound-auction-compound-auction redan precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetredan', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', compoundCounter: 'panelCompoundAuctionCompoundAuctionRedanMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionRedanRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-REDAN', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionRedanPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_REDAN_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionredanlaw', 'panelcompoundauctioncompoundauctionredanmark']);
}
