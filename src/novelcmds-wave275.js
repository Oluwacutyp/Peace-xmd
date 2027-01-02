// Novel wave-275 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackkeepfast, dissentkeepfast, lockkeepfast, forfeitkeepfast, reprievekeepfast, royaltykeepfast, reunionkeepfast, resonancekeepfast, sunsetkeepfast.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave275(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 275: buyback keepfasts, dissent keepfasts, lock
// keepfasts, forfeit keepfasts, reprieve keepfasts, royalty
// keepfasts, reunion keepfasts, resonance keepfasts, sunset
// keepfasts.
// Compound-auction-compound-auction keepfast precedents +
// partner compounding: buyback keepfast precedents + forgery
// compounding, dissent keepfast precedents + claim compounding,
// lock keepfast precedents + ultimate compounding, forfeit
// keepfast precedents + endowment compounding, reprieve
// keepfast precedents + release compounding, royalty keepfast
// precedents + graduation compounding, reunion keepfast
// precedents + dividend compounding, resonance keepfast
// precedents + yield compounding, sunset keepfast precedents +
// panel compounding.
// All composed into wave 1–274 state: citing the law in the first
// precedent pool (the pool the wave-33 charter auctions) pays the
// holder 5 stones and deepens the citer's next royalty claim on
// the wave-273 watchtower skim pool by 15%, partner compounding
// marks that watchtower skim pool (+10% growth atop each new
// skim), and the claim writes fresh law back into the precedent
// pool. Reuses the shared compoundPrecedentCmd body over wave-273
// watchtower skim pools. Keepfast-suffixed law/mark aliases and
// counters: the plain precedent/mark/obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba/boma/kraal/hillfort/oppidum/castellum/castrum/ringwork/shellkeep/towerhouse/peletower/fortalice/bastionkeep/citadelkeep/fortkeep/gatehouse/watchtower/keepfast-suffixed
// law/mark aliases already route to the older commands. No
// keepfast-family name existed before; plain
// 'keepfast'/'keepfasts'/'sectkeepfast' stay free.

cmd('buybackkeepfast', 'Provenance buyback-compound-auction-compound-auction keepfast precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackkeepfast', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionKeepfastMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionKeepfastRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', precedentCounter: 'buybackCompoundAuctionCompoundAuctionKeepfastPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionkeepfastlaw', 'forgerycompoundauctioncompoundauctionkeepfastmark']);

cmd('dissentkeepfast', 'Precedent dissent-compound-auction-compound-auction keepfast precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentkeepfast', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', compoundCounter: 'claimCompoundAuctionCompoundAuctionKeepfastMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionKeepfastRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', precedentCounter: 'dissentCompoundAuctionCompoundAuctionKeepfastPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionkeepfastlaw', 'claimcompoundauctioncompoundauctionkeepfastmark']);

cmd('lockkeepfast', 'Raid lock-compound-auction-compound-auction keepfast precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockkeepfast', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionKeepfastMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionKeepfastRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', precedentCounter: 'lockCompoundAuctionCompoundAuctionKeepfastPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionkeepfastlaw', 'ultimatecompoundauctioncompoundauctionkeepfastmark']);

cmd('forfeitkeepfast', 'Regent forfeit-compound-auction-compound-auction keepfast precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitkeepfast', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionKeepfastMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionKeepfastRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionKeepfastPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionkeepfastlaw', 'endowmentcompoundauctioncompoundauctionkeepfastmark']);

cmd('reprievekeepfast', 'Stable league reprieve-compound-auction-compound-auction keepfast precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievekeepfast', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', compoundCounter: 'releaseCompoundAuctionCompoundAuctionKeepfastMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionKeepfastRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionKeepfastPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionkeepfastlaw', 'releasecompoundauctioncompoundauctionkeepfastmark']);

cmd('royaltykeepfast', 'Patent royalty-compound-auction-compound-auction keepfast precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltykeepfast', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', compoundCounter: 'graduationCompoundAuctionCompoundAuctionKeepfastMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionKeepfastRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionKeepfastPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionkeepfastlaw', 'graduationcompoundauctioncompoundauctionkeepfastmark']);

cmd('reunionkeepfast', 'Pet syndicate reunion-compound-auction-compound-auction keepfast precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionkeepfast', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', compoundCounter: 'dividendCompoundAuctionCompoundAuctionKeepfastMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionKeepfastRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', precedentCounter: 'reunionCompoundAuctionCompoundAuctionKeepfastPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionkeepfastlaw', 'dividendcompoundauctioncompoundauctionkeepfastmark']);

cmd('resonancekeepfast', 'Hunter guild hall resonance-compound-auction-compound-auction keepfast precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancekeepfast', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', compoundCounter: 'yieldCompoundAuctionCompoundAuctionKeepfastMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionKeepfastRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionKeepfastPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionkeepfastlaw', 'yieldcompoundauctioncompoundauctionkeepfastmark']);

cmd('sunsetkeepfast', 'Heir-war sunset-compound-auction-compound-auction keepfast precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetkeepfast', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', compoundCounter: 'panelCompoundAuctionCompoundAuctionKeepfastMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionKeepfastRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-KEEPFAST', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionKeepfastPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_KEEPFAST_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionkeepfastlaw', 'panelcompoundauctioncompoundauctionkeepfastmark']);
}
