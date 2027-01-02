// Novel wave-171 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackbastionette, dissentbastionette, lockbastionette, forfeitbastionette, reprievebastionette, royaltybastionette, reunionbastionette, resonancebastionette, sunsetbastionette.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave171(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 171: buyback bastionettes, dissent bastionettes, lock
// bastionettes, forfeit bastionettes, reprieve bastionettes, royalty
// bastionettes, reunion bastionettes, resonance bastionettes, sunset
// bastionettes.
// Compound-auction-compound-auction bastionette precedents /
// compound-auction bastionette precedents + forgery compounding,
// dissent bastionette precedents + claim compounding, lock bastionette
// precedents + ultimate compounding, forfeit bastionette precedents
// + endowment compounding, reprieve bastionette precedents +
// release compounding, royalty bastionette precedents + graduation
// compounding, reunion bastionette precedents + dividend
// compounding, resonance bastionette precedents + yield
// compounding, sunset bastionette precedents + panel compounding.
// All composed into wave 1–170 state: the bastionette cites the
// wave-169 berm skim pool by 15%), partner compounding marks
// that berm skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-169
// berm skim pools. Bastionette-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette law/mark aliases already
// route to the older commands. No bastionette-family name existed
// 'bastionette'/'bastionettes'/'sectbastionette' stay free.

cmd('buybackbastionette', 'Provenance buyback-compound-auction-compound-auction bastionette precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackbastionette', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionBastionetteMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionBastionetteRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionBastionettePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionbastionettelaw', 'forgerycompoundauctioncompoundauctionbastionettemark']);

cmd('dissentbastionette', 'Precedent dissent-compound-auction-compound-auction bastionette precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentbastionette', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', compoundCounter: 'claimCompoundAuctionCompoundAuctionBastionetteMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionBastionetteRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionBastionettePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionbastionettelaw', 'claimcompoundauctioncompoundauctionbastionettemark']);

cmd('lockbastionette', 'Raid lock-compound-auction-compound-auction bastionette precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockbastionette', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionBastionetteMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionBastionetteRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', precedentCounter: 'lockCompoundAuctionCompoundAuctionBastionettePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionbastionettelaw', 'ultimatecompoundauctioncompoundauctionbastionettemark']);

cmd('forfeitbastionette', 'Regent forfeit-compound-auction-compound-auction bastionette precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitbastionette', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionBastionetteMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionBastionetteRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionBastionettePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionbastionettelaw', 'endowmentcompoundauctioncompoundauctionbastionettemark']);

cmd('reprievebastionette', 'Stable league reprieve-compound-auction-compound-auction bastionette precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievebastionette', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionBastionetteMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionBastionetteRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionBastionettePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionbastionettelaw', 'releasecompoundauctioncompoundauctionbastionettemark']);

cmd('royaltybastionette', 'Patent royalty-compound-auction-compound-auction bastionette precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltybastionette', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionBastionetteMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionBastionetteRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionBastionettePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionbastionettelaw', 'graduationcompoundauctioncompoundauctionbastionettemark']);

cmd('reunionbastionette', 'Pet syndicate reunion-compound-auction-compound-auction bastionette precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionbastionette', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionBastionetteMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionBastionetteRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionBastionettePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionbastionettelaw', 'dividendcompoundauctioncompoundauctionbastionettemark']);

cmd('resonancebastionette', 'Hunter guild hall resonance-compound-auction-compound-auction bastionette precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancebastionette', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionBastionetteMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionBastionetteRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionBastionettePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionbastionettelaw', 'yieldcompoundauctioncompoundauctionbastionettemark']);

cmd('sunsetbastionette', 'Heir-war sunset-compound-auction-compound-auction bastionette precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetbastionette', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', compoundCounter: 'panelCompoundAuctionCompoundAuctionBastionetteMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionBastionetteRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BASTIONETTE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionBastionettePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BASTIONETTE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionbastionettelaw', 'panelcompoundauctioncompoundauctionbastionettemark']);
}
