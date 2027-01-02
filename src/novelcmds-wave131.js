// Novel wave-131 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackbarbette, dissentbarbette, lockbarbette, forfeitbarbette, reprievebarbette, royaltybarbette, reunionbarbette, resonancebarbette, sunsetbarbette.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave131(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 131: buyback barbettes, dissent barbettes, lock
// barbettes, forfeit barbettes, reprieve barbettes, royalty
// barbettes, reunion barbettes, resonance barbettes, sunset
// barbettes.
// Compound-auction-compound-auction barbette precedents /
// compound-auction barbette precedents + forgery compounding,
// dissent barbette precedents + claim compounding, lock barbette
// precedents + ultimate compounding, forfeit barbette precedents
// + endowment compounding, reprieve barbette precedents +
// release compounding, royalty barbette precedents + graduation
// compounding, reunion barbette precedents + dividend
// compounding, resonance barbette precedents + yield
// compounding, sunset barbette precedents + panel compounding.
// All composed into wave 1–130 state: the barbette cites the
// wave-129 curtain skim pool by 15%), partner compounding marks
// that curtain skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-131
// curtain skim pools. Barbette-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette law/mark aliases already
// route to the older commands. No barbette-family name existed
// 'barbette'/'barbettes'/'sectbarbette' stay free.

cmd('buybackbarbette', 'Provenance buyback-compound-auction-compound-auction barbette precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackbarbette', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionBarbetteMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionBarbetteRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionBarbettePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionbarbettelaw', 'forgerycompoundauctioncompoundauctionbarbettemark']);

cmd('dissentbarbette', 'Precedent dissent-compound-auction-compound-auction barbette precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentbarbette', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', compoundCounter: 'claimCompoundAuctionCompoundAuctionBarbetteMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionBarbetteRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionBarbettePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionbarbettelaw', 'claimcompoundauctioncompoundauctionbarbettemark']);

cmd('lockbarbette', 'Raid lock-compound-auction-compound-auction barbette precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockbarbette', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionBarbetteMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionBarbetteRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', precedentCounter: 'lockCompoundAuctionCompoundAuctionBarbettePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionbarbettelaw', 'ultimatecompoundauctioncompoundauctionbarbettemark']);

cmd('forfeitbarbette', 'Regent forfeit-compound-auction-compound-auction barbette precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitbarbette', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionBarbetteMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionBarbetteRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionBarbettePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionbarbettelaw', 'endowmentcompoundauctioncompoundauctionbarbettemark']);

cmd('reprievebarbette', 'Stable league reprieve-compound-auction-compound-auction barbette precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievebarbette', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionBarbetteMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionBarbetteRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionBarbettePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionbarbettelaw', 'releasecompoundauctioncompoundauctionbarbettemark']);

cmd('royaltybarbette', 'Patent royalty-compound-auction-compound-auction barbette precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltybarbette', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionBarbetteMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionBarbetteRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionBarbettePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionbarbettelaw', 'graduationcompoundauctioncompoundauctionbarbettemark']);

cmd('reunionbarbette', 'Pet syndicate reunion-compound-auction-compound-auction barbette precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionbarbette', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionBarbetteMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionBarbetteRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionBarbettePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionbarbettelaw', 'dividendcompoundauctioncompoundauctionbarbettemark']);

cmd('resonancebarbette', 'Hunter guild hall resonance-compound-auction-compound-auction barbette precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancebarbette', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionBarbetteMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionBarbetteRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionBarbettePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionbarbettelaw', 'yieldcompoundauctioncompoundauctionbarbettemark']);

cmd('sunsetbarbette', 'Heir-war sunset-compound-auction-compound-auction barbette precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetbarbette', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', compoundCounter: 'panelCompoundAuctionCompoundAuctionBarbetteMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionBarbetteRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-BARBETTE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionBarbettePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_BARBETTE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionbarbettelaw', 'panelcompoundauctioncompoundauctionbarbettemark']);
}
