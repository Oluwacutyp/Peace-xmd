// Novel wave-290 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryinnerbailey, claiminnerbailey, ultimateinnerbailey, endowmentinnerbailey, releaseinnerbailey, graduationinnerbailey, dividendinnerbailey, yieldinnerbailey, panelinnerbailey.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave290(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 290: forgery innerbaileys, claim innerbaileys,
// ultimate innerbaileys, endowment innerbaileys, release
// innerbaileys, graduation innerbaileys, dividend innerbaileys,
// yield innerbaileys, panel innerbaileys.
// Compound-auction-compound-auction innerbailey precedents +
// first-in-pair compounding: forgery innerbailey precedents +
// buyback compounding, claim innerbailey precedents + dissent
// compounding, ultimate innerbailey precedents + lock
// compounding, endowment innerbailey precedents + forfeit
// compounding, release innerbailey precedents + reprieve
// compounding, graduation innerbailey precedents + royalty
// compounding, dividend innerbailey precedents + reunion
// compounding, yield innerbailey precedents + resonance
// compounding, panel innerbailey precedents + sunset
// compounding.
// All composed into wave 1–289 state: citing the law in the
// partner precedent pool (the pool the wave-34 charter
// auctions) pays the holder 5 stones and deepens the citer's
// next royalty claim on the wave-288 outerbailey skim pool by
// 15%; first-in-pair compounding marks that outerbailey skim
// pool (+10% growth atop each new skim), and the claim writes
// fresh law back into the precedent pool. Reuses the shared
// compoundPrecedentCmd body over wave-288 outerbailey skim pools.
// Innerbailey-suffixed law/mark aliases and counters complement
// wave 289's first-in-pair half, closing the innerbailey
// family: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast/stronghold/donjonkeep/mottekeep/baileykeep/curtainwall/outerbailey/innerbailey-suffixed
// law/mark aliases already route to the older commands.
// Plain 'innerbailey'/'innerbaileys'/'sectinnerbailey' stay free.

cmd('forgeryinnerbailey', 'Provenance forgery-compound-auction-compound-auction innerbailey precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryinnerbailey', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', compoundCounter: 'buybackCompoundAuctionCompoundAuctionInnerbaileyMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionInnerbaileyRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionInnerbaileyPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctioninnerbaileylaw', 'buybackcompoundauctioncompoundauctioninnerbaileymark']);

cmd('claiminnerbailey', 'Precedent claim-compound-auction-compound-auction innerbailey precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claiminnerbailey', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', compoundCounter: 'dissentCompoundAuctionCompoundAuctionInnerbaileyMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionInnerbaileyRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', precedentCounter: 'claimCompoundAuctionCompoundAuctionInnerbaileyPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctioninnerbaileylaw', 'dissentcompoundauctioncompoundauctioninnerbaileymark']);

cmd('ultimateinnerbailey', 'Raid ultimate-compound-auction-compound-auction innerbailey precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateinnerbailey', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', compoundCounter: 'lockCompoundAuctionCompoundAuctionInnerbaileyMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionInnerbaileyRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionInnerbaileyPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctioninnerbaileylaw', 'lockcompoundauctioncompoundauctioninnerbaileymark']);

cmd('endowmentinnerbailey', 'Regent endowment-compound-auction-compound-auction innerbailey precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentinnerbailey', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionInnerbaileyMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionInnerbaileyRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionInnerbaileyPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctioninnerbaileylaw', 'forfeitcompoundauctioncompoundauctioninnerbaileymark']);

cmd('releaseinnerbailey', 'Stable league release-compound-auction-compound-auction innerbailey precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseinnerbailey', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionInnerbaileyMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionInnerbaileyRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', precedentCounter: 'releaseCompoundAuctionCompoundAuctionInnerbaileyPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctioninnerbaileylaw', 'reprievecompoundauctioncompoundauctioninnerbaileymark']);

cmd('graduationinnerbailey', 'Lineage graduation-compound-auction-compound-auction innerbailey precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationinnerbailey', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionInnerbaileyMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionInnerbaileyRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', precedentCounter: 'graduationCompoundAuctionCompoundAuctionInnerbaileyPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctioninnerbaileylaw', 'royaltycompoundauctioncompoundauctioninnerbaileymark']);

cmd('dividendinnerbailey', 'Pet syndicate dividend-compound-auction-compound-auction innerbailey precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendinnerbailey', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', compoundCounter: 'reunionCompoundAuctionCompoundAuctionInnerbaileyMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionInnerbaileyRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', precedentCounter: 'dividendCompoundAuctionCompoundAuctionInnerbaileyPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctioninnerbaileylaw', 'reunioncompoundauctioncompoundauctioninnerbaileymark']);

cmd('yieldinnerbailey', 'Hunter guild hall yield-compound-auction-compound-auction innerbailey precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldinnerbailey', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionInnerbaileyMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionInnerbaileyRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', precedentCounter: 'yieldCompoundAuctionCompoundAuctionInnerbaileyPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctioninnerbaileylaw', 'resonancecompoundauctioncompoundauctioninnerbaileymark']);

cmd('panelinnerbailey', 'Heir-war panel-compound-auction-compound-auction innerbailey precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelinnerbailey', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionInnerbaileyMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionInnerbaileyRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-INNERBAILEY', precedentCounter: 'panelCompoundAuctionCompoundAuctionInnerbaileyPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_INNERBAILEY_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctioninnerbaileylaw', 'sunsetcompoundauctioncompoundauctioninnerbaileymark']);
}
