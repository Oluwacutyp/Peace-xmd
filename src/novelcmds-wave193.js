// Novel wave-193 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackfosse, dissentfosse, lockfosse, forfeitfosse, reprievefosse, royaltyfosse, reunionfosse, resonancefosse, sunsetfosse.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave193(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 193: buyback fosses, dissent fosses, lock
// fosses, forfeit fosses, reprieve fosses, royalty
// fosses, reunion fosses, resonance fosses, sunset
// fosses.
// Compound-auction-compound-auction fosse precedents /
// compound-auction fosse precedents + forgery compounding,
// dissent fosse precedents + claim compounding, lock fosse
// precedents + ultimate compounding, forfeit fosse precedents
// + endowment compounding, reprieve fosse precedents +
// release compounding, royalty fosse precedents + graduation
// compounding, reunion fosse precedents + dividend
// compounding, resonance fosse precedents + yield
// compounding, sunset fosse precedents + panel compounding.
// All composed into wave 1–192 state: the fosse cites the
// wave-191 moat skim pool by 15%), partner compounding marks
// that moat skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-191
// moat skim pools. Fosse-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse law/mark aliases already
// route to the older commands. No fosse-family name existed
// 'fosse'/'fosses'/'sectfosse' stay free.

cmd('buybackfosse', 'Provenance buyback-compound-auction-compound-auction fosse precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackfosse', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionFosseMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionFosseRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', precedentCounter: 'buybackCompoundAuctionCompoundAuctionFossePrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionfosselaw', 'forgerycompoundauctioncompoundauctionfossemark']);

cmd('dissentfosse', 'Precedent dissent-compound-auction-compound-auction fosse precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentfosse', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', compoundCounter: 'claimCompoundAuctionCompoundAuctionFosseMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionFosseRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', precedentCounter: 'dissentCompoundAuctionCompoundAuctionFossePrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionfosselaw', 'claimcompoundauctioncompoundauctionfossemark']);

cmd('lockfosse', 'Raid lock-compound-auction-compound-auction fosse precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockfosse', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionFosseMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionFosseRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', precedentCounter: 'lockCompoundAuctionCompoundAuctionFossePrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionfosselaw', 'ultimatecompoundauctioncompoundauctionfossemark']);

cmd('forfeitfosse', 'Regent forfeit-compound-auction-compound-auction fosse precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitfosse', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionFosseMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionFosseRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionFossePrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionfosselaw', 'endowmentcompoundauctioncompoundauctionfossemark']);

cmd('reprievefosse', 'Stable league reprieve-compound-auction-compound-auction fosse precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievefosse', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', compoundCounter: 'releaseCompoundAuctionCompoundAuctionFosseMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionFosseRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionFossePrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionfosselaw', 'releasecompoundauctioncompoundauctionfossemark']);

cmd('royaltyfosse', 'Patent royalty-compound-auction-compound-auction fosse precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyfosse', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', compoundCounter: 'graduationCompoundAuctionCompoundAuctionFosseMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionFosseRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionFossePrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionfosselaw', 'graduationcompoundauctioncompoundauctionfossemark']);

cmd('reunionfosse', 'Pet syndicate reunion-compound-auction-compound-auction fosse precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionfosse', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', compoundCounter: 'dividendCompoundAuctionCompoundAuctionFosseMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionFosseRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', precedentCounter: 'reunionCompoundAuctionCompoundAuctionFossePrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionfosselaw', 'dividendcompoundauctioncompoundauctionfossemark']);

cmd('resonancefosse', 'Hunter guild hall resonance-compound-auction-compound-auction fosse precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancefosse', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', compoundCounter: 'yieldCompoundAuctionCompoundAuctionFosseMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionFosseRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionFossePrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionfosselaw', 'yieldcompoundauctioncompoundauctionfossemark']);

cmd('sunsetfosse', 'Heir-war sunset-compound-auction-compound-auction fosse precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetfosse', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', compoundCounter: 'panelCompoundAuctionCompoundAuctionFosseMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionFosseRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-FOSSE', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionFossePrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_FOSSE_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionfosselaw', 'panelcompoundauctioncompoundauctionfossemark']);
}
