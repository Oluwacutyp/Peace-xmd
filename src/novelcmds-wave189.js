// Novel wave-189 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackenceinte, dissentenceinte, lockenceinte, forfeitenceinte, reprieveenceinte, royaltyenceinte, reunionenceinte, resonanceenceinte, sunsetenceinte.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave189(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 189: buyback enceintes, dissent enceintes, lock
// enceintes, forfeit enceintes, reprieve enceintes, royalty
// enceintes, reunion enceintes, resonance enceintes, sunset
// enceintes.
// Compound-auction-compound-auction enceinte precedents /
// compound-auction enceinte precedents + forgery compounding,
// dissent enceinte precedents + claim compounding, lock enceinte
// precedents + ultimate compounding, forfeit enceinte precedents
// + endowment compounding, reprieve enceinte precedents +
// release compounding, royalty enceinte precedents + graduation
// compounding, reunion enceinte precedents + dividend
// compounding, resonance enceinte precedents + yield
// compounding, sunset enceinte precedents + panel compounding.
// All composed into wave 1–188 state: the enceinte cites the
// wave-187 revetment skim pool by 15%), partner compounding marks
// that revetment skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-187
// revetment skim pools. Enceinte-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte law/mark aliases already
// route to the older commands. No enceinte-family name existed
// 'enceinte'/'enceintes'/'sectenceinte' stay free.

cmd('buybackenceinte', 'Provenance buyback-compound-auction-compound-auction enceinte precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackenceinte', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionEnceinteMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionEnceinteRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionEnceintePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionenceintelaw', 'forgerycompoundauctioncompoundauctionenceintemark']);

cmd('dissentenceinte', 'Precedent dissent-compound-auction-compound-auction enceinte precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentenceinte', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', compoundCounter: 'claimCompoundAuctionCompoundAuctionEnceinteMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionEnceinteRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionEnceintePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionenceintelaw', 'claimcompoundauctioncompoundauctionenceintemark']);

cmd('lockenceinte', 'Raid lock-compound-auction-compound-auction enceinte precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockenceinte', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionEnceinteMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionEnceinteRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', precedentCounter: 'lockCompoundAuctionCompoundAuctionEnceintePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionenceintelaw', 'ultimatecompoundauctioncompoundauctionenceintemark']);

cmd('forfeitenceinte', 'Regent forfeit-compound-auction-compound-auction enceinte precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitenceinte', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionEnceinteMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionEnceinteRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionEnceintePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionenceintelaw', 'endowmentcompoundauctioncompoundauctionenceintemark']);

cmd('reprieveenceinte', 'Stable league reprieve-compound-auction-compound-auction enceinte precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprieveenceinte', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionEnceinteMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionEnceinteRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionEnceintePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionenceintelaw', 'releasecompoundauctioncompoundauctionenceintemark']);

cmd('royaltyenceinte', 'Patent royalty-compound-auction-compound-auction enceinte precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyenceinte', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionEnceinteMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionEnceinteRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionEnceintePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionenceintelaw', 'graduationcompoundauctioncompoundauctionenceintemark']);

cmd('reunionenceinte', 'Pet syndicate reunion-compound-auction-compound-auction enceinte precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionenceinte', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionEnceinteMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionEnceinteRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionEnceintePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionenceintelaw', 'dividendcompoundauctioncompoundauctionenceintemark']);

cmd('resonanceenceinte', 'Hunter guild hall resonance-compound-auction-compound-auction enceinte precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonanceenceinte', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionEnceinteMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionEnceinteRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionEnceintePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionenceintelaw', 'yieldcompoundauctioncompoundauctionenceintemark']);

cmd('sunsetenceinte', 'Heir-war sunset-compound-auction-compound-auction enceinte precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetenceinte', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', compoundCounter: 'panelCompoundAuctionCompoundAuctionEnceinteMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionEnceinteRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-ENCEINTE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionEnceintePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_ENCEINTE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionenceintelaw', 'panelcompoundauctioncompoundauctionenceintemark']);
}
