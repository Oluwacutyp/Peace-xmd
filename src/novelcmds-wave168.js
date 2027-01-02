// Novel wave-168 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): forgeryditch, claimditch, ultimateditch, endowmentditch, releaseditch, graduationditch, dividendditch, yieldditch, panelditch.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave168(cmd, deps) {
  const { CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, compoundPrecedentCmd, world } = deps;
// ── Wave 168: forgery ditches, claim ditches, ultimate
// ditches, endowment ditches, release ditches, graduation
// ditches, dividend ditches, yield ditches, panel ditches.
// compound-auction ditch precedents + buyback compounding,
// claim ditch precedents + dissent compounding, ultimate
// ditch precedents + lock compounding, endowment ditch
// precedents + forfeit compounding, release ditch precedents
// + reprieve compounding, graduation ditch precedents +
// royalty compounding, dividend ditch precedents + reunion
// compounding, yield ditch precedents + resonance
// compounding, panel ditch precedents + sunset compounding.
// All composed into wave 1–167 state: the ditch cites the
// wave-166 scarp skim pool by 15%), first-in-pair compounding
// marks that scarp skim pool (+10% growth atop each new
// wave-166 scarp skim pools. Ditch-suffixed law/mark aliases
// and counters complement wave 167's first-in-pair half: the
// obelisk/monolith/pylon/menhir/dolmen/cromlech/cairn/trilithon/henge/barrow/tumulus/megalith/orthostat/capstone/sarsen/lintel/quern/broch/dun/rath/crannog/motte/bailey/keep/donjon/barbican/machicolation/portcullis/battlement/crenellation/bastion/redoubt/glacis/ravelin/casemate/curtain/barbette/hornwork/crownwork/tenaille/caponier/counterscarp/coveredway/parapet/embrasure/merlon/fleche/redan/lunette/bonnet/counterslope/banquette/terreplein/scarp/ditch law/mark aliases already
// route to the older commands. Ditch-family names complement
// wave 167's first-in-pair half (plain 'tablet' already

cmd('forgeryditch', 'Provenance forgery-compound-auction-compound-auction ditch precedents + buyback-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'forgeryditch', icon: '👑🏺🪨💎🔨📈', title: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH PRECEDENTS / BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH COMPOUNDING',
  skimList: 'forgeryCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'BUYBACK-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', compoundCounter: 'buybackCompoundAuctionCompoundAuctionDitchMarks',
  royaltyCounter: 'forgeryCompoundAuctionCompoundAuctionDitchRoyalties', precedentList: 'forgeryCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'FORGERY-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', precedentCounter: 'forgeryCompoundAuctionCompoundAuctionDitchPrecedents',
  precedentRoyalty: FORGERY_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, source: '.forgerycharter auction close' }),
  ['forgerycompoundauctioncompoundauctionditchlaw', 'buybackcompoundauctioncompoundauctionditchmark']);

cmd('claimditch', 'Precedent claim-compound-auction-compound-auction ditch precedents + dissent-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'claimditch', icon: '👑⚖️⛓️📈💎🪨🔨', title: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH PRECEDENTS / DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH COMPOUNDING',
  skimList: 'claimCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'DISSENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', compoundCounter: 'dissentCompoundAuctionCompoundAuctionDitchMarks',
  royaltyCounter: 'claimCompoundAuctionCompoundAuctionDitchRoyalties', precedentList: 'claimCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'CLAIM-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', precedentCounter: 'claimCompoundAuctionCompoundAuctionDitchPrecedents',
  precedentRoyalty: CLAIM_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, source: '.claimcharter auction close' }),
  ['claimcompoundauctioncompoundauctionditchlaw', 'dissentcompoundauctioncompoundauctionditchmark']);

cmd('ultimateditch', 'Raid ultimate-compound-auction-compound-auction ditch precedents + lock-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'ultimateditch', icon: '🏷️🌕🔒💥🔨🪨', title: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH PRECEDENTS / LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH COMPOUNDING',
  skimList: 'ultimateCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'LOCK-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', compoundCounter: 'lockCompoundAuctionCompoundAuctionDitchMarks',
  royaltyCounter: 'ultimateCompoundAuctionCompoundAuctionDitchRoyalties', precedentList: 'ultimateCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ULTIMATE-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', precedentCounter: 'ultimateCompoundAuctionCompoundAuctionDitchPrecedents',
  precedentRoyalty: ULTIMATE_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, source: '.ultimatecharter auction close' }),
  ['ultimatecompoundauctioncompoundauctionditchlaw', 'lockcompoundauctioncompoundauctionditchmark']);

cmd('endowmentditch', 'Regent endowment-compound-auction-compound-auction ditch precedents + forfeit-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'endowmentditch', icon: '🏛️👑⚖️🔨🪨💎', title: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH PRECEDENTS / FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH COMPOUNDING',
  skimList: 'endowmentCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'FORFEIT-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', compoundCounter: 'forfeitCompoundAuctionCompoundAuctionDitchMarks',
  royaltyCounter: 'endowmentCompoundAuctionCompoundAuctionDitchRoyalties', precedentList: 'endowmentCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'ENDOWMENT-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', precedentCounter: 'endowmentCompoundAuctionCompoundAuctionDitchPrecedents',
  precedentRoyalty: ENDOWMENT_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, source: '.endowmentcharter auction close' }),
  ['endowmentcompoundauctioncompoundauctionditchlaw', 'forfeitcompoundauctioncompoundauctionditchmark']);

cmd('releaseditch', 'Stable league release-compound-auction-compound-auction ditch precedents + reprieve-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'releaseditch', icon: '🐎⬆️🕊️🔨💎🪨', title: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH PRECEDENTS / REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH COMPOUNDING',
  skimList: 'releaseCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REPRIEVE-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', compoundCounter: 'reprieveCompoundAuctionCompoundAuctionDitchMarks',
  royaltyCounter: 'releaseCompoundAuctionCompoundAuctionDitchRoyalties', precedentList: 'releaseCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'RELEASE-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', precedentCounter: 'releaseCompoundAuctionCompoundAuctionDitchPrecedents',
  precedentRoyalty: RELEASE_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, source: '.releasecharter auction close' }),
  ['releasecompoundauctioncompoundauctionditchlaw', 'reprievecompoundauctioncompoundauctionditchmark']);

cmd('graduationditch', 'Lineage graduation-compound-auction-compound-auction ditch precedents + royalty-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'graduationditch', icon: '💉🎓🪨🔨💎📈', title: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH PRECEDENTS / ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH COMPOUNDING',
  skimList: 'graduationCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'ROYALTY-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', compoundCounter: 'royaltyCompoundAuctionCompoundAuctionDitchMarks',
  royaltyCounter: 'graduationCompoundAuctionCompoundAuctionDitchRoyalties', precedentList: 'graduationCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'GRADUATION-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', precedentCounter: 'graduationCompoundAuctionCompoundAuctionDitchPrecedents',
  precedentRoyalty: GRADUATION_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, source: '.graduationcharter auction close' }),
  ['graduationcompoundauctioncompoundauctionditchlaw', 'royaltycompoundauctioncompoundauctionditchmark']);

cmd('dividendditch', 'Pet syndicate dividend-compound-auction-compound-auction ditch precedents + reunion-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'dividendditch', icon: '🐾🤝🪑🔨💎🪨', title: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH PRECEDENTS / REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH COMPOUNDING',
  skimList: 'dividendCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'REUNION-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', compoundCounter: 'reunionCompoundAuctionCompoundAuctionDitchMarks',
  royaltyCounter: 'dividendCompoundAuctionCompoundAuctionDitchRoyalties', precedentList: 'dividendCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'DIVIDEND-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', precedentCounter: 'dividendCompoundAuctionCompoundAuctionDitchPrecedents',
  precedentRoyalty: DIVIDEND_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, source: '.dividendcharter auction close' }),
  ['dividendcompoundauctioncompoundauctionditchlaw', 'reunioncompoundauctioncompoundauctionditchmark']);

cmd('yieldditch', 'Hunter guild hall yield-compound-auction-compound-auction ditch precedents + resonance-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'yieldditch', icon: '🎯🏛️👑🎼🔔🪨🔨', title: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH PRECEDENTS / RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH COMPOUNDING',
  skimList: 'yieldCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'RESONANCE-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', compoundCounter: 'resonanceCompoundAuctionCompoundAuctionDitchMarks',
  royaltyCounter: 'yieldCompoundAuctionCompoundAuctionDitchRoyalties', precedentList: 'yieldCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'YIELD-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', precedentCounter: 'yieldCompoundAuctionCompoundAuctionDitchPrecedents',
  precedentRoyalty: YIELD_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, source: '.yieldcharter auction close' }),
  ['yieldcompoundauctioncompoundauctionditchlaw', 'resonancecompoundauctioncompoundauctionditchmark']);

cmd('panelditch', 'Heir-war panel-compound-auction-compound-auction ditch precedents + sunset-compound-auction-compound-auction compounding', ctx => compoundPrecedentCmd(ctx, world(ctx), {
  cmdName: 'panelditch', icon: '🕊️🔏🪨💎🔨🌇', title: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH PRECEDENTS / SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH COMPOUNDING',
  skimList: 'panelCompoundAuctionCompoundAuctionRoyaltyPools', skimLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION',
  compoundLabel: 'SUNSET-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', compoundCounter: 'sunsetCompoundAuctionCompoundAuctionDitchMarks',
  royaltyCounter: 'panelCompoundAuctionCompoundAuctionDitchRoyalties', precedentList: 'panelCompoundAuctionCompoundAuctionPrecedents',
  precedentLabel: 'PANEL-COMPOUND-AUCTION-COMPOUND-AUCTION-DITCH', precedentCounter: 'panelCompoundAuctionCompoundAuctionDitchPrecedents',
  precedentRoyalty: PANEL_COMPOUND_AUCTION_COMPOUND_AUCTION_DITCH_PRECEDENT_ROYALTY, source: '.panelcharter auction close' }),
  ['panelcompoundauctioncompoundauctionditchlaw', 'sunsetcompoundauctioncompoundauctionditchmark']);
}
