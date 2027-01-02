// Novel wave-182 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerycovertway, claimcovertway, ultimatecovertway, endowmentcovertway, releasecovertway, graduationcovertway, dividendcovertway, yieldcovertway, panelcovertway.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave182(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 182: forgery covertways, claim covertways, ultimate
// covertways, endowment covertways, release covertways, graduation
// covertways, dividend covertways, yield covertways, panel covertways.
// compound-auction covertway precedents + buyback compounding,
// claim covertway precedents + dissent compounding, ultimate
// covertway precedents + lock compounding, endowment covertway
// precedents + forfeit compounding, release covertway precedents
// + reprieve compounding, graduation covertway precedents +
// royalty compounding, dividend covertway precedents + reunion
// compounding, yield covertway precedents + resonance
// compounding, panel covertway precedents + sunset compounding.
// All composed into wave 1–181 state: the covertway cites the
// wave-180 placeofarms skim pool by 15%), first-in-pair compounding
// marks that placeofarms skim pool (+10% growth atop each new
// wave-180 placeofarms skim pools. Covertway-suffixed law/mark aliases
// and counters complement wave 181's first-in-pair half: the
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/placeofarms/covertway law/mark aliases already
// route to the older commands. Covertway-family names complement
// wave 181's first-in-pair half (plain 'tablet' already

cmd('forgerycovertway', 'Provenance forgery-compound-auction-compound-auction covertway precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerycovertway', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', compoundCounter: 'buybackCompoundAuctionCompoundAuctionCovertwayMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionCovertwayRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionCovertwayPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctioncovertwaylaw', 'buybackcompoundauctioncompoundauctioncovertwaymark']);

cmd('claimcovertway', 'Precedent claim-compound-auction-compound-auction covertway precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimcovertway', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', compoundCounter: 'dissentCompoundAuctionCompoundAuctionCovertwayMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionCovertwayRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', precedentCounter: 'claimCompoundAuctionCompoundAuctionCovertwayPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctioncovertwaylaw', 'dissentcompoundauctioncompoundauctioncovertwaymark']);

cmd('ultimatecovertway', 'Raid ultimate-compound-auction-compound-auction covertway precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatecovertway', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', compoundCounter: 'lockCompoundAuctionCompoundAuctionCovertwayMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionCovertwayRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionCovertwayPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctioncovertwaylaw', 'lockcompoundauctioncompoundauctioncovertwaymark']);

cmd('endowmentcovertway', 'Regent endowment-compound-auction-compound-auction covertway precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentcovertway', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionCovertwayMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionCovertwayRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionCovertwayPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctioncovertwaylaw', 'forfeitcompoundauctioncompoundauctioncovertwaymark']);

cmd('releasecovertway', 'Stable league release-compound-auction-compound-auction covertway precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasecovertway', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionCovertwayMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionCovertwayRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', precedentCounter: 'releaseCompoundAuctionCompoundAuctionCovertwayPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctioncovertwaylaw', 'reprievecompoundauctioncompoundauctioncovertwaymark']);

cmd('graduationcovertway', 'Lineage graduation-compound-auction-compound-auction covertway precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationcovertway', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionCovertwayMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionCovertwayRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', precedentCounter: 'graduationCompoundAuctionCompoundAuctionCovertwayPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctioncovertwaylaw', 'royaltycompoundauctioncompoundauctioncovertwaymark']);

cmd('dividendcovertway', 'Pet syndicate dividend-compound-auction-compound-auction covertway precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendcovertway', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', compoundCounter: 'reunionCompoundAuctionCompoundAuctionCovertwayMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionCovertwayRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', precedentCounter: 'dividendCompoundAuctionCompoundAuctionCovertwayPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctioncovertwaylaw', 'reunioncompoundauctioncompoundauctioncovertwaymark']);

cmd('yieldcovertway', 'Hunter guild hall yield-compound-auction-compound-auction covertway precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldcovertway', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionCovertwayMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionCovertwayRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', precedentCounter: 'yieldCompoundAuctionCompoundAuctionCovertwayPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctioncovertwaylaw', 'resonancecompoundauctioncompoundauctioncovertwaymark']);

cmd('panelcovertway', 'Heir-war panel-compound-auction-compound-auction covertway precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelcovertway', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionCovertwayMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionCovertwayRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-COVERTWAY', precedentCounter: 'panelCompoundAuctionCompoundAuctionCovertwayPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_COVERTWAY_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctioncovertwaylaw', 'sunsetcompoundauctioncompoundauctioncovertwaymark']);
}
