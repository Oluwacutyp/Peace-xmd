// Novel wave-242 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryzareba, claimzareba, ultimatezareba, endowmentzareba, releasezareba, graduationzareba, dividendzareba, yieldzareba, panelzareba.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave242(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 242: forgery zarebas, claim zarebas,
// ultimate zarebas, endowment zarebas, release
// zarebas, graduation zarebas, dividend zarebas,
// yield zarebas, panel zarebas.
// compound-auction zareba precedents + buyback compounding,
// claim zareba precedents + dissent compounding, ultimate
// zareba precedents + lock compounding, endowment zareba
// precedents + forfeit compounding, release zareba
// precedents + reprieve compounding, graduation zareba
// precedents + royalty compounding, dividend zareba
// precedents + reunion compounding, yield zareba precedents
// + resonance compounding, panel zareba precedents + sunset
// All composed into wave 1–241 state: the zareba cites the
// on the wave-240 laager skim pool by 15%; first-in-pair
// compounding marks that wave-240 laager skim pool (+10%
// precedent pool. Zareba-suffixed law/mark aliases and
// counters complement wave 241's first-in-pair half,
// closing the zareba family: the plain precedent/mark/
// ledger/scroll/stele/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba-suffixed law/mark aliases
// 'zareba'/'zarebas'/'sectzareba' stay free; plain

cmd('forgeryzareba', 'Provenance forgery-compound-auction-compound-auction zareba precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryzareba', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', compoundCounter: 'buybackCompoundAuctionCompoundAuctionZarebaMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionZarebaRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionZarebaPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionzarebalaw', 'buybackcompoundauctioncompoundauctionzarebamark']);

cmd('claimzareba', 'Precedent claim-compound-auction-compound-auction zareba precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimzareba', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', compoundCounter: 'dissentCompoundAuctionCompoundAuctionZarebaMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionZarebaRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', precedentCounter: 'claimCompoundAuctionCompoundAuctionZarebaPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionzarebalaw', 'dissentcompoundauctioncompoundauctionzarebamark']);

cmd('ultimatezareba', 'Raid ultimate-compound-auction-compound-auction zareba precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimatezareba', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', compoundCounter: 'lockCompoundAuctionCompoundAuctionZarebaMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionZarebaRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionZarebaPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionzarebalaw', 'lockcompoundauctioncompoundauctionzarebamark']);

cmd('endowmentzareba', 'Regent endowment-compound-auction-compound-auction zareba precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentzareba', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionZarebaMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionZarebaRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionZarebaPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionzarebalaw', 'forfeitcompoundauctioncompoundauctionzarebamark']);

cmd('releasezareba', 'Stable league release-compound-auction-compound-auction zareba precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releasezareba', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionZarebaMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionZarebaRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', precedentCounter: 'releaseCompoundAuctionCompoundAuctionZarebaPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionzarebalaw', 'reprievecompoundauctioncompoundauctionzarebamark']);

cmd('graduationzareba', 'Lineage graduation-compound-auction-compound-auction zareba precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationzareba', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionZarebaMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionZarebaRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', precedentCounter: 'graduationCompoundAuctionCompoundAuctionZarebaPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionzarebalaw', 'royaltycompoundauctioncompoundauctionzarebamark']);

cmd('dividendzareba', 'Pet syndicate dividend-compound-auction-compound-auction zareba precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendzareba', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', compoundCounter: 'reunionCompoundAuctionCompoundAuctionZarebaMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionZarebaRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', precedentCounter: 'dividendCompoundAuctionCompoundAuctionZarebaPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionzarebalaw', 'reunioncompoundauctioncompoundauctionzarebamark']);

cmd('yieldzareba', 'Hunter guild hall yield-compound-auction-compound-auction zareba precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldzareba', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionZarebaMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionZarebaRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', precedentCounter: 'yieldCompoundAuctionCompoundAuctionZarebaPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionzarebalaw', 'resonancecompoundauctioncompoundauctionzarebamark']);

cmd('panelzareba', 'Heir-war panel-compound-auction-compound-auction zareba precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelzareba', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionZarebaMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionZarebaRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', precedentCounter: 'panelCompoundAuctionCompoundAuctionZarebaPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionzarebalaw', 'sunsetcompoundauctioncompoundauctionzarebamark']);
}
