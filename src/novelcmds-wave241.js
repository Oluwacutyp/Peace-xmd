// Novel wave-241 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): buybackzareba, dissentzareba, lockzareba, forfeitzareba, reprievezareba, royaltyzareba, reunionzareba, resonancezareba, sunsetzareba.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave241(cmd, deps) {
  const { BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 241: buyback zarebas, dissent zarebas, lock
// zarebas, forfeit zarebas, reprieve zarebas, royalty
// zarebas, reunion zarebas, resonance zarebas, sunset
// zarebas.
// Compound-auction-compound-auction zareba precedents /
// compound-auction zareba precedents + forgery compounding,
// dissent zareba precedents + claim compounding, lock zareba
// precedents + ultimate compounding, forfeit zareba precedents
// + endowment compounding, reprieve zareba precedents +
// release compounding, royalty zareba precedents + graduation
// compounding, reunion zareba precedents + dividend
// compounding, resonance zareba precedents + yield
// compounding, sunset zareba precedents + panel compounding.
// All composed into wave 1–240 state: the zareba cites the
// wave-239 laager skim pool by 15%), partner compounding marks
// that laager skim pool (+10% growth atop each new skim), and
// Reuses the wave 23 compoundPrecedentCmd body over wave-239
// laager skim pools. Zareba-suffixed law/mark aliases and
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch/berm/bastionette/demilune/cavalier/orillon/placeofarms/covertway/talus/batter/revetment/enceinte/moat/fosse/escarp/salient/traverse/parados/sallyport/postern/rampart/bulwark/stockade/palisade/abatis/gabion/fascine/blockhouse/citadel/flank/gorge/chevauxdefrise/fraise/palanka/tabor/wagenburg/laager/zareba law/mark aliases already
// route to the older commands. No zareba-family name existed
// before; plain 'zareba'/'zarebas'/'sectzareba' stay free.

cmd('buybackzareba', 'Provenance buyback-compound-auction-compound-auction zareba precedents + forgery-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'buybackzareba', icon: '👑🏺🪨🔨💎📈', title: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA PRECEDENTS / FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA COMPOUNDING',
  skimList: 'buybackCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', compoundCounter: 'forgeryCompoundAuctionCompoundAuctionZarebaMarks',
  royaltyCounter: 'buybackCompoundAuctionCompoundAuctionZarebaRoyalties', precedentList: 'buybackCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', precedentCounter: 'buybackCompoundAuctionCompoundAuctionZarebaPrecedents',
  precedentRoyalty: BUYBACK_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, source: '.buybackcharter auction close' }),
  ['buybackcompoundauctioncompoundauctionzarebalaw', 'forgerycompoundauctioncompoundauctionzarebamark']);

cmd('dissentzareba', 'Precedent dissent-compound-auction-compound-auction zareba precedents + claim-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dissentzareba', icon: '👑⚖️🪨🔨⛓️💎', title: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA PRECEDENTS / CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA COMPOUNDING',
  skimList: 'dissentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', compoundCounter: 'claimCompoundAuctionCompoundAuctionZarebaMarks',
  royaltyCounter: 'dissentCompoundAuctionCompoundAuctionZarebaRoyalties', precedentList: 'dissentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', precedentCounter: 'dissentCompoundAuctionCompoundAuctionZarebaPrecedents',
  precedentRoyalty: DISSENT_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, source: '.dissentcharter auction close' }),
  ['dissentcompoundauctioncompoundauctionzarebalaw', 'claimcompoundauctioncompoundauctionzarebamark']);

cmd('lockzareba', 'Raid lock-compound-auction-compound-auction zareba precedents + ultimate-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'lockzareba', icon: '🏷️🌕🔒🪨🔨💎', title: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA PRECEDENTS / ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA COMPOUNDING',
  skimList: 'lockCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', compoundCounter: 'ultimateCompoundAuctionCompoundAuctionZarebaMarks',
  royaltyCounter: 'lockCompoundAuctionCompoundAuctionZarebaRoyalties', precedentList: 'lockCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', precedentCounter: 'lockCompoundAuctionCompoundAuctionZarebaPrecedents',
  precedentRoyalty: LOCK_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, source: '.lockcharter auction close' }),
  ['lockcompoundauctioncompoundauctionzarebalaw', 'ultimatecompoundauctioncompoundauctionzarebamark']);

cmd('forfeitzareba', 'Regent forfeit-compound-auction-compound-auction zareba precedents + endowment-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forfeitzareba', icon: '🏛️👑⚖️🔨🪨💎', title: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA PRECEDENTS / ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA COMPOUNDING',
  skimList: 'forfeitCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', compoundCounter: 'endowmentCompoundAuctionCompoundAuctionZarebaMarks',
  royaltyCounter: 'forfeitCompoundAuctionCompoundAuctionZarebaRoyalties', precedentList: 'forfeitCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', precedentCounter: 'forfeitCompoundAuctionCompoundAuctionZarebaPrecedents',
  precedentRoyalty: FORFEIT_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, source: '.forfeitcharter auction close' }),
  ['forfeitcompoundauctioncompoundauctionzarebalaw', 'endowmentcompoundauctioncompoundauctionzarebamark']);

cmd('reprievezareba', 'Stable league reprieve-compound-auction-compound-auction zareba precedents + release-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reprievezareba', icon: '🐎⬆️🕊️🪨🔨💎', title: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA PRECEDENTS / RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA COMPOUNDING',
  skimList: 'reprieveCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', compoundCounter: 'releaseCompoundAuctionCompoundAuctionZarebaMarks',
  royaltyCounter: 'reprieveCompoundAuctionCompoundAuctionZarebaRoyalties', precedentList: 'reprieveCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', precedentCounter: 'reprieveCompoundAuctionCompoundAuctionZarebaPrecedents',
  precedentRoyalty: REPRIEVE_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, source: '.reprievecharter auction close' }),
  ['reprievecompoundauctioncompoundauctionzarebalaw', 'releasecompoundauctioncompoundauctionzarebamark']);

cmd('royaltyzareba', 'Patent royalty-compound-auction-compound-auction zareba precedents + graduation-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'royaltyzareba', icon: '☠️🪨⚖️🔨💎📈', title: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA PRECEDENTS / GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA COMPOUNDING',
  skimList: 'royaltyCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', compoundCounter: 'graduationCompoundAuctionCompoundAuctionZarebaMarks',
  royaltyCounter: 'royaltyCompoundAuctionCompoundAuctionZarebaRoyalties', precedentList: 'royaltyCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', precedentCounter: 'royaltyCompoundAuctionCompoundAuctionZarebaPrecedents',
  precedentRoyalty: ROYALTY_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, source: '.royaltycharter auction close' }),
  ['royaltycompoundauctioncompoundauctionzarebalaw', 'graduationcompoundauctioncompoundauctionzarebamark']);

cmd('reunionzareba', 'Pet syndicate reunion-compound-auction-compound-auction zareba precedents + dividend-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'reunionzareba', icon: '🐾🤝↩️🪨🔨💎', title: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA PRECEDENTS / DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA COMPOUNDING',
  skimList: 'reunionCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', compoundCounter: 'dividendCompoundAuctionCompoundAuctionZarebaMarks',
  royaltyCounter: 'reunionCompoundAuctionCompoundAuctionZarebaRoyalties', precedentList: 'reunionCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', precedentCounter: 'reunionCompoundAuctionCompoundAuctionZarebaPrecedents',
  precedentRoyalty: REUNION_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, source: '.reunioncharter auction close' }),
  ['reunioncompoundauctioncompoundauctionzarebalaw', 'dividendcompoundauctioncompoundauctionzarebamark']);

cmd('resonancezareba', 'Hunter guild hall resonance-compound-auction-compound-auction zareba precedents + yield-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'resonancezareba', icon: '🎯🏛️👑🎼🔔🪨', title: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA PRECEDENTS / YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA COMPOUNDING',
  skimList: 'resonanceCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', compoundCounter: 'yieldCompoundAuctionCompoundAuctionZarebaMarks',
  royaltyCounter: 'resonanceCompoundAuctionCompoundAuctionZarebaRoyalties', precedentList: 'resonanceCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', precedentCounter: 'resonanceCompoundAuctionCompoundAuctionZarebaPrecedents',
  precedentRoyalty: RESONANCE_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, source: '.resonancecharter auction close' }),
  ['resonancecompoundauctioncompoundauctionzarebalaw', 'yieldcompoundauctioncompoundauctionzarebamark']);

cmd('sunsetzareba', 'Heir-war sunset-compound-auction-compound-auction zareba precedents + panel-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'sunsetzareba', icon: '👑🌑🕊️🌇🪨🔨', title: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA PRECEDENTS / PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA COMPOUNDING',
  skimList: 'sunsetCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', compoundCounter: 'panelCompoundAuctionCompoundAuctionZarebaMarks',
  royaltyCounter: 'sunsetCompoundAuctionCompoundAuctionZarebaRoyalties', precedentList: 'sunsetCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-ZAREBA', precedentCounter: 'sunsetCompoundAuctionCompoundAuctionZarebaPrecedents',
  precedentRoyalty: SUNSET_COMPOUND_AUCTION_COMPOUND_AUCTION_ZAREBA_PRECEDENT_ROYALTY, source: '.sunsetcharter auction close' }),
  ['sunsetcompoundauctioncompoundauctionzarebalaw', 'panelcompoundauctioncompoundauctionzarebamark']);
}
