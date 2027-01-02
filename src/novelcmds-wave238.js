// Novel wave-238 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgerywagenburg, claimwagenburg, ultimatewagenburg, endowmentwagenburg, releasewagenburg, graduationwagenburg, dividendwagenburg, yieldwagenburg, panelwagenburg.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave238(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 238: forgery wagenburgs, claim wagenburgs,
// ultimate wagenburgs, endowment wagenburgs, release
// wagenburgs, graduation wagenburgs, dividend wagenburgs,
// yield wagenburgs, panel wagenburgs.
// compound-auction wagenburg precedents + buyback compounding,
// claim wagenburg precedents + dissent compounding, ultimate
// wagenburg precedents + lock compounding, endowment wagenburg
// precedents + forfeit compounding, release wagenburg
// precedents + reprieve compounding, graduation wagenburg
// precedents + royalty compounding, dividend wagenburg
// precedents + reunion compounding, yield wagenburg precedents
// + resonance compounding, panel wagenburg precedents + sunset
// All composed into wave 1–237 state: the wagenburg cites the
// on the wave-236 tabor skim pool by 15%; first-in-pair
// compounding marks that wave-236 tabor skim pool (+10%
// precedent pool. Wagenburg-suffixed law/mark aliases and
// counters complement wave 237's first-in-pair half,
// closing the wagenburg family: the plain precedent/mark/
// ledger/scroll/stele/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg-suffixed law/mark aliases
// 'wagenburg'/'wagenburgs'/'sectwagenburg' stay free; plain

cmd('forgerywagenburg', 'Provenance forgery-compound-auction-compound-auction wagenburg precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgerywagenburg', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', compoundCounter: 'buybackCompoundAuctionCompoundAuctionWagenburgMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionWagenburgRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionWagenburgPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionwagenburglaw', 'buybackcompoundauctioncompoundauctionwagenburgmark']);

cmd('claimwagenburg', 'Precedent claim-compound-auction-compound-auction wagenburg precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimwagenburg', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', compoundCounter: 'dissentCompoundAuctionCompoundAuctionWagenburgMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionWagenburgRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', precedentCounter: 'claimCompoundAuctionCompoundAuctionWagenburgPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionwagenburglaw', 'dissentcompoundauctioncompoundauctionwagenburgmark']);

cmd('ultimatewagenburg', 'Raid ultimate-compound-auction-compound-auction wagenburg precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatewagenburg', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', compoundCounter: 'lockCompoundAuctionCompoundAuctionWagenburgMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionWagenburgRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionWagenburgPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionwagenburglaw', 'lockcompoundauctioncompoundauctionwagenburgmark']);

cmd('endowmentwagenburg', 'Regent endowment-compound-auction-compound-auction wagenburg precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentwagenburg', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionWagenburgMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionWagenburgRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionWagenburgPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionwagenburglaw', 'forfeitcompoundauctioncompoundauctionwagenburgmark']);

cmd('releasewagenburg', 'Stable league release-compound-auction-compound-auction wagenburg precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasewagenburg', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionWagenburgMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionWagenburgRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', precedentCounter: 'releaseCompoundAuctionCompoundAuctionWagenburgPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionwagenburglaw', 'reprievecompoundauctioncompoundauctionwagenburgmark']);

cmd('graduationwagenburg', 'Lineage graduation-compound-auction-compound-auction wagenburg precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationwagenburg', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionWagenburgMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionWagenburgRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', precedentCounter: 'graduationCompoundAuctionCompoundAuctionWagenburgPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionwagenburglaw', 'royaltycompoundauctioncompoundauctionwagenburgmark']);

cmd('dividendwagenburg', 'Pet syndicate dividend-compound-auction-compound-auction wagenburg precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendwagenburg', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', compoundCounter: 'reunionCompoundAuctionCompoundAuctionWagenburgMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionWagenburgRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', precedentCounter: 'dividendCompoundAuctionCompoundAuctionWagenburgPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionwagenburglaw', 'reunioncompoundauctioncompoundauctionwagenburgmark']);

cmd('yieldwagenburg', 'Hunter guild hall yield-compound-auction-compound-auction wagenburg precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldwagenburg', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionWagenburgMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionWagenburgRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', precedentCounter: 'yieldCompoundAuctionCompoundAuctionWagenburgPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionwagenburglaw', 'resonancecompoundauctioncompoundauctionwagenburgmark']);

cmd('panelwagenburg', 'Heir-war panel-compound-auction-compound-auction wagenburg precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelwagenburg', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionWagenburgMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionWagenburgRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-WAGENBURG', precedentCounter: 'panelCompoundAuctionCompoundAuctionWagenburgPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_WAGENBURG_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionwagenburglaw', 'sunsetcompoundauctioncompoundauctionwagenburgmark']);
}
