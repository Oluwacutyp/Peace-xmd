// Peace-xmd novel systems — mechanics mined from Cultivation Online,
// My Vampire/Werewolf/Dragon System and Blood Warlock, composed into the
// existing Jianghu (not bolted on): sect exams/contribution courts/mission
// hall, enlightenment gate, core falloff, consignment auction, refining
// gamble, fame/bond/titles, simultaneous ladders, hunger+moon upkeep,
// merit skill vault, soul-essence anti-farm, elder non-intervention law,
// manual economy, unique-donor blood, qi stages, pack rules/bond marks,
// chess grades, companion contracts, recipe crafting, knight cap.
// Original text/world; genre mechanics. VIP dormant, gear combat-only.
import { ensureJ, gainQi, qiNeed, jPower, bodyPower, attributes, REALMS, SECTS, REGIONS, SYSTEMS, statCapFor, expYield } from './jianghu.js';

const R = (text, buttons = []) => ({ text, buttons });
const fmt = n => '₦' + Math.round(n).toLocaleString('en-NG');
const DAY = 86400e3;

export function ensureNovel(u) {
  const j = ensureJ(u);
  j.novel ??= {};
  const n = j.novel;
  n.exam ??= null; n.discipleRank ??= null; n.sectJoinedAt ??= 0; n.stipendAt ??= 0;
  n.enlightenment ??= 0; n.fame ??= 0; n.bond ??= {}; n.titles ??= []; n.activeTitle ??= null;
  n.hunger ??= 100; n.hungerAt ??= Date.now(); n.meat ??= 0;
  n.merit ??= 0; n.vault ??= {}; n.deeds ??= 0;
  n.soul ??= { prey: {}, essence: 0, orbs: 0, scrolls: [], techniques: [] };
  n.donors ??= {}; n.qiStage ??= 0; n.fakeRating ??= null;
  n.packRules ??= []; n.bondMarks ??= []; n.chess ??= 'Pawn'; n.pawnPts ??= 0;
  n.companions ??= []; n.knights ??= []; n.weakness ??= 100; n.crippled ??= false;
  n.libraryDonated ??= 0; n.elderWarnings ??= 0; n.moonClaimed ??= '';
  // wave 2: settlement/higher faction/world/branch/major quest/guild/dual/
  // beast crystal+pet/beast-human/curse/trait/ascension/pills/starchase/tree
  n.citizen ??= { pts: 0, tier: 0, claimedAt: 0 };
  n.higher ??= { faction: null, merit: 0, rank: 0 };
  n.branches ??= {}; n.majorQuest ??= null; n.majorClaimedRealm ??= -1;
  n.guildTag ??= null; n.guildAssessedAt ??= 0;
  n.dual ??= { path: null, qiPool: 0, manaPool: 0, backlash: 0 };
  n.beastCrystals ??= 0; n.pet ??= null;
  n.beastHuman ??= { line: null, level: 0, instability: 0, hunts: 0 };
  n.curse ??= { retainer: null, loyalty: 0, freed: false, stayed: null };
  n.traits ??= []; n.traitSteals ??= {};
  n.pillBonus ??= 0; n.gradedPills ??= [];
  n.ascended ??= false; n.starPts ??= 0; n.treeHarvestAt ??= 0;
  // wave 3: higher world/guild board/buildings/beast tide/pill poison/
  // pet breeding/faction tree wars/reincarnation. Citizen pts are the
  // spendable balance; lifetime pts hold the tier so building never demotes.
  n.citizen.lifetime ??= n.citizen.pts;
  n.higherRegion ??= null; n.higherVisits ??= {};
  n.guildMerit ??= 0; n.guildQuestsDone ??= 0;
  n.impurity ??= 0; n.detoxes ??= 0;
  n.offspring ??= []; n.breedAt ??= 0;
  n.heir ??= null; n.generation ??= 1; n.legacyPts ??= 0;
  n.deathsAccounted ??= 0; n.reincarnations ??= 0;
  // wave 4: immortal sects/market, guild raids+demotion, mayor/decay,
  // tide boss/scars, antidotes/cleansing physique, gen3 fusion/market,
  // faction pacts/tree-heart theft, past-life quests/heir talent.
  n.immortalSect ??= { id: null, merit: 0, rank: 0, joinedAt: 0, stipendAt: 0 };
  n.guildDemotions ??= 0; n.guildRaidsDone ??= 0;
  n.antidotes ??= []; n.cleansing ??= { uses: 0, trait: null };
  n.stolenHearts ??= 0; n.heartStealAt ??= 0;
  n.pastLife ??= { gen: 1, stage: 0, fragments: 0 };
  n.heirTalent ??= null; n.inheritedTalent ??= null;
  // wave 5: native-sect wars/sealed bids, raid enrage/roles, mayor
  // decrees/recall, scar mutations, antidote resistance/poison weapons,
  // gen4 mythic/stud market, pact betrayal/heart ransom, rival heirs/
  // memory theft.
  n.antidoteResistance ??= {}; n.poisonVials ??= 0;
  n.poisonCrafted ??= 0; n.poisonStrikes ??= 0;
  n.scarMutations ??= {}; n.mutationHunts ??= 0;
  n.stolenHeart ??= null; n.heartRansoms ??= 0; n.pactBetrayals ??= 0;
  n.rivalHeir ??= null; n.memoryThefts ??= 0; n.memoriesStolen ??= 0;
  n.memoryTheftAt ??= 0; n.studAt ??= 0;
  // wave 6: heir duels/escrow disputes, raid hard-mode/synergies, decree
  // treasury/term limits/impeachment, mutation breeding into pets,
  // antidote duels/immunity quests, gen5 primordial/pedigree studs,
  // vendetta bounties/heart insurance, rival-heir factions/memory markets.
  n.heirDuels ??= 0; n.heirDuelWins ??= 0; n.escrowDisputes ??= 0;
  n.raidHardClears ??= 0; n.mutatedPets ??= 0; n.mutBreedAt ??= 0;
  n.antidoteDuels ??= 0; n.antidoteDuelWins ??= 0;
  n.immunity ??= { level: 0, stage: 0 };
  n.primordials ??= 0; n.bountiesPosted ??= 0; n.bountiesClaimed ??= 0;
  n.heartInsurance ??= null;
  n.heirFaction ??= null; n.heirFactionPts ??= 0; n.memorySales ??= 0;
  // wave 7: heir tournaments/coronation/arbitration panels, raid affix
  // drafting/curses/synergy ultimates, treasury budgets/audits/mayor
  // succession crises, mutation lineages into mounts/servants, poison-
  // crafting duels/antidote patents, gen6 origin beasts/pedigree
  // auctions, bounty hunter guilds/insurance fraud investigations,
  // heir-faction wars/memory forgeries.
  n.tourneyWins ??= 0; n.crownedHeir ??= false; n.arbitrations ??= 0;
  n.raidUltimates ??= 0; n.budgetAudits ??= 0; n.successionCrises ??= 0;
  n.mutMounts ??= 0; n.mutServants ??= 0;
  n.poisonDuels ??= 0; n.poisonDuelWins ??= 0; n.patents ??= [];
  n.originBeasts ??= 0; n.hunterGuild ??= false; n.hunterPts ??= 0;
  n.insurancePayouts ??= 0; n.fraudInvestigations ??= 0;
  n.heirWars ??= 0; n.memoryForgeries ??= 0;
  // wave 8: coronation regalia/sect-heir decrees/arbitration appeals,
  // draft ban-phase ultimates/curse-breaking rites, budget tax
  // brackets/crisis regencies, mount racing/servant households, patent
  // infringement suits/poison vaccines, gen7 source beasts/origin stud
  // syndicates, hunter guild ranks/bounty insurance bonds, heir-war
  // treaties/memory authentication guilds.
  n.regalia ??= []; n.sectDecreesIssued ??= 0; n.appeals ??= 0;
  n.curseRites ??= 0; n.regencies ??= 0;
  n.mountRaces ??= 0; n.mountRaceWins ??= 0;
  n.household ??= null; n.householdTrains ??= 0;
  n.patentSuits ??= 0; n.patentSuitWins ??= 0; n.licensedPatents ??= [];
  n.vaccine ??= { level: 0, at: 0 };
  n.sourceBeasts ??= 0; n.syndicateShares ??= 0;
  n.hunterRankTier ??= 0; n.bountyBonds ??= 0;
  n.treaties ??= 0; n.authGuild ??= false; n.authentications ??= 0;
  // wave 9: regalia set bonuses/sect-heir succession trials/appeal
  // precedent law, ban-phase curse drafting/curse-transfer rites, tax
  // bracket appeals/regency elections, mount stable breeding/household
  // ranks, patent licensing markets/vaccine boosters, gen8 dao beasts/
  // syndicate share trading, hunter guild halls/bond underwriting,
  // treaty enforcement/memory authentication appeals.
  n.successionTrials ??= 0; n.successionTrialWins ??= 0; n.successionTrial ??= null;
  n.curseDrafts ??= 0; n.curseTransfers ??= 0;
  n.taxAppeals ??= 0; n.taxReliefUntil ??= 0; n.lastTax ??= null;
  n.regencyElections ??= 0; n.stableFoals ??= 0; n.stableBreedAt ??= 0;
  n.licenseMarketSales ??= 0; n.vaccine.boosters ??= 0;
  n.daoBeasts ??= 0; n.shareTrades ??= 0;
  n.hallContributions ??= 0; n.bondsUnderwritten ??= 0; n.underwritingFees ??= 0;
  n.treatyEnforcements ??= 0; n.authAppeals ??= 0;
  // wave 10: regalia inheritance/abdication/precedent citations, curse
  // pick-phase/fusion, regent tax audits/term limits, stable racing
  // leagues/household marriages, patent expiry/booster variants, gen9
  // void beasts/syndicate dividends, hall upgrades/underwriting pools,
  // treaty ratification/authentication guild ranks.
  n.regaliaHeir ??= null; n.abdications ??= 0; n.inheritances ??= 0;
  n.precedentCitations ??= 0; n.cursePicks ??= 0; n.curseFusions ??= 0;
  n.regentAudits ??= 0; n.leagueRaces ??= 0; n.leagueWins ??= 0; n.leaguePts ??= 0;
  n.householdMarriages ??= 0; n.householdProposal ??= null;
  n.patentRenewals ??= 0; n.vaccine.variants ??= {};
  n.voidBeasts ??= 0; n.dividendsClaimed ??= 0;
  n.hallUpgradesBought ??= 0; n.poolContributions ??= 0;
  n.treatyRatifications ??= 0; n.authRankTier ??= 0;
  // wave 11: regalia relic auctions/abdication regencies, precedent
  // overruling/citation chains, curse pick vetoes/fusion ultimates,
  // regent recall elections/audit appeals, league divisions/marriage
  // dowries, patent compulsory licensing/variant cross-resistance,
  // gen10 origin-void fusion/dividend reinvestment, hall upgrade
  // tiers/pool reinsurance, treaty sunset clauses/auth rank trials.
  n.relicAuctions ??= 0; n.relicsWon ??= 0; n.abdicationRegencies ??= 0;
  n.precedentsOverruled ??= 0; n.curseVetoes ??= 0; n.fusionUltimates ??= 0;
  n.regentRecalls ??= 0; n.regentAuditAppeals ??= 0;
  n.dowriesPaid ??= 0; n.compulsoryLicenses ??= 0;
  n.originVoidBeasts ??= 0; n.dividendsReinvested ??= 0;
  n.hallTiersBought ??= 0; n.poolReinsurance ??= 0;
  n.treatySunsets ??= 0; n.authTrialWins ??= 0; n.authTrialCredit ??= -1;
  // wave 12: relic provenance/set escrows + regency succession votes,
  // precedent dissent opinions/chain-of-appeals, curse veto overrides/
  // ultimate combos, regent removal appeals/public audit ledgers,
  // league promotion playoffs/dowry escrows, compulsory-royalty
  // audits/cross-strain booster courses, gen10 stud syndicates/
  // dividend buybacks, hall tier-3 capstones/pool solvency reports,
  // treaty renewal votes/auth trial panels.
  n.relicProvenance ??= {}; n.provenanceVerified ??= [];
  n.setEscrows ??= 0; n.successionVotes ??= 0;
  n.dissentOpinions ??= 0; n.chainAppeals ??= 0;
  n.curseOverrides ??= 0; n.ultimateCombos ??= 0;
  n.regentRemovalAppeals ??= 0; n.ledgersPublished ??= 0;
  n.playoffRaces ??= 0; n.playoffWins ??= 0; n.dowryEscrows ??= 0;
  n.royaltyAudits ??= 0; n.crossStrainCourses ??= 0;
  n.gen10Syndicates ??= 0; n.dividendBuybacks ??= 0;
  n.hallCapstones ??= 0; n.solvencyReports ??= 0;
  n.treatyRenewals ??= 0; n.authPanelWins ??= 0;
  // wave 13: provenance forgery trials/set-escrow reserve auctions,
  // dissent overruling/chain-appeal precedent citations, override
  // counter-vetoes/triple combos, removal-appeal bonds/ledger
  // whistleblower bounties, playoff relegation/dowry escrow interest,
  // royalty-audit suits/cross-strain master courses, gen10 syndicate
  // mergers/buyback auctions, hall capstone synergies/solvency
  // dividends, treaty renewal ratification/auth panel appeals.
  n.forgeryTrials ??= 0; n.forgeryTrialsWon ??= 0; n.reserveAuctions ??= 0;
  n.dissentsOverruled ??= 0; n.chainCitations ??= 0;
  n.counterVetoes ??= 0; n.tripleCombos ??= 0;
  n.removalBonds ??= 0; n.whistleBounties ??= 0;
  n.relegationRaces ??= 0; n.relegations ??= 0;
  n.royaltySuits ??= 0; n.masterCourses ??= 0; n.vaccine.masters ??= {};
  n.syndicateMergers ??= 0; n.buybackAuctions ??= 0;
  n.capstoneSynergies ??= 0; n.solvencyDividends ??= 0;
  n.renewalRatifications ??= 0; n.authPanelAppeals ??= 0;
  // wave 14: forgery-trial appeals/reserve buyouts, dissent-overrule
  // appeals/chain-citation royalties, counter-veto overrides/
  // quadruple combos, removal-bond forfeits/whistleblower
  // protection, relegation reprieves/dowry compounding, royalty-suit
  // appeals/master teaching, syndicate split-offs/seat lending,
  // capstone synergy tiers/dividend reinvestment, renewal-
  // ratification sunsets/panel-appeal precedents.
  n.forgeryAppeals ??= 0; n.reserveBuyouts ??= 0;
  n.dissentAppeals ??= 0; n.chainRoyalties ??= 0;
  n.counterOverrides ??= 0; n.quadrupleCombos ??= 0;
  n.bondForfeits ??= 0; n.whistleProtections ??= 0;
  n.reprieves ??= 0; n.reprievePending ??= 0; n.dowryCompounds ??= 0;
  n.royaltySuitAppeals ??= 0; n.masterTeachings ??= 0;
  n.syndicateSplits ??= 0; n.seatLoans ??= 0;
  n.synergyTiers ??= 0; n.solvencyReinvested ??= 0;
  n.renewalSunsets ??= 0; n.panelPrecedents ??= 0;
  n.authPrecedentCited ??= false;
  // wave 15: forgery-appeal precedents/buyout counter-bids,
  // dissent-appeal precedents/royalty-pool compounding,
  // counter-override locks/ultimate combo chains, bond-forfeit
  // appeals/whistleblower stipends, reprieve bonds/dowry compound
  // tiers, royalty-appeal precedents/master teaching lineages,
  // split-off reunions/seat-lending fees, synergy resonance/
  // reinvestment yields, renewal-sunset appeals/panel-precedent
  // royalties.
  n.forgeryPrecedents ??= 0; n.forgeryPrecedentCited ??= false;
  n.buyoutCounterBids ??= 0;
  n.dissentPrecedents ??= 0; n.dissentPrecedentCited ??= false;
  n.royaltyCompounds ??= 0;
  n.overrideLocks ??= 0; n.comboChains ??= 0;
  n.forfeitAppeals ??= 0; n.whistleStipends ??= 0;
  n.reprieveBonds ??= 0; n.reprieveBond ??= 0; n.dowryCompoundTiers ??= 0;
  n.royaltyPrecedents ??= 0; n.royaltyPrecedentCited ??= false;
  n.teachingLineages ??= 0;
  n.syndicateReunions ??= 0; n.seatLendingFees ??= 0;
  n.synergyResonances ??= 0; n.reinvestmentYields ??= 0;
  n.sunsetAppeals ??= 0; n.panelRoyalties ??= 0;
  // wave 16: forgery-precedent royalties/counter-bid auctions,
  // dissent-precedent royalties/compound-pool claims, override-lock
  // breaks/combo-chain cashouts, forfeit-appeal precedents/stipend
  // tiers, reprieve-bond pools/dowry tier-3, royalty-precedent
  // royalties/lineage schools, reunion dividends/lending-fee
  // auctions, resonance tiers/yield compounding, sunset-appeal
  // precedents/panel-royalty compounding.
  n.forgeryRoyalties ??= 0; n.counterBidAuctions ??= 0;
  n.dissentRoyalties ??= 0; n.compoundPoolClaims ??= 0;
  n.overrideLockBreaks ??= 0; n.comboChainCashouts ??= 0;
  n.forfeitPrecedents ??= 0; n.forfeitPrecedentCited ??= false;
  n.stipendTiers ??= 0;
  n.reprieveBondPools ??= 0; n.dowryTier3s ??= 0;
  n.royaltyRoyalties ??= 0; n.lineageSchools ??= 0;
  n.reunionDividends ??= 0; n.lendingFeeAuctions ??= 0;
  n.resonanceTiers ??= 0; n.yieldCompounds ??= 0;
  n.sunsetPrecedents ??= 0; n.panelRoyaltyCompounds ??= 0;
  // hunger upkeep: decays with real time, meat is the fast restore
  const decay = Math.floor((Date.now() - n.hungerAt) / (6 * 3600e3)) * 8;
  if (decay > 0) { n.hunger = Math.max(0, n.hunger - decay); n.hungerAt = Date.now(); }
  return n;
}
const world = ctx => {
  const w = (ctx.peace.db.novelWorld ??= { missions: [], lots: [], library: {}, seq: 1 });
  w.worldQi ??= 0; w.gateOpen ??= false; w.firstAscendant ??= null;
  w.trees ??= {}; w.starchase ??= null; w.chronicle2 ??= [];
  w.buildings ??= {}; w.beastTide ??= null; w.tidesRepelled ??= 0;
  w.factionWars ??= {}; w.treeControl ??= {}; w.treeWarAt ??= {};
  w.immortalLots ??= []; w.guildRaid ??= null; w.raidsCleared ??= 0;
  w.mayors ??= {}; w.buildingHealth ??= {};
  w.tideBoss ??= null; w.bossesSlain ??= 0; w.tideScars ??= {};
  w.petLots ??= []; w.pacts ??= {}; w.pactProposals ??= {};
  w.nativeWars ??= {}; w.nativeControl ??= {}; w.nativeWarAt ??= {};
  w.sealedLots ??= []; w.decrees ??= {}; w.recalls ??= {};
  w.studLots ??= []; w.heartRansoms ??= {}; w.vendettas ??= {};
  w.sealedClosed ??= {}; w.escrowCases ??= {}; w.heirDuels ??= {};
  w.treasuries ??= {}; w.impeachments ??= {};
  w.primordialStuds ??= []; w.bounties ??= []; w.memoryLots ??= [];
  w.heirFactions ??= { true: { pts: 0, wins: 0 }, rival: { pts: 0, wins: 0 } };
  w.tourneys ??= {}; w.budgets ??= {}; w.successionCrises ??= {};
  w.patents ??= {}; w.poisonDuels ??= {}; w.pedigreeAuctions ??= [];
  w.hunterGuild ??= { pts: 0, contractsDone: 0 }; w.heirWar ??= null;
  w.sectDecrees ??= {}; w.arbitrationRulings ??= {}; w.appeals ??= {};
  w.taxSchedules ??= {}; w.mountRaces ??= {}; w.patentSuits ??= {};
  w.studSyndicates ??= []; w.heirTreaty ??= null; w.treatyProposals ??= {};
  w.precedents ??= []; w.taxAppeals ??= {}; w.regencyElections ??= {};
  w.licenseListings ??= []; w.shareListings ??= [];
  w.hunterHall ??= { level: 0, fund: 0, contributions: 0 };
  w.treatyBreaches ??= []; w.authAppeals ??= {};
  w.stableLeague ??= { entries: {}, pool: 0, season: 1 };
  w.underwritingPool ??= { balance: 0, contributors: {} };
  w.relicAuctions ??= []; w.sectRegencies ??= {};
  w.precedentOverrules ??= {};
  w.relicSetAuctions ??= []; w.chainAppeals ??= {}; w.appealOutcomes ??= {};
  w.leaguePlayoff ??= { entries: {}, pool: 0, season: 1 };
  w.dowryEscrows ??= {}; w.authTrialPanels ??= {};
  w.relegationPlayoff ??= { entries: {}, pool: 0, season: 1 };
  w.buybackAuctions ??= []; w.authPanelRejections ??= {};
  w.authPanelAppeals ??= {};
  w.forgeryVerdicts ??= {}; w.forgeryAppeals ??= {};
  w.reprievePlayoff ??= { entries: {}, pool: 0, season: 1 };
  w.authPanelPrecedents ??= [];
  w.forgeryAppealPrecedents ??= []; w.dissentAppealPrecedents ??= [];
  w.royaltyAppealPrecedents ??= [];
  w.forfeitAppealPrecedents ??= []; w.sunsetAppealPrecedents ??= [];
  w.reprieveBondPools ??= {}; w.lineageSchools ??= {};
  return w;
};
const spendEnergy = (j, n) => { if (j.energy < n) return false; j.energy -= n; return true; };
// ── Wave 4 shared helpers (used by composed wave 1–3 paths too) ──────────
// Building condition: beast tides scar what citizens built. Condition
// 100 = sound; below 50 the building works at half its level (rounded
// down, min 0) until repaired (.mayor repair / .settlementbuild repair).
export const buildingCondition = (w, region, id) =>
  w.buildingHealth?.[region]?.[id] ?? 100;
export const effectiveBuilding = (w, region, id) => {
  const level = w.buildings?.[region]?.[id] || 0;
  if (!level) return 0;
  return buildingCondition(w, region, id) < 50 ? Math.floor(level / 2) : level;
};
export const repairCost = condition => Math.max(5, Math.ceil((100 - condition) / 2)); // citizen pts
const decayBuildings = (w, region, amount) => {
  const town = w.buildings[region] || {}, health = (w.buildingHealth[region] ??= {});
  const hit = [];
  for (const id of Object.keys(town)) {
    if (id.endsWith('By') || !town[id]) continue;
    health[id] = Math.max(0, (health[id] ?? 100) - amount);
    hit.push(`${id} condition ${health[id]}`);
  }
  return hit;
};
// Tide scars: a region the tide broke over remembers. Scars halve
// settlement service, but drawn beasts fatten the next tide pool.
export const tideScarLevel = (w, region) => w.tideScars?.[region]?.level || 0;
const scarRegion = (w, region) => {
  const scar = (w.tideScars[region] ??= { level: 0, at: 0, cleansed: 0 });
  scar.level = Math.min(5, scar.level + 1); scar.at = Date.now();
  return scar.level;
};
// Faction pacts: alliances let allies fight in each other's tree wars;
// tribute truces bar declarations between the pair while they hold.
export const pactKey = (a, b) => [a, b].sort().join('+');
export const pactActive = (w, a, b, type) => {
  if (!a || !b || a === b) return null;
  const pact = w.pacts?.[pactKey(a, b)];
  if (!pact || pact.until <= Date.now()) return null;
  return !type || pact.type === type ? pact : null;
};
// Cleansing physique: repeated detox/antidote work rewrites the body;
// impurity gain falls as the trait deepens (pillforge use composes it).
export const CLEANSING_TRAITS = [
  [3, 'Clear Meridian Physique', 0.25], [6, 'Jade Marrow Physique', 0.5],
  [10, 'Dao-Cleansed Physique', 0.75],
];
export const cleansingTraitFor = uses =>
  CLEANSING_TRAITS.reduce((acc, t) => (uses >= t[0] ? t : acc), null);
export const impurityGainFor = (n, pill) => {
  const trait = cleansingTraitFor(n.cleansing?.uses || 0);
  return Math.round(impurityGain(pill) * (1 - (trait ? trait[2] : 0)));
};
const noteCleansing = n => {
  n.cleansing.uses++;
  const trait = cleansingTraitFor(n.cleansing.uses);
  if (trait && n.cleansing.trait !== trait[1]) {
    n.cleansing.trait = trait[1];
    if (!n.traits.includes(trait[1])) n.traits.push(trait[1]); // physique trait, traitsteal list
    return `\n🧬 *PHYSIQUE TRAIT AWAKENED — ${trait[1]}!* Pill impurity gain now -${trait[2] * 100}% forever. The body learned to refuse poison.`;
  }
  return '';
};

// ── Wave 5 shared helpers (composed into wave 1–4 paths too) ───────────
// Mayor decrees: one live decree per region, three days, mayor-issued.
// festival feeds service, marketday/tax feed stipends (tax starves
// service and fattens the mayor's salary — recall fuel), wallwatch
// stands on the wall in tides and boss waves.
export const DECREES = {
  festival: ['🎏', 'Festival Decree', 'Settlement service +50% citizen pts'],
  marketday: ['🏮', 'Market-Day Decree', 'Citizen stipends +15%'],
  tax: ['🧾', 'Tax Decree', 'Stipends +5%, mayor salary +50%, service -25% (unpopular)'],
  wallwatch: ['🧱', 'Wall-Watch Decree', 'Tide/boss defense +80 damage per defender'],
};
export const decreeActive = (w, region) => {
  const d = w.decrees?.[region];
  return d && d.until > Date.now() ? d : null;
};
export const RECALL_THRESHOLD = 2; // resident signatures that recall a mayor
// Antidote resistance: the body learns a recipe and answers it less each
// time (floor 40%). Rotating recipes keeps potency; the same learning
// blunts poison weapons used on you.
export const antidoteResistanceFactor = uses =>
  Math.max(0.4, 1 - (uses || 0) * 0.15);
export const poisonResistanceFor = (n, strain) => {
  const uses = Object.values(n.antidoteResistance || {}).reduce((a, b) => a + b, 0);
  const trait = cleansingTraitFor(n.cleansing?.uses || 0);
  // Wave 6 immunity quests deepen the same resistance (.antiduel);
  // wave 8 poison vaccines deepen it further (.patentsuit vaccine).
  // Wave 10 booster variants (.patentterm booster) deepen it against
  // one named poison strain (.poisoncraft coat/strike composes it).
  return Math.min(0.85, uses * 0.05 + (trait ? trait[2] * 0.5 : 0)
    + Math.min(0.24, (n.immunity?.level || 0) * 0.08)
    + vaccineResistance(n) // wave 9 boosters deepen it (.patentmarket)
    + variantResistance(n, strain));
};
export const poisonPotencyFor = (j, n) =>
  30 + j.realm * 8 + (n.cleansing?.uses || 0) * 2;
// Raid roles + enrage: the drowned general enrages at 30% HP — damage
// resisted, strikers mauled — unless roles answer it (vanguard damage
// and absorbs, support shields/heals, tactician marks break resistance).
export const RAID_ROLES = {
  vanguard: ['🛡️', 'Vanguard', '+25% strike damage; absorbs enrage mauling for the party'],
  support: ['🪷', 'Support', 'Strike becomes shield + party heal; shield eats enrage mauling'],
  tactician: ['♟️', 'Tactician', 'Marks the boss: each mark cancels enrage resistance for a strike'],
};
export const raidEnrageHp = maxHp => Math.ceil(maxHp * 0.3);
// Scar mutations: beasts born on tide-scarred land mutate; so can you.
// Mutation level is capped by the scar that made it and pays damage in
// that region's tides/boss waves.
export const SCAR_MUTATIONS = [
  [1, 'Thornskin Physique', 'vit'], [2, 'Tideblood Physique', 'agi'],
  [3, 'Voidgill Physique', 'per'], [4, 'Scarheart Physique', 'wil'],
  [5, 'Tideborn Physique', 'str'],
];
export const scarMutationFor = level =>
  SCAR_MUTATIONS.reduce((acc, m) => (level >= m[0] ? m : acc), null);
export const mutationBonus = (n, region) => (n.scarMutations?.[region] || 0) * 0.1;
// Gen4 mythic: two gen3 apexes fuse (both consumed, stronger) or breed
// through the stud market (both survive, child weaker than fusion).
export const GEN4_FORMS = [
  'Heaven-Devouring Qilin God', 'Nine-Heavens Star Dragon',
  'World-Root Leviathan Emperor', 'Fate-Eating Void Phoenix',
  'Eternal Mountain World-Tortoise', 'Dao-Heart Celestial Kirin',
];
export const gen4Form = (a, b) => {
  const key = [a, b].sort().join('+');
  let h = 0; for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return GEN4_FORMS[h % GEN4_FORMS.length];
};
export const mythicFusionPower = (a, b) => Math.round((a + b) * 0.85) + 350;
export const studChildPower = (a, b) => Math.round((a + b) * 0.55) + 200;
// Vendettas: a betrayed faction wars harder against the betrayer and
// ignores the tree-war peace cooldown against them.
export const vendettaActive = (w, a, b) => {
  const v = w.vendettas?.[`${a}->${b}`];
  return v && v.until > Date.now() ? v : null;
};
// Rival heirs grow on the same fame/legacy the true heir banks; memory
// theft grades will/perception/comprehension, never gear.
export const rivalHeirPower = n =>
  300 + n.legacyPts * 10 + n.fame * 5 + n.generation * 100
  + (n.rivalHeir?.wins || 0) * 100;
export const memoryGuard = (j, n) =>
  j.stats.wil + j.stats.per + Math.floor(n.enlightenment / 5)
  + n.pastLife.fragments * 5;

// ── Wave 6 shared helpers (composed into wave 1–5 paths too) ───────────
// Native-sect heir duels grade body + native rank/merit, never gear;
// sealed-lot escrow disputes bond 10% and are ruled by the same power.
export const heirDuelPower = (u, n) =>
  bodyPower(u) + n.immortalSect.rank * 80 + Math.floor(n.immortalSect.merit / 2)
  + regaliaPower(n); // wave 8 coronation regalia (.sectregalia)
export const escrowBond = amount => Math.max(25, Math.ceil(amount * 0.1));
// Raid hard-mode affixes: each affix fattens pool/HP and bites a
// different role; synergies are what a composed party answers with.
export const RAID_AFFIXES = {
  armored: ['🪨', 'Armored', 'Damage -15% unless a tactician mark is spent'],
  thorns: ['🌵', 'Thorns', 'Strikers take injury unless party shield/support answers'],
  vampiric: ['🩸', 'Vampiric', 'Boss heals 10% of damage taken; support strikes deny it'],
  frenzied: ['🔥', 'Frenzied', 'Enrages at 50% HP instead of 30%'],
};
export const raidEnrageThreshold = raid =>
  Math.ceil(raid.maxHp * (raid.hard?.affixes?.includes('frenzied') ? 0.5 : 0.3));
export const raidSynergies = roles => {
  const set = new Set(Object.values(roles || {}));
  const out = [];
  if (set.has('vanguard') && set.has('support') && set.has('tactician'))
    out.push(['trinity', 'Trinity synergy +10% damage']);
  if (set.has('vanguard') && set.has('support'))
    out.push(['bulwark', 'Bulwark synergy: support shield +25%']);
  if (set.has('vanguard') && set.has('tactician'))
    out.push(['spearhead', 'Spearhead synergy: vanguard +10%']);
  return out;
};
// Decree treasury + term limits + impeachment: tax decrees feed the
// treasury (.settlement claim composes it), no mayor serves a third
// consecutive term, and trials — not just recall — can remove one.
export const MAYOR_TERM_LIMIT = 2;
export const IMPEACH_THRESHOLD = 2;
export const TREASURY_TAX_CUT = 0.05;
// Mutation breeding: a scar mutation in your blood can be bred into a
// pet; mutated offspring breed children that inherit it.
export const mutationPetPower = level => level * 60;
// Antidote-crafting duels + immunity quests: quality is mind, not gear;
// immunity levels blunt poison weapons on you (.poisoncraft composes).
export const IMMUNITY_QUESTS = [
  ['Taste the Poison', 'Carry 20+ impurity or a poison vial — know the enemy in your own meridians'],
  ['Learn the Answer', 'One cleansing or antidote use on record — the body must have answered before'],
  ['Empty the Meridians', 'Bring impurity to 10 or below — immunity is earned clean'],
];
export const immunityBonus = n => Math.min(0.24, (n.immunity?.level || 0) * 0.08);
// Gen5 primordial: two gen4 mythics fuse; pedigree prices the bloodline
// (generation, power, distinct parents, lineage breadth) for studs.
export const GEN5_FORMS = [
  'Primordial Chaos Dragon Ancestor', 'First-Breath World Serpent',
  'Origin Phoenix of the First Dawn', 'Dao-Mother Qilin Sovereign',
  'Void-Origin Leviathan God', 'Heaven-Opening Kirin Ancestor',
];
export const gen5Form = (a, b) => {
  const key = [a, b].sort().join('+');
  let h = 0; for (const ch of key) h = (h * 37 + ch.charCodeAt(0)) >>> 0;
  return GEN5_FORMS[h % GEN5_FORMS.length];
};
export const primordialFusionPower = (a, b) => Math.round((a + b) * 0.9) + 600;
export const primordialStudPower = (a, b) => Math.round((a + b) * 0.6) + 300;
export const pedigreeValue = o => Math.round(
  o.power * (1 + o.gen * 0.15)
  + (o.parents && o.parents[0] !== o.parents[1] ? 100 : 0)
  + String(o.lineage || '').split('+').length * 25
  + (o.mutation?.level || 0) * 80);
export const pedigreeStudFloor = o => Math.ceil(pedigreeValue(o) / 5);
// Vendetta bounties + heart insurance: bounties escrow stones on a head;
// insurance premiums cover a stolen tree-heart's ransom.
export const heartInsurancePremium = cover => Math.ceil(cover * 0.1);
// Rival-heir factions + memory markets: true-heir and rival-heir camps
// bank contribution; fragments trade for stones, escrowed by the market.
export const HEIR_FACTIONS = {
  true: ['👑', 'True-Heir Court', 'The named heir carries the line; prove it'],
  rival: ['🌑', 'Rival-Heir Court', 'The contested claim is the stronger blood'],
};

// ── Wave 7 shared helpers (composed into wave 1–6 paths too) ───────────
// Heir-duel tournaments seed by heir power; the champion's coronation
// is the road to Sect Heir rank (stipend composes rank). Escrow
// arbitration panels seat three non-parties over wave-6 escrow cases.
export const tourneyPrize = (entry, entrants) =>
  Math.floor(entry * entrants * 0.9); // 10% sect tithe burned
export const ARBITRATION_PANEL = 3;
// Raid affix drafting + curses: the party drafts two affixes (pick,
// ban, pick) and the leader seals a curse; synergy strikes charge an
// ultimate (.guildraid strike composes both).
export const RAID_CURSES = {
  bloodmoon: ['🌕', 'Bloodmoon Curse', 'Strikes +10% damage; striker injured unless party shield ≥150 eats it'],
  silence: ['🤐', 'Silence Curse', 'Trinity synergy bonus silenced; other synergies still sing'],
  ironroot: ['🌳', 'Ironroot Curse', 'Support shield halved; pool +25% for enduring it'],
  voidhunger: ['🕳️', 'Void-Hunger Curse', 'Boss heals 50 per non-support strike; support denies it'],
};
export const ULTIMATE_CHARGE = 6;
export const ultimateDamage = (party, charge) => 800 + party * 200 + charge * 50;
// Treasury budgets reserve treasury cash into building envelopes;
// audits refund idle envelopes standing over broken buildings.
export const budgetIdle = (envelope, condition) =>
  envelope > 0 && condition < 100;
// Mutation lineages: depth counts mutated ancestors; a mutated beast
// can take mount or servant form, and deep lineages ascend.
export const mutationMountPower = level => level * 40;
export const lineageDepth = o => o.mutation?.depth || (o.mutation ? 1 : 0);
// Poison-crafting duels grade mind + craft record; antidote patents
// pay their holder a royalty on every other brewer's dose (.antidote).
export const PATENT_ROYALTY = 5; // stones per foreign brew
export const poisonDuelScore = (u, j, n) => {
  const a = attributes(u);
  return Math.round(poisonPotencyFor(j, n) + a.int * 0.8 + a.wil * 0.5
    + n.poisonCrafted * 2 + (n.immunity?.level || 0) * 5);
};
// Gen6 origin beasts: two gen5 primordials return to the source;
// pedigree auctions floor the reserve at a quarter of pedigree value.
export const GEN6_FORMS = [
  'Origin Dragon of the First Breath', 'Mother Serpent of All Rivers',
  'First Phoenix, Ash of Creation', 'Qilin Who Named the Mountains',
  'Leviathan Beneath the First Sea', 'Kirin of the Unwritten Dao',
];
export const gen6Form = (a, b) => {
  const key = [a, b].sort().join('+');
  let h = 0; for (const ch of key) h = (h * 41 + ch.charCodeAt(0)) >>> 0;
  return GEN6_FORMS[h % GEN6_FORMS.length];
};
export const originFusionPower = (a, b) => Math.round((a + b) * 0.92) + 900;
export const pedigreeAuctionFloor = o => Math.ceil(pedigreeValue(o) / 4);
// Bounty hunter guilds take contracts on standing bounties (better
// payout, guild standing); insurance fraud is evidence, not vibes:
// repeat payouts under a live policy prove the scheme.
export const hunterRankFor = pts =>
  pts >= 120 ? 'Legendary Hunter' : pts >= 80 ? 'Grandmaster Hunter'
    : pts >= 50 ? 'Guildmaster Hunter' : pts >= 30 ? 'Master Hunter'
      : pts >= 10 ? 'Licensed Hunter' : 'Guild Hunter';
export const fraudEvidence = n =>
  (n.insurancePayouts || 0) * 2 + (n.heartInsurance && n.insurancePayouts ? 2 : 0);
export const FRAUD_THRESHOLD = 4;
// Heir-faction wars race camp points to a target; memory forgeries
// ride the wave-6 memory market and break against a strong guard.
export const HEIR_WAR_TARGET = 200;
export const forgeryQuality = (u, n) => {
  const a = attributes(u);
  return Math.round(a.int + a.wil + n.enlightenment / 2 + n.pastLife.fragments * 3);
};

// ── Wave 8 shared helpers (composed into wave 1–7 paths too) ───────────
// Coronation regalia: a crowned Sect Heir forges the pieces of office;
// each piece is heir power in a duel/tournament (heirDuelPower composes
// regaliaPower), never gear. Sect-heir decrees govern the native sect
// for three days (stipend/tribute compose them). Arbitration appeals
// re-open a panel ruling before three fresh neutrals.
export const REGALIA = {
  crown: ['👑', 'Heir Crown', 200, 60],
  robe: ['🥋', 'Heir Robe', 150, 40],
  seal: ['🪪', 'Heir Seal', 150, 40],
  scepter: ['🪄', 'Heir Scepter', 250, 80],
};
export const REGALIA_SET_BONUSES = { 2: 20, 3: 50, 4: 120 };
export const regaliaSetBonus = n =>
  REGALIA_SET_BONUSES[(n.regalia || []).filter(id => REGALIA[id]).length] || 0;
export const regaliaPower = n =>
  (n.regalia || []).reduce((sum, id) => sum + (REGALIA[id]?.[3] || 0), 0)
  + regaliaSetBonus(n) // wave 9 set bonuses (.heirset)
  + provenancePowerBonus(n); // wave 12 verified provenance (.relicprovenance)
export const SECT_DECREES = {
  tribute: ['🧾', 'Tribute Decree', 'Native tribute merit +25% for the sect'],
  martial: ['⚔️', 'Martial Decree', 'Heir-duel merit +50% for the sect'],
  stipend: ['💎', 'Stipend Decree', 'Native stipend stones +25% for the sect'],
};
export const sectDecreeActive = (w, sectId) => {
  const d = sectId ? w.sectDecrees?.[sectId] : null;
  return d && d.until > Date.now() ? d : null;
};
export const APPEAL_PANEL = 3;
export const appealBond = bond => Math.max(50, bond * 2);
// Draft ban-phase ultimates: during the affix draft the party bans one
// synergy ultimate kind; the ultimate that remains is what charge buys
// (.raiddraft ultimate composes the ban). Curse-breaking rites: two
// distinct party members each burn crystals to break a sealed curse —
// its bite stops (.guildraid strike), the pool it fattened stays.
export const RAID_ULTIMATES = {
  trinitynova: ['🌟', 'Trinity Nova', 'trinity'],
  spearheadpierce: ['🗡️', 'Spearhead Piercing', 'spearhead'],
  bulwarkslam: ['🛡️', 'Bulwark Slam', 'bulwark'],
};
export const CURSE_RITE_MEMBERS = 2;
export const CURSE_RITE_CRYSTALS = 2;
// Budget tax brackets: a tax decree's levy is progressive by citizen
// tier unless the mayor sets a flat schedule (.mayortax); the Citizen
// bracket is the old flat 5%. Crisis regencies: a mayor-appointed
// regent governs budgets/decrees while a succession crisis stands.
export const TAX_BRACKETS = [0, 0.03, 0.05, 0.08, 0.12]; // by citizen tier
export const taxRateFor = (tier, schedule) =>
  schedule === 'flat' ? TREASURY_TAX_CUT : (TAX_BRACKETS[tier] ?? TREASURY_TAX_CUT);
export const bracketTax = (stipend, tier, schedule) =>
  Math.round(stipend * taxRateFor(tier, schedule));
export const regentGoverns = (w, region, town, from) =>
  town.regent === from && (!!w.successionCrises?.[region] || !town.mayor
    || Date.now() - town.termAt >= 7 * DAY)
  // wave 10 regency term limits (.regentaudit): an expired regency
  // governs nothing until the town seats a regent again.
  && (!town.regentSince || Date.now() - town.regentSince < REGENT_TERM_DAYS * DAY);
// Mount racing grades the mount + rider agility, never gear; servant
// households train the whole house at once (servant list composes).
export const mountRaceSpeed = (o, j) =>
  Math.round(o.power / 10 + (j.stats?.agi || 0) + (o.mutation?.level || 0) * 15
    + lineageDepth(o) * 10);
export const householdPower = j =>
  j.servants.reduce((sum, s) => sum + s.power, 0);
// Patent infringement: unlicensed brews under a standing patent are
// evidence (.antidote brew records them); damages scale with brews.
// Poison vaccines deepen the same resistance poison weapons meet
// (poisonResistanceFor composes vaccine level).
export const patentSuitDamages = brews => brews * 25 + 50;
export const vaccineResistance = n => Math.min(0.27,
  (n.vaccine?.level || 0) * 0.06 + (n.vaccine?.boosters || 0) * 0.03); // wave 9 boosters
// Gen7 source beasts: two gen6 origin beasts return to the source of
// sources. Origin stud syndicates pool a gen6/7 stud: shareholders
// split every hire fee (.petsource).
export const GEN7_FORMS = [
  'Source Dragon Before Names', 'River That Birthed Rivers',
  'Phoenix of the Unlit Dawn', 'Qilin Standing on the First Mountain',
  'Leviathan Under the World', 'Kirin Who Wrote the Dao',
];
export const gen7Form = (a, b) => {
  const key = [a, b].sort().join('+');
  let h = 0; for (const ch of key) h = (h * 43 + ch.charCodeAt(0)) >>> 0;
  return GEN7_FORMS[h % GEN7_FORMS.length];
};
export const sourceFusionPower = (a, b) => Math.round((a + b) * 0.94) + 1400;
export const sourceStudPower = (a, b) => Math.round((a + b) * 0.65) + 500;
export const syndicateShare = (price, members) =>
  Math.floor(Math.round(price * 0.9) / Math.max(1, members));
// Hunter guild ranks: standing promotes through trials; a promoted
// rank keeps more of a contracted bounty (.vendettaboard claim
// composes hunterPayoutRate). Bounty insurance bonds: a contracted
// hunter bonds stones on the hunt — success returns bond + 10%,
// failure forfeits half to the marked head.
export const HUNTER_RANKS = [
  [0, 'Guild Hunter'], [10, 'Licensed Hunter'], [30, 'Master Hunter'],
  [50, 'Guildmaster Hunter'], [80, 'Grandmaster Hunter'], [120, 'Legendary Hunter'],
];
export const hunterRankTierFor = pts =>
  HUNTER_RANKS.reduce((acc, r, i) => (pts >= r[0] ? i : acc), 0);
export const hunterPayoutRate = (tier, hallLevel = 0) =>
  Math.min(0.99, 0.95 + tier * 0.01 + hallLevel * 0.005); // wave 9 guild hall
export const bountyBondBonus = bond => Math.round(bond * 0.1);
// Heir-war treaties pause the succession war between camps (declare
// composes it); memory authentication guilds stamp fragments true —
// authenticated lots pay fuller legacy (.heirfaction memory buy).
export const TREATY_DAYS = 3;
export const AUTH_FEE = 20; // stones, seller pays the authenticator
export const authenticationScore = (j, n) =>
  memoryGuard(j, n) + n.enlightenment
  + (n.authRankTier || 0) * 5 // wave 10 auth guild ranks (.treatyratify)
  + (n.authTrialWins || 0) * 2; // wave 11 auth rank trials (.treatysunset)

// ── Wave 9 shared helpers (composed into wave 1–8 paths too) ───────────
// Regalia sets sing together (regaliaPower composes the set bonus);
// succession trials grade body/merit/regalia in ordered gates; appeal
// precedents are law — overturned rulings discount the next appeal bond
// (.sectregalia appeal composes precedentBond).
export const SUCCESSION_GATES = [
  ['Body Gate', 80], ['Merit Gate', 60], ['Regalia Gate', 60],
];
export const successionGateScore = (u, n, gate) =>
  gate === 0 ? Math.round(heirDuelPower(u, n) / 10)
    : gate === 1 ? Math.round(n.immortalSect.merit / 5 + n.immortalSect.rank * 20)
      : regaliaPower(n) + n.tourneyWins * 30 + n.fame;
export const precedentBond = (bond, precedents) =>
  Math.max(25, bond - Math.min(30,
    // wave 11 overruling (.precedentchain): overruled law discounts nobody.
    (precedents || []).filter(x => x.outcome === 'overturned' && !x.overruled).length * 10
    // wave 13 chain citations (.dissentoverrule): cited chain law
    // discounts a further 5 a precedent, capped inside the 30.
    + chainCitationDiscount(precedents)));
// Ban-phase curse drafting: the party bans one curse before the leader
// seals (.raiddraft curse composes the ban); curse-transfer rites move
// a sealed curse to a new kind by two party members (.guildraid strike
// then bites with the transferred curse).
export const CURSE_BAN_LIMIT = 1;
export const CURSE_TRANSFER_MEMBERS = 2;
export const CURSE_TRANSFER_CRYSTALS = 3;
// Tax bracket appeals refund half the levy and halve the next bracket
// (.settlement claim composes relief + records lastTax); regency
// elections seat a governing regent by citizen-weighted votes when a
// crisis/expired term leaves the town leaderless (regentGoverns).
export const TAX_APPEAL_SUPPORTERS = 2;
export const taxAppealRefund = amount => Math.floor(amount / 2);
export const regencyVoteWeight = tier => tier + 1;
// Stable breeding: two mounts birth a foal mount carrying both lines;
// household ranks deepen household training (.mountrace household
// train composes the rank gain).
export const stableFoalPower = (a, b) =>
  Math.round((a.power + b.power) / 2 * 0.7)
  + Math.max(a.mutation?.level || 0, b.mutation?.level || 0) * 30;
export const HOUSEHOLD_RANKS = [
  [0, 'Servant House'], [500, 'Steward House'],
  [1000, 'Banner House'], [2000, 'Noble House'],
];
export const householdRankFor = power =>
  HOUSEHOLD_RANKS.reduce((acc, r, i) => (power >= r[0] ? i : acc), 0);
export const householdTrainGain = rankTier => 30 + rankTier * 10;
// Patent licensing markets trade the license itself (licensed brews
// pay no royalty and leave no infringement evidence — .antidote brew
// composes it); vaccine boosters deepen vaccineResistance.
export const LICENSE_MARKET_FEE = 0.1;
export const VACCINE_BOOSTER_MAX = 3;
// Gen8 dao beasts: two gen7 source beasts walk the Dao itself.
// Syndicate shares trade between holders; hire splits (.petsource
// syndicate hire) pay whoever holds the share when the fee lands.
export const GEN8_FORMS = [
  'Dao Dragon of the First Principle', 'River That Is the Dao',
  'Phoenix Burning Without Fuel', 'Qilin Standing Outside Time',
  'Leviathan Beneath Causality', 'Kirin Who Became the Path',
];
export const gen8Form = (a, b) => {
  const key = [a, b].sort().join('+');
  let h = 0; for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return GEN8_FORMS[h % GEN8_FORMS.length];
};
export const daoFusionPower = (a, b) => Math.round((a + b) * 0.96) + 2200;
// Hunter guild halls: contributions raise the hall, and the hall
// raises contracted payout (hunterPayoutRate composes it). Bond
// underwriting: a third hunter covers the forfeit half of a bond
// (.vendettaboard claim settles it) for a fee on success.
export const hallLevelFor = fund => Math.min(5, Math.floor(fund / 1000));
export const underwritingCover = bond => Math.ceil(bond / 2);
export const underwritingFee = bond => Math.round(bond * 0.05);
// Treaty enforcement: declaring under a signed peace is a recorded
// breach (.heirwar declare composes it); the other camp enforces it
// for camp standing and a longer peace. Authentication appeals
// re-read a stamped lot before a stronger guild score.
export const TREATY_FINE_PTS = 15;
export const AUTH_APPEAL_BOND = 30;

// ── Wave 10 shared helpers (composed into wave 1–9 paths too) ──────────
// Regalia inheritance: a crowned heir designates a successor of the
// same native sect and may abdicate — regalia, crown and half the
// native merit pass whole (.heirinherit). Precedent citations: a
// panelist may cite overturned precedent law in their vote
// (.heirtourney panel vote … cite); a cited ruling is precedent-backed
// and its appeal bond carries a citation surcharge (.sectregalia).
export const abdicationMeritShare = merit => Math.floor(merit / 2);
export const citationSurcharge = citations => (citations || 0) * 10;
// Curse drafting pick-phase: the party picks curse candidates before
// the leader seals, and the seal must honour a standing pick
// (.raiddraft curse composes it, pool +10% for choosing its poison).
// Curse fusion: two party members fuse a second curse into the sealed
// one; both bites land in every strike (.guildraid strike).
export const CURSE_PICK_LIMIT = 2;
export const CURSE_FUSION_MEMBERS = 2;
export const CURSE_FUSION_CRYSTALS = 4;
// Tax audits of regents: a governing regent's budget/decree acts are
// ledgered (mayorbudget/decree compose recordRegentAction); citizens
// audit the ledger once a term — heavy hands claw back to the
// treasury. Regency term limits: a regency lasts 7 days and nobody
// serves a third consecutive term (appoint/election compose it).
export const REGENT_TERM_DAYS = 7;
export const REGENT_TERM_LIMIT = 2;
export const REGENT_AUDIT_THRESHOLD = 10000;
export const regentAuditClawback = total => Math.round(total * 0.1);
export const seatRegent = (town, id, name) => {
  town.regentTerms = town.lastRegent === id ? (town.regentTerms || 0) + 1 : 1;
  town.lastRegent = id;
  town.regent = id; town.regentName = name; town.regentSince = Date.now();
  town.regentLedger = []; town.regentAuditedFor = 0;
};
export const regentTermBarred = (town, id) =>
  town.lastRegent === id && (town.regentTerms || 0) >= REGENT_TERM_LIMIT
  && town.regent !== id;
export const recordRegentAction = (town, from, kind, amount) => {
  if (town.regent === from && town.mayor !== from) {
    town.regentLedger ??= [];
    town.regentLedger.unshift({ kind, amount, at: Date.now() });
  }
};
// Stable racing leagues escrow entries into a season pool the fastest
// mount+rider takes (mountRaceSpeed composes it). Household marriages
// ally two houses; the spouse house deepens household training
// (.mountrace household train composes the bonus).
export const LEAGUE_ENTRY = 200;
export const leagueRacePrize = pool => Math.floor(pool * 0.9);
export const marriageTrainBonus = spouseRankTier => 5 + (spouseRankTier || 0) * 5;
// Patent expiry: a patent taxes furnaces for 30 days, then the
// formula is public — no royalty, no evidence, no licenses, no suits
// (antidote/patentmarket/patentsuit compose patentActive) until the
// holder renews. Booster variants are per poison strain: each strain
// answers to one antidote recipe and deepens resistance against that
// strain only (poisonResistanceFor composes variantResistance).
export const PATENT_TERM_DAYS = 30;
export const PATENT_RENEW_COST = 60;
export const patentActive = (pt, now = Date.now()) =>
  !pt.expiresAt || pt.expiresAt > now;
export const POISON_STRAINS = {
  venom: ['🐍', 'Thorn Venom', 'cleardew'],
  rot: ['🍄', 'Meridian Rot', 'meridian'],
  saintbane: ['☠️', 'Saintbane', 'saint'],
};
export const VARIANT_BOOSTER_MAX = 3;
export const variantResistance = (n, strain) => {
  if (!strain) return 0;
  const variants = n.vaccine?.variants || {};
  // Wave 11 cross-resistance (.patentcompulsory): a completed variant
  // course (3/3) in another strain crosses at +2% against this one.
  const cross = Object.entries(variants)
    .filter(([id, lvl]) => id !== strain && lvl >= VARIANT_BOOSTER_MAX).length;
  return Math.min(0.21, (variants[strain] || 0) * 0.04
    + Math.min(0.04, cross * 0.02)
    + masterResistance(n, strain) // wave 13 master courses (.royaltysuit)
    // wave 15 teaching lineages (.royaltyprecedent): a taught
    // lineage deepens resistance against its strain by +2%.
    + (n.vaccine?.lineage?.[strain] ? 0.02 : 0)
    // wave 16 lineage schools (.lineageschool): a school seat
    // deepens resistance against its strain by +1% more.
    + (n.vaccine?.school?.[strain] ? 0.01 : 0));
};
// Gen9 void beasts: two gen8 dao beasts step off the path into the
// void before it. Syndicate dividends: the 10% of every hire fee the
// split leaves behind pools as dividends (.petsource syndicate hire
// composes it); shareholders draw it down together (.petvoid).
export const GEN9_FORMS = [
  'Void Dragon Before the First Principle', 'River Flowing Through Nothing',
  'Phoenix of the Unlit Void', 'Qilin Standing Where Time Is Not',
  'Leviathan Beneath the Void Sea', 'Kirin Who Unwrote the Path',
];
export const gen9Form = (a, b) => {
  const key = [a, b].sort().join('+');
  let h = 0; for (const ch of key) h = (h * 37 + ch.charCodeAt(0)) >>> 0;
  return GEN9_FORMS[h % GEN9_FORMS.length];
};
export const voidFusionPower = (a, b) => Math.round((a + b) * 0.98) + 3000;
export const syndicateDividendShare = (pool, members) =>
  Math.floor(pool / Math.max(1, members));
// Guild hall upgrades are bought facilities behind hall levels, and
// they pay in the claim: infirmary fattens bond returns, the training
// yard banks extra standing (.vendettaboard claim composes both).
// Underwriting pools mutualise bond cover: contributors fund a pool
// that underwrites bonded hunts and settles in the same claim.
export const HALL_UPGRADES = {
  infirmary: [1000, 1, '🩹', 'Infirmary', 'Bond returns +5% on claimed hunts'],
  trainingyard: [1500, 2, '🏋️', 'Training Yard', 'Contracted claims bank +5 hunter standing'],
  vault: [2000, 3, '🏦', 'Guild Vault', 'Underwriting pool fees doubled'],
};
export const hallUpgradeBondBonus = bond => Math.round(bond * 0.05);
// Treaty ratification votes: a signed peace is provisional until both
// camps ratify it — ratified peace runs longer and breaches fine
// harder (.treatylaw enforce composes treatyFinePts). Authentication
// guild ranks deepen the guild score and the stamp fee
// (authenticationScore / .heirpact authenticate compose the rank).
export const TREATY_RATIFIED_FINE_PTS = 25;
export const treatyFinePts = treaty =>
  treaty?.renewalRatified ? TREATY_RENEWAL_RATIFIED_FINE_PTS // wave 13 (.renewalratify)
    : treaty?.ratified ? TREATY_RATIFIED_FINE_PTS : TREATY_FINE_PTS;
export const AUTH_RANKS = [
  [0, 'Guild Reader'], [3, 'Stamp Keeper'],
  [8, 'Seal Master'], [15, 'Grand Authenticator'],
];
export const authRankTierFor = authentications =>
  AUTH_RANKS.reduce((acc, r, i) => (authentications >= r[0] ? i : acc), 0);
export const authFeeFor = rankTier => AUTH_FEE + (rankTier || 0) * 5;

// ── Wave 11 shared helpers (composed into wave 1–10 paths too) ─────────
// Regalia relic auctions escrow a forged piece itself — heir power
// (regaliaPower) falls while it stands listed and rises on the winner.
// Abdication regencies: the abdicating heir governs decrees for the
// successor for a week (.heirinherit abdicate seats it, .regaliarelic
// decree spends it, sectDecreeActive composes the decree as usual).
export const RELIC_AUCTION_FEE = 0.1;
export const relicAuctionNet = price => Math.round(price * (1 - RELIC_AUCTION_FEE));
export const ABDICATION_REGENCY_DAYS = 7;
// Precedent overruling needs two eligible voices; citation chains run
// precedent -> ruling -> appeal -> new precedent, and deep chains bond
// dearer (.heirtourney panel cite / .sectregalia appeal compose both).
export const PRECEDENT_OVERRULE_VOTES = 2;
export const citationChainSurcharge = chain =>
  Math.max(0, ((chain || 0) - 1) * 5);
export const citablePrecedent = precedents =>
  [...(precedents || [])].reverse()
    .find(x => x.outcome === 'overturned' && !x.overruled) || null;
// Curse pick-phase vetoes strike a picked curse from the seal
// (.raiddraft curse / .cursefusion pick compose the veto); a fused
// curse can be spent whole into the synergy ultimate for +25%
// (.raiddraft ultimate composes it, the fused bite then ends).
export const CURSE_VETO_LIMIT = 1;
export const fusionUltimateDamage = raw => Math.round(raw * 1.25);
// Regent recall elections remove a governing regent by citizen-weighted
// votes; audit appeals let two citizens refund half an audit clawback
// (.regentaudit audit records the finding the appeal answers).
export const REGENT_RECALL_WEIGHT = 3;
export const regentAuditAppealRefund = clawback => Math.floor(clawback / 2);
// League divisions price entry by standing (.stableleague join/race
// compose division + promotion); marriage dowries deepen household
// training by dowry tier (.mountrace household train composes it).
export const LEAGUE_DIVISIONS = [
  [0, 'Bronze Division', 200], [6, 'Silver Division', 300],
  [12, 'Gold Division', 450], [20, 'Jade Division', 650],
];
export const leagueDivisionFor = pts =>
  LEAGUE_DIVISIONS.reduce((acc, d, i) => ((pts || 0) >= d[0] ? i : acc), 0);
export const leagueEntryFor = pts => LEAGUE_DIVISIONS[leagueDivisionFor(pts)][2];
export const dowryTierFor = amount =>
  Math.min(3, Math.floor((amount || 0) / 500));
export const dowryTrainBonus = amount => dowryTierFor(amount) * 5;
// Compulsory licensing: the court grants a license at a fixed fee when
// the holder lists none (or lists dearer) — licensed brews then pay no
// royalty and leave no evidence (.antidote brew composes the license).
export const COMPULSORY_LICENSE_FEE = 120;
export const compulsoryLicenseNet = fee => Math.round(fee * 0.9);
// Gen10 origin-void fusion weds a gen9 void beast to a gen6 origin
// beast. Dividend reinvestment turns a shareholder's dividend share
// into hire-split weight (.petsource syndicate hire composes weights).
export const GEN10_FORMS = [
  'Origin-Void Dragon of the First Nothing', 'River Returning to the Source of Void',
  'Phoenix Born Where Origin Ends', 'Qilin Standing at the Root of Nothing',
  'Leviathan Beneath Origin and Void', 'Kirin Who Closed the First Circle',
];
export const gen10Form = (a, b) => {
  const key = [a, b].sort().join('+');
  let h = 0; for (const ch of key) h = (h * 47 + ch.charCodeAt(0)) >>> 0;
  return GEN10_FORMS[h % GEN10_FORMS.length];
};
export const originVoidFusionPower = (a, b) => Math.round(a + b) + 4000;
export const syndicateWeightFor = (lot, id) =>
  1 + Math.floor((lot?.reinvested?.[id] || 0) / 100);
export const syndicateWeightedShare = (price, lot, id, members) => {
  const total = members.reduce((sum, m) => sum + syndicateWeightFor(lot, m), 0);
  return Math.floor(Math.round(price * 0.9)
    * syndicateWeightFor(lot, id) / Math.max(1, total));
};
// Hall upgrade tiers deepen each facility a second time (claim
// settlement composes tier); pool reinsurance backstops the
// underwriting pool when its balance cannot escrow a cover
// (.hallpool pool underwrite / .vendettaboard claim settle it).
export const HALL_UPGRADE_MAX_TIER = 3; // wave 12 tier-3 capstones (.hallcapstone)
export const hallUpgradeTier = (hall, id) => {
  const v = hall?.upgrades?.[id];
  return v === true ? 1 : (v || 0);
};
export const hallTierCost = (id, tier) =>
  Math.round((HALL_UPGRADES[id]?.[0] || 0) * (tier + 0.5));
export const reinsurancePremium = cover => Math.round(cover * 0.1);
// Treaty sunset clauses end a peace on notice — one camp sunsets a
// provisional treaty, both camps sunset a ratified one (.heirwar
// declare composes the shortened until). Auth rank trials gate the
// higher guild ranks (.treatyratify auth promote composes the credit).
export const TREATY_SUNSET_DAYS = 1;
export const authTrialScoreFor = tier => 40 + (tier || 0) * 20;

// ── Wave 12 shared helpers (composed into wave 1–11 paths too) ─────────
// Relic provenance: every forge/inheritance/auction appends the new
// holder to the piece's chain; a stamped (verified) provenance adds
// heir power (regaliaPower composes it). Set escrows auction the whole
// worn set as one lot — every piece leaves heir power until won.
// Regency succession votes let the sect confirm (extend) or dismiss
// an abdication regency by rank-weighted votes (.regaliarelic decree
// composes the seat either way).
export const PROVENANCE_STAMP_COST = 30;
export const provenancePowerBonus = n =>
  (n.provenanceVerified || []).filter(id => (n.regalia || []).includes(id)).length * 10;
export const recordProvenance = (n, piece, name) => {
  n.relicProvenance ??= {};
  const chain = n.relicProvenance[piece] ??= [];
  if (chain.at(-1) !== name) chain.push(name);
  return chain;
};
export const setEscrowNet = price => Math.round(price * 0.95);
export const REGENCY_SUCCESSION_WEIGHT = 3;
export const successionVoteWeight = rank => (rank || 0) + 1;
// Precedent dissent opinions: the minority panelist's dissent is
// recorded on the ruling and discounts the appeal bond (.sectregalia
// appeal composes it). Chain-of-appeals: the appeal loser may chain
// one further appeal at double bond before fresh neutrals; its outcome
// becomes precedent with the chain deepened.
export const DISSENT_BOND_DISCOUNT = 15;
export const dissentBondDiscount = ruling =>
  ruling?.dissent && !ruling.dissent.overruled ? DISSENT_BOND_DISCOUNT : 0; // wave 13 overruling (.dissentoverrule)
export const chainAppealBond = bond => Math.max(75, bond * 2);
// Curse veto overrides: two party members override a pick-phase veto,
// restoring the curse to pick/seal (.cursefusion pick / .raiddraft
// curse compose the veto list). Ultimate combos: a primed second
// synergy kind rides the unleashed ultimate for +15%
// (.raiddraft ultimate composes the combo, stacking with fusion).
export const CURSE_OVERRIDE_VOTES = 2;
export const comboUltimateDamage = raw => Math.round(raw * 1.15);
// Regent removal appeals reinstate a recalled/term-ended regent when
// two citizens support and the seat stands vacant. Public audit
// ledgers publish the regent ledger to the town: a published ledger
// lowers the audit line (.regentaudit audit composes it).
export const REGENT_REMOVAL_APPEAL_SUPPORTERS = 2;
export const PUBLIC_LEDGER_AUDIT_THRESHOLD = 8000;
export const auditThresholdFor = town =>
  town?.ledgerPublic ? PUBLIC_LEDGER_AUDIT_THRESHOLD : REGENT_AUDIT_THRESHOLD;
// League promotion playoffs: riders short of the next division race a
// playoff whose winner banks the points promotion needs
// (.stableleague divisions compose the pts). Dowry escrows hold the
// dowry stones until the spouse house releases them — only released
// dowries deepen training (.mountrace household train composes it).
export const playoffEntryFor = pts => leagueEntryFor(pts) + 100;
export const playoffPromotionPts = pts => {
  const next = LEAGUE_DIVISIONS[leagueDivisionFor(pts) + 1];
  return next ? Math.max(3, next[0] - (pts || 0)) : 3;
};
// Compulsory-royalty audits: a compulsory licensee audits the holder's
// royalty ledger and recovers a rebate of the royalties recorded
// (.patentcompulsory license records them; licensed brews stay
// royalty-free in .antidote brew). Cross-strain booster courses: a
// completed variant course in one strain schools another strain's
// variant up a step (variantResistance composes the result).
export const royaltyAuditRebate = royalties => Math.floor((royalties || 0) * 0.1);
export const CROSS_STRAIN_COURSE_HERBS = 20;
// Gen10 stud syndicates pool origin-void blood: a gen9 void mate
// births a gen10 child, shareholders split the hire weighted as
// before (.petsource hire splits compose the weights). Dividend
// buybacks let the syndicate buy a shareholder out of the dividend
// pool — the seat and its weight leave every later split.
export const gen10StudPower = (a, b) => Math.round((a + b) * 0.7) + 3000;
export const GEN10_SYNDICATE_SHARE = 200;
export const dividendBuybackPrice = (lot, id) =>
  GEN10_SYNDICATE_SHARE
  + syndicateDividendShare(lot?.dividendPool || 0,
      Math.max(1, Object.keys(lot?.members || {}).length))
  + Math.round((lot?.reinvested?.[id] || 0) * 0.9);
// Hall tier-3 capstones crown a tier-2 facility; claim settlement
// already multiplies by tier (.vendettaboard claim composes it).
// Pool solvency reports grade assets against outstanding cover; an
// insolvent filed report bars new pool cover until a sound report
// replaces it (.hallpool pool underwrite composes the report).
export const HALL_CAPSTONE_TIER = 3;
export const capstoneCost = id => hallTierCost(id, 2);
export const poolSolvencyObligations = bounties =>
  (bounties || []).filter(b => b.poolUnderwriter)
    .reduce((sum, b) => sum + (b.poolCover || 0), 0);
export const poolSolvencyAssets = pool =>
  (pool?.balance || 0) + (pool?.reinsurance?.cover || 0);
export const poolSolvencyRatio = (pool, bounties) => {
  const obligations = poolSolvencyObligations(bounties);
  if (!obligations) return poolSolvencyAssets(pool) >= 500 ? 2 : 1;
  return Math.round(poolSolvencyAssets(pool) / obligations * 100) / 100;
};
export const poolSolvencyGrade = ratio =>
  ratio >= 1.5 ? 'sound' : ratio >= 1 ? 'solvent' : 'insolvent';
// Treaty renewal votes: both camps renew a live peace, extending it
// and clearing any sunset (.heirwar declare composes the until).
// Auth trial panels: three guild members judge a candidate's rank
// trial; two approvals bank the trial credit promotion reads
// (.treatyratify auth promote composes the credit).
export const TREATY_RENEWAL_DAYS = 3;
export const AUTH_TRIAL_PANEL = 3;
export const AUTH_TRIAL_PANEL_APPROVALS = 2;

// ── Wave 13 shared helpers (composed into wave 1–12 paths too) ─────────
// Provenance forgery trials test a stamped chain: verified provenance
// with two or more holders stands; a short or unstamped chain is
// struck and the +10 heir power with it (regaliaPower composes the
// verified list). Set-escrow reserve auctions open below reserve —
// the wave-12 set close composes the reserve and returns the set
// whole (bidder refunded) when bidding never reaches it.
export const FORGERY_TRIAL_BOND = 50;
export const forgeryProven = (chain, verified) =>
  !verified || (chain || []).length < 2;
export const reserveOpening = reserve => Math.ceil(reserve / 2);
export const reserveMet = lot => !lot?.reserve || lot.price >= lot.reserve;
// Dissent overruling strikes a minority dissent by two voices — the
// appeal-bond discount dies with it (dissentBondDiscount composes
// it). Chain-appeal precedent citations cite overturned chain law;
// cited chain precedent discounts appeal bonds further
// (precedentBond composes the citation).
export const DISSENT_OVERRULE_VOTES = 2;
export const chainCitationDiscount = precedents => Math.min(10,
  (precedents || []).filter(x => x.outcome === 'overturned' && !x.overruled
    && x.chained && (x.citations || 0) > 0).length * 5);
// Override counter-vetoes answer a veto override: two party voices
// re-veto a restored curse and its picks fall again (.cursefusion
// pick / .raiddraft curse compose the veto list). Triple combos
// prime a third synergy kind behind a primed combo for +10% more
// (.raiddraft ultimate composes combo + triple + fusion).
export const COUNTER_VETO_VOTES = 2;
export const tripleUltimateDamage = raw => Math.round(raw * 1.1);
// Removal-appeal bonds escrow stones behind a removal appeal —
// reseating returns the bond +10% (.regentappeal support composes
// it). Ledger whistleblower bounties pay a citizen who calls out a
// public ledger standing over the audit line, from the treasury
// (.regentaudit audit still claws the regent back).
export const REMOVAL_APPEAL_BOND_MIN = 100;
export const removalBondReturn = bond => Math.round(bond * 1.1);
export const whistleBounty = (total, threshold) =>
  Math.max(0, Math.round((total - threshold) * 0.1));
// Playoff relegation races the bottom of the league: the slowest
// rider loses league pts and drops a division (.stableleague entry
// composes the pts). Dowry escrow interest accrues 1% a day held,
// capped 10% — the wave-12 dowry release composes it into the
// payout and the dowry total household training reads.
export const RELEGATION_PTS = 3;
export const dowryEscrowInterest = (amount, at, now = Date.now()) =>
  Math.round(amount * Math.min(0.1,
    Math.floor(Math.max(0, now - (at || now)) / DAY) * 0.01));
// Royalty-audit suits follow a royalty audit: the licensee sues the
// holder for double the audited rebate in damages. Cross-strain
// master courses crown a completed variant course — mastery adds
// +3% resistance against that strain (variantResistance composes).
export const royaltySuitDamages = rebate => (rebate || 0) * 2;
export const MASTER_COURSE_HERBS = 30;
export const masterResistance = (n, strain) =>
  n.vaccine?.masters?.[strain] ? 0.03 : 0;
// Gen10 syndicate mergers fold two gen10 lots of one owner into a
// single syndicate — members, dividend pool, hires and reinvested
// weight union, hire price the dearer (hire splits compose the
// merged members). Buyback auctions auction a shareholder seat to
// a non-member; the seat and its weight transfer on close.
export const syndicateMergerPrice = (a, b) => Math.max(a || 0, b || 0);
export const buybackAuctionNet = price => Math.round(price * 0.95);
// Hall capstone synergies wake when two facilities wear tier-3
// capstones: claimed hunts bank a further bond bonus
// (.vendettaboard claim composes it). Solvency dividends pay pool
// contributors a share of the surplus a sound filed report proves,
// once a report, keeping the pool solvent (.hallpool composes it).
export const CAPSTONE_SYNERGY_FACILITIES = 2;
export const capstoneCount = hall => Object.keys(HALL_UPGRADES)
  .filter(id => hallUpgradeTier(hall, id) >= HALL_CAPSTONE_TIER).length;
export const capstoneSynergyBonus = (hall, bond) =>
  hall?.capstoneSynergy && capstoneCount(hall) >= CAPSTONE_SYNERGY_FACILITIES
    // wave 14 synergy tiers (.synergytier): all three capstones at
    // tier 2 sing at +10% instead of +5%; wave 15 resonance
    // (.synergyresonance) adds +5% more on a tier-2 hall.
    ? Math.round(bond * capstoneSynergyRate(hall)) : 0;
export const poolSolvencyDividend = (pool, bounties, stake, totalStake) => {
  const surplus = Math.max(0,
    (pool?.balance || 0) - poolSolvencyObligations(bounties));
  return Math.floor(surplus * 0.25 * (stake || 0)
    / Math.max(1, totalStake || 0));
};
// Treaty renewal ratification ratifies a renewed peace by both
// camps: +2 days and breaches fine harder (treatyFinePts composes
// it). Auth panel appeals answer a rejected trial panel: a bonded
// appeal before two guild judges banks the credit promotion reads
// (.treatyratify auth promote composes the credit).
export const TREATY_RENEWAL_RATIFY_DAYS = 2;
export const TREATY_RENEWAL_RATIFIED_FINE_PTS = 35;
export const AUTH_PANEL_APPEAL_BOND = 30;
export const AUTH_PANEL_APPEAL_APPROVALS = 2;

// ── Wave 14 shared helpers (composed into wave 1–13 paths too) ─────────
// Forgery-trial appeals answer a proven forgery: the holder bonds
// double and two eligible voices restore the stamp (their names join
// the chain, regaliaPower composes it) or uphold the strike and the
// bond forfeits to the challenger. Reserve buyouts end a reserve
// auction at once at 120% of reserve — bidder refunded/credited,
// set and provenance pass whole.
export const FORGERY_APPEAL_BOND = 100;
export const FORGERY_APPEAL_VOTES = 2;
export const reserveBuyoutPrice = lot =>
  // wave 15 counter-bids (.forgeryprecedent): a standing counter-bid
  // lifts the buyout to 110% of the counter-bid.
  lot?.counterBid ? Math.ceil(lot.counterBid * 1.1 - 1e-9)
    : Math.ceil((lot?.reserve || lot?.price || 0) * 1.2);
// Dissent-overrule appeals let the dissenter answer an overruling:
// two voices restore the dissent and its appeal-bond discount
// (dissentBondDiscount composes it). Chain-citation royalties: each
// citation of chain law pays 5 stones into the precedent's royalty
// pool (.dissentoverrule cite composes it), claimed by its appellant.
export const DISSENT_APPEAL_BOND = 40;
export const DISSENT_APPEAL_VOTES = 2;
export const CHAIN_CITATION_ROYALTY = 5;
// Counter-veto overrides answer a counter-veto: two party voices
// restore the re-struck curse to pick/seal again. Quadruple combos
// prime a fourth synergy kind behind the triple for +5% more
// (.raiddraft ultimate composes combo + triple + quadruple + fusion).
export const COUNTER_OVERRIDE_VOTES = 2;
export const quadrupleUltimateDamage = raw => Math.round(raw * 1.05);
// Removal-bond forfeits: a bonded appeal whose seat is taken (or
// withdrawn) forfeits the bond to the treasury. Whistleblower
// protection: the town shields its whistleblower for 7 days — their
// recall voice weighs heavier and cannot be silenced
// (.regentrecall recall composes the protected weight).
export const removalBondForfeit = bond => bond || 0;
export const WHISTLE_PROTECTION_DAYS = 7;
export const whistleProtected = (town, id) =>
  town?.whistleProtection?.id === id
  && town.whistleProtection.until > Date.now();
// Relegation reprieves race the relegated rider back: winning the
// reprieve playoff restores the league pts relegation took
// (leagueDivisionFor composes them). Dowry interest compounding:
// an escrow marked compound earns 1%/day compounded, capped 15%,
// paid on release (.leagueplayoff dowry release composes it).
export const REPRIEVE_PTS = RELEGATION_PTS;
export const dowryCompoundInterest = (amount, at, now = Date.now()) => {
  const days = Math.floor(Math.max(0, now - (at || now)) / DAY);
  return Math.round(amount * Math.min(0.15, Math.pow(1.01, days) - 1));
};
// Royalty-suit appeals let the holder answer a settled suit: bond
// the damages, two voices refund them or forfeit the bond to the
// licensee. Master-course teaching: a strain master schools a
// student variant up a step for herbs (variantResistance composes).
export const ROYALTY_APPEAL_VOTES = 2;
export const MASTER_TEACH_HERBS = 15;
// Syndicate split-offs: a shareholder leaves with their dividend
// share as seed pool and founds a rival syndicate on the same
// blood. Seat lending lends a seat's next hire split to a
// non-member borrower (both syndicate hire paths compose the loan).
export const syndicateSplitSeed = lot =>
  syndicateDividendShare(lot?.dividendPool || 0,
    Math.max(1, Object.keys(lot?.members || {}).length));
export const syndicateSeatPayee = (lot, id) =>
  lot?.seatLoans?.[id]?.borrower || id;
// Capstone synergy tiers: tier 1 (two capstones) +5% claim bond,
// tier 2 (all three) +10% (capstoneSynergyBonus composes the tier).
// Dividend reinvestment turns a solvency dividend into pool stake
// instead of stones — the next dividend share deepens.
export const CAPSTONE_SYNERGY_TIER2_FACILITIES = 3;
export const capstoneSynergyRate = hall =>
  !hall?.capstoneSynergy ? 0
    : (hall.capstoneSynergyTier || 1) >= 2 && capstoneCount(hall) >= 3
      ? ((hall.capstoneResonanceTier || 1) >= 2 && hall.capstoneResonance
          ? 0.2 : hall.capstoneResonance ? 0.15 : 0.1)
      : capstoneCount(hall) >= CAPSTONE_SYNERGY_FACILITIES ? 0.05 : 0;
// Renewal-ratification sunsets unwind a ratified renewal by both
// camps: the extension falls away and the breach fine softens back
// (treatyFinePts composes it). Panel-appeal precedents: an upheld
// panel appeal discounts the next candidate's appeal bond.
export const AUTH_PANEL_PRECEDENT_DISCOUNT = 10;
export const authPanelAppealBondFor = (w, cited = false) => Math.max(10,
  AUTH_PANEL_APPEAL_BOND
  - (cited ? Math.min(20, (w?.authPanelPrecedents || []).length
      * AUTH_PANEL_PRECEDENT_DISCOUNT) : 0));

// ── Wave 15 shared helpers (composed into wave 1–14 paths too) ─────────
// Forgery-appeal precedents: an upheld forgery appeal writes law;
// citing it discounts the next forgery appeal bond (.forgeryappeal
// appeal composes the citation). Buyout counter-bids outbid the
// buyout price and lift it (reserveBuyoutPrice composes the bid).
export const FORGERY_PRECEDENT_DISCOUNT = 20;
export const forgeryAppealBondFor = (w, cited = false) => Math.max(40,
  FORGERY_APPEAL_BOND - (cited
    ? Math.min(60, (w?.forgeryAppealPrecedents || []).length
        * FORGERY_PRECEDENT_DISCOUNT) : 0));
export const counterBidFloor = lot =>
  Math.ceil(Math.ceil((lot?.reserve || 0) * 1.2) * 1.1);
// Dissent-appeal precedents discount the next dissent appeal bond
// (.dissentappeal appeal composes it). Royalty-pool compounding: a
// compound-marked chain pool grows 10% on each new citation on top
// of the royalty (.dissentoverrule cite composes the growth).
export const DISSENT_PRECEDENT_DISCOUNT = 10;
export const dissentAppealBondFor = (w, cited = false) => Math.max(10,
  DISSENT_APPEAL_BOND - (cited
    ? Math.min(30, (w?.dissentAppealPrecedents || []).length
        * DISSENT_PRECEDENT_DISCOUNT) : 0));
export const royaltyPoolCompound = pool =>
  Math.floor(Math.max(0, pool || 0) * 0.1);
// Counter-override locks: two party voices lock a restored curse —
// no veto or counter-veto strikes it again (.curseveto /
// .counterveto compose the lock). Ultimate combo chains: an
// ultimate unleashed with a primed combo chains +3% into the next
// ultimate, capped +15% (.raiddraft ultimate composes the chain).
export const OVERRIDE_LOCK_VOTES = 2;
export const comboChainDamage = (raw, chain) =>
  Math.round(raw * (1 + Math.min(0.15, Math.max(0, chain || 0) * 0.03)));
// Bond-forfeit appeals: two citizens refund half a forfeited
// removal bond from the treasury. Whistleblower stipends pay a
// protected whistleblower a daily town stipend from the treasury.
export const FORFEIT_APPEAL_VOTES = 2;
export const forfeitAppealRefund = forfeit =>
  Math.floor(Math.max(0, forfeit || 0) / 2);
export const WHISTLE_STIPEND = 50;
// Reprieve bonds stake stones on a reprieve: winning returns bond
// +10%, losing forfeits half into the next reprieve pool
// (.reprieve race composes it). Dowry compound tiers raise a
// compound escrow to 1.5%/day capped 25% (dowry release composes).
export const REPRIEVE_BOND_MIN = 100;
export const reprieveBondReturn = bond => Math.round((bond || 0) * 1.1);
export const dowryCompoundTierInterest = (amount, at, tier = 1,
    now = Date.now()) => {
  const days = Math.floor(Math.max(0, now - (at || now)) / DAY);
  // wave 16 dowry tier-3 (.reprievepool): 2%/day capped 40%.
  return tier >= 3
    ? Math.round(amount * Math.min(0.4, Math.pow(1.02, days) - 1))
    : tier >= 2
      ? Math.round(amount * Math.min(0.25, Math.pow(1.015, days) - 1))
      : dowryCompoundInterest(amount, at, now);
};
// Royalty-appeal precedents discount the next royalty appeal bond
// (.royaltyappeal appeal composes it). Master teaching lineages:
// a taught student carries the teacher's lineage (+2% strain
// resistance — variantResistance composes it) and can pass it on.
export const ROYALTY_PRECEDENT_DISCOUNT = 10;
export const royaltyAppealBondFor = (damages, w, cited = false) =>
  Math.max(Math.ceil((damages || 0) / 2), (damages || 0) - (cited
    ? Math.min(30, (w?.royaltyAppealPrecedents || []).length
        * ROYALTY_PRECEDENT_DISCOUNT) : 0));
// Split-off reunions fold a split syndicate back into its parent —
// seats, pool and weight union (hire splits compose the reunion).
// Seat-lending fees skim 10% of a lent seat's split back to the
// lender (both syndicate hire paths compose the fee).
export const SEAT_LENDING_FEE_RATE = 0.1;
export const seatLendingFee = share =>
  Math.round(Math.max(0, share || 0) * SEAT_LENDING_FEE_RATE);
// Synergy resonance: a tier-2 synergy hall resonates at +15% claim
// bond bonus (capstoneSynergyRate composes it). Reinvestment
// yields: a prior reinvestment yields +10% on the next dividend
// (.synergytier reinvest / .capstonesynergy dividend compose it).
export const reinvestmentYield = (dividend, priorReinvestments,
    compound = false) =>
  // wave 16 yield compounding (.resonancetier): a compound-marked
  // yield grows 10% on each prior reinvestment, compounded.
  priorReinvestments > 0
    ? Math.round((dividend || 0) * (compound
        ? Math.pow(1.1, priorReinvestments) - 1 : 0.1))
    : 0;
// Renewal-sunset appeals: both camps can answer a sunset and
// restore the ratified renewal (treatyFinePts composes the fine).
// Panel-precedent royalties: citing panel law pays its candidate
// 5 stones into a royalty pool (.renewalsunset cite composes it).
export const PANEL_PRECEDENT_ROYALTY = 5;

// ── Wave 16 shared helpers (composed into wave 1–15 paths too) ────────
// Forgery-precedent royalties: citing forgery law pays its holder
// 5 stones into the precedent pool (.forgeryprecedent cite composes
// it, .forgeryroyalty royalty claims it). Counter-bid auctions: the
// seller closes a counter-bid as an auction — the counter-bidder
// takes the set whole at their bid, seller nets 95%.
export const FORGERY_PRECEDENT_ROYALTY = 5;
export const counterBidAuctionNet = bid => setEscrowNet(bid || 0);
// Dissent-precedent royalties pay the restored dissenter a citation
// royalty (.dissentprecedent cite composes it). Compound-pool
// claims: claiming a compound-marked chain pool pays a further
// 10% compound bonus on the standing pool.
export const DISSENT_PRECEDENT_ROYALTY = 5;
export const compoundPoolClaimBonus = pool =>
  Math.floor(Math.max(0, pool || 0) * 0.1);
// Override-lock breaks: two party voices break a lock, restoring
// veto/counter-veto law over the curse. Combo-chain cashouts: a
// standing chain cashes out at 25 stones a link instead of riding
// the next ultimate (the chain then ends).
export const OVERRIDE_LOCK_BREAK_VOTES = 2;
export const comboChainCashout = chain =>
  Math.max(0, chain || 0) * 25;
// Forfeit-appeal precedents: an upheld forfeit appeal writes law;
// citing it raises the next refund from half to 60% (.forfeitappeal
// vote composes the citation). Stipend tiers raise a protected
// whistleblower's daily stipend 50 → 75 → 100 (.forfeitappeal
// stipend composes the tier).
export const forfeitAppealRefundFor = (forfeit, cited = false) =>
  Math.floor(Math.max(0, forfeit || 0) * (cited ? 0.6 : 0.5));
export const whistleStipendFor = town =>
  WHISTLE_STIPEND + 25 * Math.min(2,
    Math.max(0, (town?.whistleStipendTier || 1) - 1));
// Reprieve-bond pools: backers pool escrowed stones behind a
// relegated rider — a win returns each backer +10%, a loss halves
// the pool into the next reprieve pool (.reprieve race composes
// it). Dowry tier-3 compounds at 2%/day capped 40% (above).
export const REPRIEVE_POOL_MIN = 50;
export const reprievePoolReturn = amount =>
  Math.round((amount || 0) * 1.1);
// Royalty-precedent royalties pay the upheld holder a citation
// royalty (.royaltyprecedent cite composes it). Lineage schools: a
// master/lineage holder founds a strain school; seats deepen
// resistance +1% (variantResistance composes the seat).
export const ROYALTY_PRECEDENT_ROYALTY = 5;
// Reunion dividends: a reunited syndicate pays 10% of its dividend
// pool across the reunited seats, once a reunion. Lending-fee
// auctions auction a seat loan — the winning bid pays the lender
// as the lending fee and the winner borrows the seat (fee-marked,
// both hire paths compose the loan).
export const reunionDividend = pool =>
  Math.floor(Math.max(0, pool || 0) * 0.1);
// Resonance tiers deepen a resonating hall to +20% claim bond
// (capstoneSynergyRate composes the tier). Yield compounding is in
// reinvestmentYield above.
export const RESONANCE_TIER2_RATE = 0.2;
// Sunset-appeal precedents: an upheld sunset appeal writes law;
// citing it restores a further day of extension on the next sunset
// appeal (.sunsetappeal appeal composes the citation).
// Panel-royalty compounding: a compound-marked panel pool grows
// 10% on each citation atop the royalty (.renewalsunset cite
// composes the growth).
export const SUNSET_PRECEDENT_BONUS_DAYS = 1;
export const panelRoyaltyCompound = pool =>
  Math.floor(Math.max(0, pool || 0) * 0.1);

const C = [];
const cmd = (name, desc, run, aliases = []) =>
  C.push({ name, category: 'jianghu', desc, run, usage: `.${name}`, aliases, ownerOnly: false, groupOnly: false, adminOnly: false });

// ── Cultivation Online: sect exam, disciple ranks, stipend, rules ───────
const EXAM_STAGES = [
  ['Jade-Slip Hunt', 'Scattered jade slips across the sect mountain. Perception finds what eyes miss.', 'per'],
  ['Beast-Point Hunt', 'Spirit beasts marked with points. Strength and agility take them clean.', 'str'],
  ['Comprehension Tablet', 'An ancient tablet hums. Sit. Understand. The percentage is your fate.', 'int'],
];
cmd('sectexam', 'Sect disciple exam: jade hunt, beast hunt, comprehension tablet', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (!j.sect) return R('Join a sect first: .sect join <id>, then sit its exam.');
  if (sub === 'start' || !n.exam) {
    if (n.discipleRank && sub !== 'start') return R(`🏯 Disciple rank: *${n.discipleRank}*. Re-sit to raise it: .sectexam start · promote: .disciple promote`);
    n.exam = { stage: 0, score: 0 };
    return R(`🏯 *${SECTS[j.sect].name} DISCIPLE EXAM* — three gates.\n1. ${EXAM_STAGES[0][0]} — ${EXAM_STAGES[0][1]}\nAttempt: .sectexam attempt`, ['.sectexam attempt']);
  }
  if (sub === 'attempt') {
    if (!spendEnergy(j, 15)) return R(`⚡ Need 15 energy (have ${j.energy}).`);
    const [label, , attr] = EXAM_STAGES[n.exam.stage];
    const a = attributes(ctx.u);
    const pct = Math.max(5, Math.min(100, Math.round(35 + a[attr] * 1.6 + a.luck * 0.5 + (ctx.peace.rng() - 0.5) * 40)));
    n.exam.score += pct; n.exam.stage++;
    if (n.exam.stage < 3) {
      const [next, desc] = EXAM_STAGES[n.exam.stage];
      return R(`🏯 ${label}: *${pct}%*. Running score ${n.exam.score}.\nNext gate: *${next}* — ${desc}\n.sectexam attempt`, ['.sectexam attempt']);
    }
    const total = n.exam.score; n.exam = null;
    const rank = total >= 240 ? 'Core Disciple' : total >= 170 ? 'Inner Disciple' : total >= 90 ? 'Outer Disciple' : 'Servant Disciple';
    const order = ['Servant Disciple', 'Outer Disciple', 'Inner Disciple', 'Core Disciple'];
    if (!n.discipleRank || order.indexOf(rank) > order.indexOf(n.discipleRank)) n.discipleRank = rank;
    if (!n.sectJoinedAt) n.sectJoinedAt = Date.now();
    j.contribution += Math.round(total / 4); n.fame += Math.round(total / 30);
    return R(`🏯📜 *EXAM COMPLETE* — ${label}: ${pct}% · total ${total}/300\nRank: *${n.discipleRank}* · +${Math.round(total / 4)} contribution · fame +${Math.round(total / 30)}\nCourt shop: .sectshop · missions: .missionhall · stipend: .disciple stipend`,
      ['.sectshop', '.missionhall', '.disciple']);
  }
  return R(`🏯 Exam ${n.exam ? `gate ${n.exam.stage + 1}/3, score ${n.exam.score}` : 'not started'} · rank ${n.discipleRank || 'none'}. .sectexam start|attempt`);
}, ['exam']);

cmd('disciple', 'Disciple rank, promotion (realm+contribution+tenure), stipend, rules', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  const order = ['Servant Disciple', 'Outer Disciple', 'Inner Disciple', 'Core Disciple', 'Elder'];
  const tenureDays = n.sectJoinedAt ? Math.floor((Date.now() - n.sectJoinedAt) / DAY) : 0;
  if (sub === 'stipend') {
    if (!n.discipleRank) return R('No disciple rank — .sectexam start');
    if (Date.now() - n.stipendAt < 30 * DAY && n.stipendAt)
      return R(`Monthly stipend already drawn. Next in ${Math.ceil((30 * DAY - (Date.now() - n.stipendAt)) / DAY)}d.`);
    n.stipendAt = Date.now();
    const tier = order.indexOf(n.discipleRank);
    const stones = 20 + tier * 30, cash = 50000 + tier * 75000;
    j.stones += stones; ctx.u.wallet += cash;
    return R(`🏯 Monthly stipend (${n.discipleRank}): +${stones} spirit stones, +${fmt(cash)}. The sect feeds its own.`, ['.sectshop', '.missionhall']);
  }
  if (sub === 'promote') {
    const cur = order.indexOf(n.discipleRank || 'Servant Disciple');
    if (cur >= order.length - 1) return R('👑 Elder. The sect bows to you now.');
    const needRealm = cur, needContrib = [0, 150, 500, 1000, 2500][cur + 1], needTenure = [0, 0, 1, 3, 7][cur + 1];
    if (j.realm < needRealm || j.contribution < needContrib || tenureDays < needTenure)
      return R(`Promotion to *${order[cur + 1]}* needs realm ${REALMS[needRealm]} (you ${REALMS[j.realm]}), contribution ${needContrib} (you ${j.contribution}), tenure ${needTenure}d (you ${tenureDays}d). All three — no shortcuts, no gear.`);
    n.discipleRank = order[cur + 1]; n.fame += 10;
    return R(`🏯⬆️ *${n.discipleRank}!* New court of the sect shop unlocked. Fame +10.`, ['.sectshop', '.disciple stipend']);
  }
  if (sub === 'rules') return R(`📜 *SECT RULE BOOK*\n1. No striking juniors two realms below you (elder law, .elderlaw).\n2. Mission hall contracts are binding — abandonment costs contribution.\n3. Library manuals return in 7 days.\n4. Duels at dawn, never at dinner.\nPunishment: contribution docked, stipend withheld, rank review.`);
  return R(`🏯 *DISCIPLE* — ${n.discipleRank || 'unranked (.sectexam start)'} · sect ${j.sect ? SECTS[j.sect].name : 'none'}\nContribution ${j.contribution} · tenure ${tenureDays}d · realm ${REALMS[j.realm]}\n.disciple promote · .disciple stipend · .disciple rules · .sectshop`,
    ['.disciple promote', '.disciple stipend', '.sectshop']);
});

// ── Court-tiered sect shop (contribution currency) ───────────────────────
const SECT_SHOP = [
  ['outer', 'herbs', 'Spirit Herbs ×5', 40, j => { j.mats.herbs += 5; }],
  ['outer', 'stones', 'Spirit Stones ×10', 60, j => { j.stones += 10; }],
  ['inner', 'pill', 'Breakthrough Pill', 250, j => { j.pills++; }],
  ['inner', 'ore', 'Starfall Ore ×5', 200, j => { j.mats.ore += 5; }],
  ['core', 'core', 'Monster Cores ×25', 600, j => { j.cores += 25; }],
  ['core', 'manual', 'Heaven Manual (qi +400)', 900, (j, u) => gainQi(u, 400)],
];
cmd('sectshop', 'Sect court shop: spend contribution, courts unlock by rank', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  const order = ['Servant Disciple', 'Outer Disciple', 'Inner Disciple', 'Core Disciple', 'Elder'];
  const myTier = Math.max(0, order.indexOf(n.discipleRank || 'Servant Disciple'));
  const courtTier = { outer: 1, inner: 2, core: 3 };
  if (sub === 'buy') {
    const item = SECT_SHOP.find(x => x[1] === (ctx.args[1] || '').toLowerCase());
    if (!item) return R('Usage: .sectshop buy <' + SECT_SHOP.map(x => x[1]).join('|') + '>');
    if (myTier < courtTier[item[0]]) return R(`🔒 ${item[0]} court is above your rank (${n.discipleRank || 'unranked'}). .disciple promote`);
    if (j.contribution < item[3]) return R(`Need ${item[3]} contribution (have ${j.contribution}). Errands/missions: .sect errand · .missionhall`);
    j.contribution -= item[3]; item[4](j, ctx.u);
    return R(`🏯🛒 ${item[2]} claimed from the ${item[0]} court for ${item[3]} contribution. Left ${j.contribution}.`, ['.sectshop']);
  }
  return R(`🏯 *SECT COURT SHOP* — contribution ${j.contribution} · rank ${n.discipleRank || 'unranked'}\n` +
    SECT_SHOP.map(([court, id, label, cost]) =>
      `${myTier >= courtTier[court] ? '▫️' : '🔒'} [${court} court] .sectshop buy ${id} — ${label} · ${cost}`).join('\n'),
    ['.sectshop buy herbs', '.missionhall']);
});

// ── Mission hall: player-posted jobs, escrow, binding contracts ──────────
cmd('missionhall', 'Mission hall: player jobs with escrow + contribution', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'post') {
    const pay = parseInt(ctx.args[1]) || 0, title = ctx.args.slice(2).join(' ');
    if (pay < 10000 || !title) return R('Usage: .missionhall post <pay≥10000> <job title> — cash escrowed until done');
    if (ctx.u.wallet < pay) return R(`Wallet ${fmt(ctx.u.wallet)} cannot escrow ${fmt(pay)}.`);
    ctx.u.wallet -= pay;
    const m = { id: w.seq++, title, pay, poster: ctx.from, posterName: ctx.u.name, taker: null, at: Date.now() };
    w.missions.push(m);
    return R(`📋 Mission #${m.id} posted: *${title}* — ${fmt(pay)} escrowed. Takers: .missionhall take ${m.id}`, ['.missionhall']);
  }
  if (sub === 'take') {
    const m = w.missions.find(x => x.id === parseInt(ctx.args[1]));
    if (!m) return R('No such mission. .missionhall');
    if (m.poster === ctx.from) return R('Your own mission. Let another disciple earn it.');
    if (m.taker) return R(`Mission #${m.id} already taken.`);
    m.taker = ctx.from;
    return R(`📋 Mission #${m.id} accepted: *${m.title}* (${fmt(m.pay)}). Binding contract — finish: .missionhall complete ${m.id} (15 energy)`, ['.missionhall complete ' + m.id]);
  }
  if (sub === 'complete') {
    const m = w.missions.find(x => x.id === parseInt(ctx.args[1]));
    if (!m || m.taker !== ctx.from) return R('Take it first: .missionhall take <id>');
    if (!spendEnergy(j, 15)) return R(`⚡ Need 15 energy (have ${j.energy}).`);
    w.missions = w.missions.filter(x => x !== m);
    ctx.u.wallet += m.pay;
    const contrib = Math.max(5, Math.round(m.pay / 10000));
    j.contribution += contrib; n.fame += 2; gainQi(ctx.u, 20);
    return R(`📋✅ *Mission complete:* ${m.title}\nEscrow released ${fmt(m.pay)} · +${contrib} contribution · fame +2 · +20 qi. Poster ${m.posterName} owes you a nod.`,
      ['.missionhall', '.sectshop']);
  }
  if (sub === 'cancel') {
    const m = w.missions.find(x => x.id === parseInt(ctx.args[1]));
    if (!m || m.poster !== ctx.from) return R('Only the poster cancels an untaken mission.');
    if (m.taker) return R('Taken missions are binding. The rule book is clear.');
    w.missions = w.missions.filter(x => x !== m); ctx.u.wallet += m.pay;
    return R(`📋 Mission #${m.id} cancelled, escrow ${fmt(m.pay)} returned.`);
  }
  const open = w.missions.filter(m => !m.taker), mine = w.missions.filter(m => m.taker === ctx.from || m.poster === ctx.from);
  return R(`📋 *MISSION HALL* — player jobs, escrowed pay, contribution on completion\n` +
    (open.length ? open.map(m => `#${m.id} ${m.title} · ${fmt(m.pay)} · by ${m.posterName} — .missionhall take ${m.id}`).join('\n') : 'Board empty.') +
    (mine.length ? `\nYours: ${mine.map(m => `#${m.id} ${m.title}${m.taker === ctx.from ? ' (complete it)' : ''}`).join(' · ')}` : '') +
    `\nPost: .missionhall post <pay> <title>`,
    ['.missionhall post 50000 Escort my caravan']);
}, ['missionboard']);

// ── Enlightenment gate: full qi is not breakthrough ──────────────────────
cmd('enlighten', 'Comprehension gate: meditate the tablet before major breakthrough', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u);
  if (!spendEnergy(j, 20)) return R(`⚡ Need 20 energy (have ${j.energy}).`);
  const a = attributes(ctx.u);
  const academy = effectiveBuilding(world(ctx), j.region, 'academy');
  const gain = Math.max(3, Math.round(6 + a.int * 0.5 + a.wil * 0.4 + academy * 2 + ctx.peace.rng() * 14));
  n.enlightenment = Math.min(100, n.enlightenment + gain);
  gainQi(ctx.u, 15);
  return R(`🪷 The tablet hums. Comprehension *${n.enlightenment}%* (+${gain}).\nMajor breakthroughs from Qi Condensation up need 40% — a full qi bar alone does not cross. ${n.enlightenment >= 40 ? '✅ Gate open: .breakthrough when ready.' : 'Keep sitting: .enlighten'}`,
    ['.enlighten', '.breakthrough']);
}, ['comprehension', 'tablet']);

// ── Core falloff + absorption cap ────────────────────────────────────────
export function coreYield(j, coreRealm, n) {
  const below = Math.max(0, j.realm - coreRealm);
  const falloff = Math.pow(0.1, below); // 90% falloff per realm below yours
  const cap = (j.talent?.name === 'Ancient Bloodline' || j.talent?.name === 'Heavenly Root') ? 0.8 : 0.5;
  return { qi: Math.round(n * 40 * falloff * cap), falloff, cap };
}
cmd('absorbcore', 'Absorb cores with realm falloff + constitution absorption cap', ctx => {
  const j = ensureJ(ctx.u);
  const coreRealm = Math.max(0, Math.min(REALMS.length - 1, parseInt(ctx.args[0]) || 0));
  const count = Math.min(j.cores, parseInt(ctx.args[1]) || j.cores);
  if (count <= 0) return R('No monster cores. Hunt: .explore .contracts · usage .absorbcore <coreRealm 0-16> [n]');
  const { qi, falloff, cap } = coreYield(j, coreRealm, count);
  j.cores -= count; gainQi(ctx.u, qi);
  return R(`🔮 Absorbed ${count} ${REALMS[coreRealm]} cores: falloff ×${falloff.toFixed(2)} (90% per realm below yours), absorption cap ${Math.round(cap * 100)}% (${j.talent?.name || 'normal'} constitution) → +${qi} qi. Hunt at your realm or above.`,
    ['.explore', '.cultivate']);
});

// ── Consignment auction: player lots, min increment, 15% fee, info bids ─
cmd('auctionhouse', 'Player consignment auction: list, bid, close (15% fee)', ctx => {
  const j = ensureJ(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'consign') {
    const kind = (ctx.args[1] || '').toLowerCase(), qty = parseInt(ctx.args[2]) || 0, start = parseInt(ctx.args[3]) || 0;
    const stock = { cores: j.cores, stones: j.stones, ore: j.mats.ore, herbs: j.mats.herbs, pills: j.pills };
    if (!(kind in stock) || qty <= 0 || start < 1000) return R('Usage: .auctionhouse consign <cores|stones|ore|herbs|pills> <qty> <startPrice>');
    if (stock[kind] < qty) return R(`You hold ${stock[kind]} ${kind}.`);
    if (kind === 'cores') j.cores -= qty; else if (kind === 'stones') j.stones -= qty;
    else if (kind === 'pills') j.pills -= qty; else j.mats[kind] -= qty;
    const lot = { id: w.seq++, kind, qty, price: start, seller: ctx.from, sellerName: ctx.u.name, bidder: null, bidderName: null, at: Date.now() };
    w.lots.push(lot);
    return R(`🏛️ Lot #${lot.id} consigned: ${qty} ${kind}, opens ${fmt(start)}. Min increment 5%. House fee 15% on sale. Bid: .auctionhouse bid ${lot.id} <amount>`, ['.auctionhouse']);
  }
  if (sub === 'bid') {
    const lot = w.lots.find(x => x.id === parseInt(ctx.args[1]));
    const amount = parseInt(ctx.args[2]) || 0;
    if (!lot || !amount) return R('Usage: .auctionhouse bid <lot> <amount>');
    if (lot.seller === ctx.from) return R('No bidding on your own lot. The house sees you.');
    const min = lot.bidder ? Math.ceil(lot.price * 1.05) : lot.price;
    if (amount < min) return R(`Minimum bid ${fmt(min)} (5% increments).`);
    if (ctx.u.wallet < amount) return R(`Wallet ${fmt(ctx.u.wallet)} cannot cover ${fmt(amount)} (escrowed while leading).`);
    if (lot.bidder) { const prev = ctx.peace.user(lot.bidder); if (prev) prev.wallet += lot.price; }
    ctx.u.wallet -= amount; lot.price = amount; lot.bidder = ctx.from; lot.bidderName = ctx.u.name;
    return R(`🏛️🔨 Leading lot #${lot.id} (${lot.qty} ${lot.kind}) at ${fmt(amount)}, escrowed. Seller closes: .auctionhouse close ${lot.id}`, ['.auctionhouse']);
  }
  if (sub === 'close') {
    const lot = w.lots.find(x => x.id === parseInt(ctx.args[1]));
    if (!lot || lot.seller !== ctx.from) return R('Only the seller closes a lot.');
    w.lots = w.lots.filter(x => x !== lot);
    if (!lot.bidder) { // return goods
      if (lot.kind === 'cores') j.cores += lot.qty; else if (lot.kind === 'stones') j.stones += lot.qty;
      else if (lot.kind === 'pills') j.pills += lot.qty; else j.mats[lot.kind] += lot.qty;
      return R(`🏛️ Lot #${lot.id} unsold — ${lot.qty} ${lot.kind} returned.`);
    }
    const fee = Math.round(lot.price * 0.15), net = lot.price - fee;
    ctx.u.wallet += net;
    const buyer = ctx.peace.user(lot.bidder), bj = ensureJ(buyer);
    if (lot.kind === 'cores') bj.cores += lot.qty; else if (lot.kind === 'stones') bj.stones += lot.qty;
    else if (lot.kind === 'pills') bj.pills += lot.qty; else bj.mats[lot.kind] += lot.qty;
    ensureNovel(ctx.u).fame += 3;
    return R(`🏛️🔨 *SOLD* lot #${lot.id}: ${lot.qty} ${lot.kind} to ${lot.bidderName} for ${fmt(lot.price)} · house fee ${fmt(fee)} (15%) · you net ${fmt(net)} · fame +3`,
      ['.auctionhouse', '.fame']);
  }
  if (sub === 'info') {
    const price = 20000;
    if (ctx.u.wallet < price) return R(`Information bids cost ${fmt(price)}.`);
    ctx.u.wallet -= price;
    const tips = ['A Nascent Soul core surfaces at the Ghost Market at midnight.', 'The Blood Sect is buying ore quietly — prices will rise.', 'A comprehension tablet fragment was seen in the Bamboo Sea.', 'Someone rich is hunting a celestial forge commission.'];
    return R(`🕵️ *Information bought:* ${tips[Math.floor(ctx.peace.rng() * tips.length)]}`);
  }
  return R(`🏛️ *CONSIGNMENT AUCTION* — player lots, 5% increments, 15% fee\n` +
    (w.lots.length ? w.lots.map(l => `#${l.id} ${l.qty} ${l.kind} · ${fmt(l.price)}${l.bidderName ? ` · leading ${l.bidderName}` : ''} · seller ${l.sellerName}`).join('\n') : 'No lots. Consign yours.') +
    `\n.auctionhouse consign <kind> <qty> <start> · bid <lot> <amt> · close <lot> · info (${fmt(20000)})`,
    ['.auctionhouse consign cores 10 100000']);
}, ['consign']);

// ── Fame / bond / titles: three separate currencies ──────────────────────
const TITLES = [[10, 'Village Name'], [30, 'Jianghu Whisper'], [60, 'Sect Rising Star'], [120, 'Kaifeng Legend'], [250, 'Living Myth']];
cmd('fame', 'Fame, bond and titles — three separate progression currencies', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'title') {
    const earned = TITLES.filter(([need]) => n.fame >= need).map(([, t]) => t);
    for (const t of earned) if (!n.titles.includes(t)) n.titles.push(t);
    if (earned.length) n.activeTitle = earned.at(-1);
    return R(earned.length ? `🏆 Title worn: *${n.activeTitle}* (fame ${n.fame}). Held: ${n.titles.join(' · ')}`
      : `No title yet — fame ${n.fame}, first at 10. Missions, exams, auctions, deeds raise fame.`);
  }
  if (sub === 'bond') {
    const t = ctx.mentions[0] ? ctx.peace.user(ctx.mentions[0]) : null;
    if (!t) return R('Usage: .fame bond @user — spar, eat, mission together; bond is its own currency');
    const key = ctx.mentions[0];
    n.bond[key] = (n.bond[key] || 0) + 1;
    const tn = ensureNovel(t); tn.bond[ctx.from] = (tn.bond[ctx.from] || 0) + 1;
    return R(`🤝 Bond with ${t.name}: Lv${n.bond[key]}. ${n.bond[key] >= 5 ? 'Sworn siblings in all but blood — companion contract unlocked (.companion).' : 'Bond 5 unlocks companion contracts.'}`,
      ['.companion', '.fame']);
  }
  const bonds = Object.entries(n.bond).map(([id, lv]) => `${ctx.peace.user(id)?.name || id} Lv${lv}`).join(' · ') || 'none';
  return R(`🌟 *FAME ${n.fame}* ${n.activeTitle ? `· *${n.activeTitle}*` : ''} · rep ${j.rep} · chaos ${j.chaos}\nTitles: ${TITLES.map(([need, t]) => `${t} (${need})`).join(' · ')}\n🤝 Bonds: ${bonds}\n.fame title · .fame bond @user`,
    ['.fame title', '.missionhall']);
}, ['famebond']);

// ── Simultaneous ladders + fakeable public rating ────────────────────────
cmd('ladders', 'Every ladder at once: realm, system, ability, sect, craft, fame', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u);
  const abilityLv = Object.values(j.abilities).reduce((a, x) => a + x.level, 0);
  const craft = j.work ? Math.max(0, ...Object.values(j.work.mastery || {}).map(m => m.rank || 0)) : 0;
  const real = jPower(ctx.u);
  const shown = n.fakeRating ?? real;
  return R(`🪜 *LADDERS* — when one stalls, another moves\n` +
    `🧘 Realm ${REALMS[j.realm]} S${j.stage} · 🖥️ System Lv${j.sysLevel} (${j.evolution} evolutions)\n` +
    `📚 Ability levels ${abilityLv} · 🏯 Disciple ${n.discipleRank || 'unranked'} (${j.contribution} contrib)\n` +
    `⚒️ Craft rank ${craft} · 🌟 Fame ${n.fame} · ♟️ Chess ${n.chess}\n` +
    `⚔️ Public power rating: ${shown}${n.fakeRating !== null ? ' (masked — true ' + real + ')' : ''} · body ${bodyPower(ctx.u)}\n` +
    `Mask it: .fakerating <number|off> — let them underestimate you.`,
    ['.fakerating 50', '.jianghu']);
}, ['ladder', 'rating']);
cmd('fakerating', 'Mask your public power rating', ctx => {
  const n = ensureNovel(ctx.u), arg = (ctx.args[0] || '').toLowerCase();
  if (arg === 'off') { n.fakeRating = null; return R(`⚔️ Mask off. Public rating ${jPower(ctx.u)}.`); }
  const v = parseInt(arg);
  if (!(v >= 0)) return R('Usage: .fakerating <number> | off');
  n.fakeRating = v;
  return R(`🎭 Public rating now reads ${v}. True power ${jPower(ctx.u)} stays your secret. .ladders`, ['.ladders']);
});

// ── Hunger upkeep + moon calendar (werewolf) ─────────────────────────────
export const moonPhase = (at = Date.now()) => {
  const synodic = 29.53 * DAY, known = Date.UTC(2026, 0, 3); // a full moon anchor
  const age = ((at - known) % synodic + synodic) % synodic / DAY;
  return { age, full: age < 1.5 || age > 28, name: age < 1.5 || age > 28 ? '🌕 FULL MOON' : age < 7.4 ? '🌖 Waning' : age < 14.8 ? '🌗 Half' : age < 16.3 ? '🌑 New' : age < 22.1 ? '🌒 Waxing' : '🌔 Near-full' };
};
cmd('hunger', 'Hunger upkeep: meat restores, transformation/healing spend', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  const moon = moonPhase();
  if (sub === 'buy') {
    const qty = Math.max(1, parseInt(ctx.args[1]) || 1), cost = qty * 30000;
    if (ctx.u.wallet < cost) return R(`Meat ${fmt(30000)}/portion. Wallet ${fmt(ctx.u.wallet)}.`);
    ctx.u.wallet -= cost; n.meat += qty;
    return R(`🥩 Bought ${qty} meat portions (held ${n.meat}). Daily quota is real money — pack/sect work feeds you: .missionhall .jobs`);
  }
  if (sub === 'eat') {
    if (n.meat <= 0) return R('No meat. .hunger buy <qty> · hunt .explore');
    n.meat--; n.hunger = Math.min(100, n.hunger + 35); j.blood = Math.min(100, j.blood + 20);
    j.injury = Math.max(0, (j.injury || 0) - 1);
    return R(`🥩🍖 Feast. Hunger ${n.hunger}/100 · blood/energy ${j.blood} · wounds knit. Meat left ${n.meat}.`, ['.hunger', '.transform']);
  }
  return R(`🐺 *HUNGER ${n.hunger}/100* · meat ${n.meat} · ${moon.name} (age ${moon.age.toFixed(1)}d)\n` +
    `${n.hunger < 30 ? '⚠️ Starving: transformation will fail, healing stalls. Eat.' : 'Fed. Transformation and healing spend hunger; only meat restores it fast.'}\n` +
    `.hunger buy <qty> (${fmt(30000)} each) · .hunger eat · .moon`,
    ['.hunger buy 3', '.hunger eat', '.moon']);
}, ['meat', 'eat']);
cmd('moon', 'Moon calendar: full-moon transformation event', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), moon = moonPhase();
  const today = new Date().toISOString().slice(0, 10);
  if ((ctx.args[0] || '').toLowerCase() === 'howl') {
    if (!moon.full) return R(`${moon.name} — the moon is not full. The howl waits.`);
    if (n.moonClaimed === today) return R('Already howled at this full moon.');
    if (n.hunger < 30) return R('Too hungry to transform safely. .hunger eat first — preparation is gameplay.');
    n.moonClaimed = today; n.hunger -= 30; j.transformUntil = Date.now() + 60 * 60000;
    gainQi(ctx.u, 60); n.fame += 3;
    return R(`🌕🐺 *FULL MOON TRANSFORMATION* — prepared, fed, unleashed. Power ×1.5 for 60min, +60 qi, fame +3, hunger -30. Hunt: .contracts .duel`,
      ['.contracts', '.duel']);
  }
  return R(`${moon.name} · moon age ${moon.age.toFixed(1)}/29.5 days · hunger ${n.hunger}/100\nFull moon: prepare meat, then .moon howl. Partial/full/full-moon are three different beasts.`,
    ['.moon howl', '.hunger']);
});

// ── Merit skill vault (dragon): power that demands protection ────────────
const VAULT = [
  ['shield', 'Aegis of the Saved', 10], ['mend', 'Field Mending', 20], ['free', 'Chainbreaker Step', 35],
  ['ward', 'Town Ward Array', 60], ['spare', 'Mercy Palm', 90], ['roar', 'Guardian Roar', 130],
  ['teleport', 'Disciple Rescue Leap', 180], ['scales', 'Dragon Knight Scales', 250],
];
cmd('meritvault', 'Merit vault: 1,000 locked skills, unlocked by protecting', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'deed') {
    const kind = (ctx.args[1] || '').toLowerCase();
    const deeds = { save: ['Saved a traveller from bandits', 8], free: ['Freed captives from a slave caravan', 12],
      defend: ['Defended a village through the night', 15], spare: ['Spared a beaten enemy who begged', 6] };
    if (!deeds[kind]) return R('Usage: .meritvault deed save|free|defend|spare');
    if (!spendEnergy(j, 20)) return R(`⚡ Need 20 energy (have ${j.energy}).`);
    if (kind === 'spare' && j.chaos >= 5) { /* demonic tension: still counts, costs chaos */ j.chaos -= 2; }
    n.merit += deeds[kind][1]; n.deeds++; n.fame += 2; gainQi(ctx.u, 25);
    return R(`🐉✨ *${deeds[kind][0]}.* Merit +${deeds[kind][1]} (total ${n.merit}) · fame +2. The vault notices. .meritvault unlock <id>`,
      ['.meritvault', '.meritvault deed defend']);
  }
  if (sub === 'unlock') {
    const item = VAULT.find(x => x[0] === (ctx.args[1] || '').toLowerCase());
    if (!item) return R('Usage: .meritvault unlock <' + VAULT.map(x => x[0]).join('|') + '>');
    if (n.vault[item[0]]) return R(`Already unlocked: ${item[1]}.`);
    if (n.merit < item[2]) return R(`*${item[1]}* needs ${item[2]} merit (you ${n.merit}). Deeds, not gold: .meritvault deed save|free|defend|spare`);
    n.vault[item[0]] = true; j.aura += 1;
    return R(`🐉🔓 *VAULT OPEN — ${item[1]}!* One of a thousand. Aura +1, power ${jPower(ctx.u)}. Power that demands protection.`, ['.meritvault']);
  }
  return R(`🐉 *MERIT VAULT* — 1,000 skills locked behind protection · your merit ${n.merit} · deeds ${n.deeds}\n` +
    VAULT.map(([id, label, cost]) => `${n.vault[id] ? '✅' : '🔒'} .meritvault unlock ${id} — ${label} · ${cost} merit`).join('\n') +
    `\nEarn: .meritvault deed save|free|defend|spare`,
    ['.meritvault deed save', '.meritvault unlock shield']);
}, ['vault', 'merit']);

// ── Soul essence (Blood Warlock): typed gains, anti-farm resistance ──────
const PREY = { wolf: ['str', 'Spirit Wolf'], serpent: ['agi', 'Jade Serpent'], boar: ['vit', 'Ironhide Boar'],
  wraith: ['int', 'Grave Wraith'], fox: ['luck', 'Nine-Tail Fox'], hawk: ['per', 'Storm Hawk'] };
cmd('soulhunt', 'Soul essence: typed stat gains, same-prey resistance, orbs/scrolls', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (PREY[sub]) {
    if (!spendEnergy(j, 15)) return R(`⚡ Need 15 energy (have ${j.energy}).`);
    const [stat, label] = PREY[sub];
    const kills = n.soul.prey[sub] || 0;
    const resist = Math.pow(0.75, kills); // same prey teaches less every time
    const essence = Math.max(1, Math.round((10 + j.realm * 4) * resist));
    n.soul.prey[sub] = kills + 1; n.soul.essence += essence;
    let extra = '';
    if (kills === 0) { const tech = `${label} Technique`; n.soul.techniques.push(tech); extra = `\n🗝️ *First kill — technique awakened: ${tech}* (skills evolve by theme, never generic XP)`; }
    if (n.soul.essence >= 100) { n.soul.essence -= 100; n.soul.orbs++; extra += '\n🔮 Soul overflow condensed into a *treasure orb* (.soulhunt orb).'; }
    if (ctx.peace.rng() < 0.12) { n.soul.scrolls.push(label + ' Scroll'); extra += `\n📜 Skill scroll dropped: ${label} Scroll.`; }
    j.stats[stat] += essence >= 8 ? 1 : 0;
    gainQi(ctx.u, essence * 2);
    return R(`🔮 *${label} slain.* Soul essence +${essence} (resistance ×${resist.toFixed(2)} after ${kills} prior — vary your hunting)${essence >= 8 ? ` · ${stat.toUpperCase()} +1` : ''} · essence bank ${n.soul.essence}/100${extra}`,
      ['.soulhunt', '.soulhunt serpent']);
  }
  if (sub === 'orb') {
    if (n.soul.orbs <= 0) return R('No treasure orbs. Overflow essence (100) condenses into one.');
    n.soul.orbs--; j.stones += 40; j.crystals += 1;
    return R(`🔮 Treasure orb cracked: +40 spirit stones, +1 crystal. Orbs left ${n.soul.orbs}.`);
  }
  return R(`🔮 *SOUL ESSENCE* bank ${n.soul.essence}/100 · orbs ${n.soul.orbs} · scrolls ${n.soul.scrolls.join(', ') || 'none'}\nTechniques: ${n.soul.techniques.join(' · ') || 'first kills awaken them'}\nHunt varied prey (same-prey resistance): ` +
    Object.entries(PREY).map(([id, [stat, label]]) => `.soulhunt ${id} (${label}, +${stat.toUpperCase()}, kills ${n.soul.prey[id] || 0})`).join('\n'),
    ['.soulhunt wolf', '.soulhunt orb']);
}, ['soulessence', 'prey']);

// ── Elder non-intervention law ───────────────────────────────────────────
cmd('elderlaw', 'Non-intervention: elders may not strike juniors — scheme via proxies', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  const t = ctx.mentions[0] ? ctx.peace.user(ctx.mentions[0]) : null;
  if (sub === 'proxy') {
    if (!t) return R('Usage: .elderlaw proxy @user — elders scheme through juniors, never strike directly');
    if (ctx.u.wallet < 100000) return R('Proxy schemes cost ₦100,000 in intermediaries.');
    ctx.u.wallet -= 100000; j.chaos += 1;
    const tn = ensureNovel(t); tn.fame = Math.max(0, tn.fame - 2);
    return R(`♟️ A junior of a junior spreads the rumour. ${t.name} fame -2, your chaos +1, your hands clean. The law is satisfied; the Jianghu is not fooled.`);
  }
  if (t) {
    const tj = ensureJ(t), gap = j.realm - tj.realm;
    if (gap >= 2) {
      n.elderWarnings++;
      return R(`⚖️🚫 *NON-INTERVENTION LAW* — you (${REALMS[j.realm]}) may not strike ${t.name} (${REALMS[tj.realm]}), ${gap} realms below. Ancestors who break it are erased from the records. Warning ${n.elderWarnings}. Scheme instead: .elderlaw proxy @user`);
    }
    return R(`⚖️ Realm gap ${gap} — within the law. Duel honourably: .duel @user`);
  }
  return R(`⚖️ *ELDER NON-INTERVENTION LAW*\nElders two+ realms above a junior may not strike them directly — punishment is record-erasure. They scheme through proxies, disciples, rumours.\nCheck: .elderlaw @user · scheme: .elderlaw proxy @user (₦100k) · your warnings ${n.elderWarnings}`,
    ['.elderlaw proxy']);
});

// ── Manual economy: learn / convert / sell / donate to sect library ──────
cmd('manual', 'Ability manuals: learn, convert to XP, sell, donate to library', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx);
  const sub = (ctx.args[0] || '').toLowerCase(), id = (ctx.args[1] || '').toLowerCase();
  if (sub === 'library') {
    const rows = Object.entries(w.library).map(([k, v]) => `${k} ×${v}`).join(' · ') || 'empty shelves';
    return R(`📚 *SECT LIBRARY* — donated manuals: ${rows}\nBorrow: .manual borrow <ability> · donate: .manual donate <ability>`);
  }
  if (!id || !(j.books[id] > 0) && sub !== 'borrow') return R('Usage: .manual learn|convert|sell|donate|borrow <ability> — books held: ' +
    (Object.entries(j.books).filter(([, v]) => v > 0).map(([k, v]) => `${k}×${v}`).join(', ') || 'none (.ability book <id>)'));
  if (sub === 'borrow') {
    if (!(w.library[id] > 0)) return R(`No ${id} manual in the library. Donate one and be remembered.`);
    w.library[id]--; j.books[id] = (j.books[id] || 0) + 1; j.abilities[id] ??= { level: 1, sub: 1 };
    return R(`📚 Borrowed the ${id} manual from the sect library. Train: .ability train ${id}. Return by donating when done.`);
  }
  j.books[id]--;
  if (sub === 'learn') { j.abilities[id] ??= { level: 1, sub: 1 }; j.abilities[id].sub = Math.min(8, j.abilities[id].sub + 1);
    return R(`📘 Manual absorbed: ${id} ability Lv${j.abilities[id].level}.${j.abilities[id].sub}.`); }
  if (sub === 'convert') { gainQi(ctx.u, 120); return R(`📘→✨ Manual converted to qi: +120. Knowledge burned for power.`); }
  if (sub === 'sell') { ctx.u.wallet += 80000; return R(`📘 Manual sold for ${fmt(80000)}. Someone else's breakthrough, your caravan fund.`); }
  if (sub === 'donate') { w.library[id] = (w.library[id] || 0) + 1; n.libraryDonated++; j.contribution += 30; n.fame += 2;
    return R(`📚 Donated the ${id} manual to the sect library. +30 contribution, fame +2. Juniors will speak your name.`); }
  j.books[id]++;
  return R('Usage: .manual learn|convert|sell|donate|borrow <ability> · .manual library');
}, ['library', 'books']);

// ── Unique-donor blood (vampire) + weakness mitigation ───────────────────
const BLOOD_TYPES = { human: ['cha', 'Human'], beast: ['str', 'Beast'], noble: ['int', 'Noble'], dragon: ['vit', 'Dragon'], moon: ['agi', 'Moon-blessed'] };
cmd('bloodbank', 'Blood types: unique donors grant permanent stats, repeats only heal', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (BLOOD_TYPES[sub]) {
    const [stat, label] = BLOOD_TYPES[sub];
    const first = !n.donors[sub];
    n.donors[sub] = (n.donors[sub] || 0) + 1;
    j.blood = Math.min(100, j.blood + 40);
    n.hunger = Math.min(100, n.hunger + 20);
    if (first) { j.stats[stat] += 2; n.weakness = Math.max(0, n.weakness - 15);
      return R(`🧛🩸 *${label} blood — first taste.* ${stat.toUpperCase()} +2 permanent, weakness mitigates to ${n.weakness}% (it fades, never vanishes). Blood ${j.blood}.`, ['.bloodbank']); }
    return R(`🧛 ${label} blood again: heals and refills (blood ${j.blood}) — permanent gains come only from unique donors. Hunt new types.`, ['.bloodbank']);
  }
  return R(`🧛 *BLOOD BANK* — blood ${j.blood}/100 · weakness ${n.weakness}%\n` +
    Object.entries(BLOOD_TYPES).map(([id, [stat, label]]) =>
      `${n.donors[id] ? '✅' : '▫️'} .bloodbank ${id} — ${label} (+${stat.toUpperCase()} first time, tasted ×${n.donors[id] || 0})`).join('\n'),
    ['.bloodbank noble', '.bloodbank dragon']);
}, ['drinkblood']);

// ── Qi stages: circulation → infusion → projection ───────────────────────
cmd('qistage', 'Qi stages: internal circulation, weapon infusion, external projection', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u);
  const stages = ['Internal Circulation', 'Weapon Infusion', 'External Projection'];
  if ((ctx.args[0] || '').toLowerCase() === 'train') {
    if (n.qiStage >= 2) return R('☯️ External Projection mastered. Qi leaves the body and obeys.');
    const needRealm = n.qiStage; // infusion at Qi Condensation, projection at Foundation
    if (j.realm < needRealm) return R(`*${stages[n.qiStage + 1]}* needs ${REALMS[needRealm]} (you ${REALMS[j.realm]}).`);
    if (j.stones < 30) return R('Training costs 30 spirit stones.');
    j.stones -= 30; n.qiStage++; j.aura += 1;
    return R(`☯️⚡ *QI STAGE — ${stages[n.qiStage]}!* Aura +1, power ${jPower(ctx.u)}. ${n.qiStage === 1 ? 'Qi coats your weapon.' : 'Qi strikes at range now.'}`, ['.qistage', '.duel']);
  }
  return R(`☯️ *QI STAGES* — yours: *${stages[n.qiStage]}*\nInternal Circulation → Weapon Infusion (Qi Condensation) → External Projection (Foundation)\nTrain: .qistage train (30 stones)`, ['.qistage train']);
});

// ── Pack rules, bond marks, chess grades (werewolf) ──────────────────────
cmd('packrules', 'Five pack rules, supernaturally enforced; bond marks for promises', ctx => {
  const n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'set') {
    const rule = ctx.args.slice(1).join(' ');
    if (!rule) return R('Usage: .packrules set <rule> — up to five, validated, enforced by the moon');
    if (n.packRules.length >= 5) return R('Five rules stand. The moon allows no sixth.');
    if (/kill|steal from pack/i.test(rule)) return R('🚫 Rule rejected by validation: pack law cannot command pack-harm.');
    n.packRules.push(rule);
    return R(`🐺📜 Pack rule ${n.packRules.length}/5 carved: *${rule}*. Break it and the bond knows.`, ['.packrules']);
  }
  if (sub === 'promise') {
    const t = ctx.mentions[0] ? ctx.peace.user(ctx.mentions[0]) : null;
    const text = ctx.args.filter(a => !a.startsWith('@')).slice(1).join(' ');
    if (!t || !text) return R('Usage: .packrules promise @user <promise> — sincere promises leave a bond mark');
    n.bondMarks.push({ to: ctx.mentions[0], toName: t.name, text, broken: false });
    return R(`🐺✨ Bond mark seared: you promised ${t.name} — *${text}*. Break it (.packrules break) and it becomes their hunt quest.`);
  }
  if (sub === 'break') {
    const mark = n.bondMarks.find(m => !m.broken);
    if (!mark) return R('No unbroken bond marks.');
    mark.broken = true; ensureNovel(ctx.u).fame = Math.max(0, n.fame - 5);
    return R(`🐺💔 Bond broken: *${mark.text}* to ${mark.toName}. Fame -5. A hunt quest now exists with your name on it.`);
  }
  return R(`🐺 *PACK RULES* (${n.packRules.length}/5)\n${n.packRules.map((r, i) => `${i + 1}. ${r}`).join('\n') || 'None carved yet.'}\nBond marks: ${n.bondMarks.map(m => `${m.broken ? '💔' : '✨'} ${m.text} → ${m.toName}`).join(' · ') || 'none'}\n.packrules set <rule> · promise @user <text> · break`,
    ['.packrules set No hunting pack kin']);
});
cmd('chessgrade', 'Chess grades Pawn→King gate authority and turning', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u);
  const grades = ['Pawn', 'Knight', 'Bishop', 'Rook', 'Queen', 'King'];
  if ((ctx.args[0] || '').toLowerCase() === 'promote') {
    const cur = grades.indexOf(n.chess);
    if (cur >= grades.length - 1) return R('♟️👑 King. The pack kneels.');
    const cost = (cur + 1) * 10;
    if (n.pawnPts < cost) return R(`Promotion to ${grades[cur + 1]} needs ${cost} pawn points (you ${n.pawnPts}). Earn via .chessgrade earn — self vs pack spending is the choice.`);
    n.pawnPts -= cost; n.chess = grades[cur + 1]; j.rep += 2;
    return R(`♟️⬆️ *${n.chess}!* Authority grows: turning others unlocks at Knight, pack commands at Rook. Rep +2.`, ['.chessgrade']);
  }
  if ((ctx.args[0] || '').toLowerCase() === 'earn') {
    if (!spendEnergy(j, 15)) return R(`⚡ Need 15 energy (have ${j.energy}).`);
    const pts = 4 + Math.floor(ctx.peace.rng() * 5);
    n.pawnPts += pts;
    return R(`♟️ Pack service done: +${pts} pawn points (${n.pawnPts}). Spend on self (promote) or pack — choose like an alpha.`, ['.chessgrade promote']);
  }
  return R(`♟️ *CHESS GRADE — ${n.chess}* · pawn points ${n.pawnPts}\nPawn → Knight → Bishop → Rook → Queen → King. Grades gate authority and turning.\n.chessgrade earn · .chessgrade promote`, ['.chessgrade earn']);
}, ['chess']);

// ── Companion contracts (no party slot) + recipe crafting + knights ──────
cmd('companion', 'Companion contracts: bond 5, never eats a party slot', ctx => {
  const n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'contract') {
    const t = ctx.mentions[0] ? ctx.peace.user(ctx.mentions[0]) : null;
    if (!t) return R('Usage: .companion contract @user (bond Lv5: .fame bond @user)');
    if ((n.bond[ctx.mentions[0]] || 0) < 5) return R(`Bond with ${t.name} is Lv${n.bond[ctx.mentions[0]] || 0}/5. Grow it: .fame bond @user`);
    if (n.companions.includes(ctx.mentions[0])) return R(`${t.name} already rides with you.`);
    n.companions.push(ctx.mentions[0]);
    return R(`🤝🐾 *Companion contract sealed with ${t.name}.* They fight beside you and never eat a party slot. Companions: ${n.companions.length}`, ['.companion']);
  }
  return R(`🐾 *COMPANIONS* (${n.companions.length}) — contract at bond Lv5, no party slot used\n${n.companions.map(id => ctx.peace.user(id)?.name || id).join(' · ') || 'None yet.'}\n.companion contract @user`, ['.fame bond']);
});
const RECIPES = {
  fangblade: ['Fang Blade (beast weapon)', 15, j => { j.weapon = { name: 'Fang Blade', power: 140 + j.realm * 40, tier: 3, beast: true }; }],
  scalemail: ['Scale Mail (beast armour)', 15, j => { j.armor = { name: 'Scale Mail', power: 110 + j.realm * 35, tier: 3, beast: true }; }],
  corepill: ['Core Pill ×2', 10, j => { j.pills += 2; }],
};
cmd('recipe', 'Recipe crafting: specific beast cores unlock specific gear', ctx => {
  const j = ensureJ(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (RECIPES[sub]) {
    const [label, cores, fx] = RECIPES[sub];
    if (j.cores < cores) return R(`*${label}* recipe needs ${cores} monster cores (have ${j.cores}). Specific cores, specific gear — no generic crafting.`);
    j.cores -= cores; fx(j);
    return R(`⚒️🧪 *${label} crafted* from ${cores} cores. Power ${jPower(ctx.u)}. (Combat gear — breakthrough still belongs to the body.)`, ['.recipe', '.duel']);
  }
  return R(`📜 *RECIPES* — cores ${j.cores}\n` + Object.entries(RECIPES).map(([id, [label, cores]]) =>
    `.recipe ${id} — ${label} · ${cores} cores`).join('\n'), ['.recipe fangblade']);
}, ['recipes', 'craftrecipe']);
cmd('knights', 'Two knights per leader, capped by rank (families)', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'appoint') {
    const t = ctx.mentions[0] ? ctx.peace.user(ctx.mentions[0]) : null;
    if (!t) return R('Usage: .knights appoint @user');
    if (n.knights.length >= 2) return R('⚔️ Two knights per leader — the old families allow no third. Dismiss one first: .knights dismiss @user');
    if (n.knights.includes(ctx.mentions[0])) return R(`${t.name} already kneels as your knight.`);
    n.knights.push(ctx.mentions[0]);
    const tj = ensureJ(t); tj.knightOf = ctx.u.name; tj.rep += 2;
    return R(`⚔️ *${t.name}* appointed knight (${n.knights.length}/2). Blood-bound retainers are capped by rank, not wealth.`, ['.knights']);
  }
  if (sub === 'dismiss') {
    n.knights = n.knights.filter(id => id !== ctx.mentions[0]);
    return R(`⚔️ Knight dismissed. (${n.knights.length}/2)`);
  }
  return R(`⚔️ *KNIGHTS* (${n.knights.length}/2)${j.family ? ` of ${j.family}` : ''}\n${n.knights.map(id => ctx.peace.user(id)?.name || id).join(' · ') || 'None appointed.'}\n.knights appoint @user · dismiss @user`, ['.family']);
});

// ── Death odds table, softened: cripple → constitution damage + cure ─────
export function deathRoll(rng) {
  const r = rng();
  if (r < 0.70) return 'nothing';
  if (r < 0.90) return 'qi';
  if (r < 0.98) return 'realm';
  return 'cripple';
}
cmd('deathodds', 'Death penalty odds + cure quest for crippled constitution', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u);
  if ((ctx.args[0] || '').toLowerCase() === 'cure') {
    if (!n.crippled) return R('Your constitution is whole. No cure needed.');
    if (j.mats.herbs < 10 || j.stones < 50) return R(`Cure quest needs 10 herbs + 50 stones (have ${j.mats.herbs}/${j.stones}). A healer, a furnace, a second chance.`);
    j.mats.herbs -= 10; j.stones -= 50; n.crippled = false;
    return R('🪷 *Constitution cured.* Meridians re-knit. Death took its price and gave you back.');
  }
  return R(`💀 *DEATH ODDS* — deaths so far ${j.deaths}${n.crippled ? ' · ⚠️ CRIPPLED constitution (.deathodds cure)' : ''}\n70% nothing · 20% qi scattered · 8% stage loss · 2% crippled (constitution damage + cure quest, never permanent ruin)\nThe novels are crueller. The Jianghu wants you back.`,
    ['.deathodds cure', '.explore']);
});


// ── Wave 2: remaining mined novel mechanics, composed ────────────────────
// Settlement citizen tiers, eight higher factions, world evolution, branch
// evolutions, choose-one major quests, stat caps, weak-prey EXP law, guild
// tags, dual qi/mana, beast crystals+pet, beast-human lines, curse-loyalty,
// trait-stealing physique, first ascension gate, graded pills, star-chase,
// territory spirit tree. VIP dormant, gear combat-only, body levels.
const capStat = (j, stat, delta) => { // every wave-2 stat gain obeys the vessel cap
  const before = j.stats[stat];
  j.stats[stat] = Math.min(statCapFor(j), before + delta);
  return j.stats[stat] - before;
};

// ── Settlement citizen tiers ─────────────────────────────────────────────
const CITIZEN_TIERS = [
  ['Visitor', 0, 0], ['Resident', 20, 20000], ['Citizen', 60, 60000],
  ['Elder Citizen', 140, 150000], ['Founding Citizen', 300, 400000],
];
export const citizenTier = pts => CITIZEN_TIERS.reduce((acc, t, i) => (pts >= t[1] ? i : acc), 0);
cmd('settlement', 'Settlement citizen tiers: serve, rise, draw citizen stipend', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  const region = REGIONS[j.region].name;
  if (sub === 'serve') {
    if (!spendEnergy(j, 15)) return R(`⚡ Need 15 energy (have ${j.energy}).`);
    const deeds = ['repaired the settlement wall', 'escorted grain carts through bandit country',
      'taught street kids their first breathing form', 'cleared the well of spirit leeches',
      'stood night watch while the town slept'];
    const w = world(ctx), scar = tideScarLevel(w, j.region);
    const rawPts = 6 + Math.floor(ctx.peace.rng() * 8) + Math.floor(n.fame / 25);
    let pts = scar ? Math.max(1, Math.floor(rawPts / 2)) : rawPts; // tide-scarred land pays half service
    const decree = decreeActive(w, j.region);
    if (decree?.id === 'festival') pts = Math.round(pts * 1.5);
    if (decree?.id === 'tax') pts = Math.max(1, Math.round(pts * 0.75));
    const before = citizenTier(n.citizen.lifetime);
    n.citizen.pts += pts; n.citizen.lifetime += pts; n.citizen.tier = citizenTier(n.citizen.lifetime);
    const shrine = effectiveBuilding(w, j.region, 'shrine');
    j.rep += 1; gainQi(ctx.u, 12 + shrine * 5);
    return R(`🏘️ You ${deeds[Math.floor(ctx.peace.rng() * deeds.length)]} in ${region}. Citizen points +${pts}${scar ? ` (tide-scarred Lv${scar}: service halved — cleanse: .tideboss cleanse)` : ''}${decree ? ` (${DECREES[decree.id][0]} ${DECREES[decree.id][1]} in force)` : ''} (spendable ${n.citizen.pts}, lifetime ${n.citizen.lifetime}) · rep +1 · +${12 + shrine * 5} qi${shrine ? ` (shrine Lv${shrine})` : ''}.` +
      (n.citizen.tier > before ? `\n⬆️ *Citizen tier up: ${CITIZEN_TIERS[n.citizen.tier][0]}!* Stipend ${fmt(CITIZEN_TIERS[n.citizen.tier][2])}/day — .settlement claim` : ''),
      ['.settlement', '.settlement claim']);
  }
  if (sub === 'claim') {
    const w = world(ctx), tier = citizenTier(n.citizen.lifetime);
    const market = effectiveBuilding(w, j.region, 'market');
    const mayor = w.mayors[j.region]?.mayor ? 0.1 : 0; // an elected mayor keeps the coffers honest
    const decree = decreeActive(w, j.region);
    const decreeBonus = decree?.id === 'marketday' ? 0.15 : decree?.id === 'tax' ? 0.05 : 0;
    const stipend = Math.round(CITIZEN_TIERS[tier][2] * (1 + market * 0.1 + mayor + decreeBonus));
    if (!stipend) return R('Visitors draw no stipend. Serve the settlement: .settlement serve (Resident at 20 pts).');
    if (Date.now() - n.citizen.claimedAt < DAY && n.citizen.claimedAt)
      return R(`Citizen stipend already drawn today (${CITIZEN_TIERS[tier][0]}). Tomorrow, citizen.`);
    n.citizen.claimedAt = Date.now(); ctx.u.wallet += stipend;
    const stones = tier * 5; j.stones += stones;
    // Wave 6: a tax decree's levy also feeds the decree treasury
    // (.mayorlaw treasury) — the town coffers grow with every claim.
    // Wave 8: the levy is bracketed by citizen tier (.mayortax) unless
    // the mayor set a flat schedule; Citizen bracket = the old 5%.
    let treasuryNote = '';
    if (decree?.id === 'tax') {
      const schedule = w.taxSchedules?.[j.region];
      // Wave 9 tax bracket appeals (.taxappeal): relief halves the levy.
      const relief = n.taxReliefUntil > Date.now();
      const cut = relief ? Math.ceil(bracketTax(stipend, tier, schedule) / 2)
        : bracketTax(stipend, tier, schedule);
      n.lastTax = { amount: cut, tier, region: j.region, stipend,
        schedule: schedule || 'progressive', at: Date.now(), appealed: false };
      const t = (w.treasuries[j.region] ??= { balance: 0, ledger: [] });
      t.balance += cut;
      t.ledger.unshift(`🧾 Tax levy ${fmt(cut)} from ${ctx.u.name}'s stipend`);
      treasuryNote = ` Decree treasury +${fmt(cut)} (${Math.round(taxRateFor(tier, schedule) * 100)}% ${CITIZEN_TIERS[tier][0]} bracket — .mayortax${relief ? ', halved by tax-appeal relief — .taxappeal' : ''}; balance ${fmt(t.balance)} — .mayorlaw treasury). Appeal the bracket: .taxappeal appeal`;
    }
    return R(`🏘️💰 Citizen stipend (${CITIZEN_TIERS[tier][0]} of ${region}${market ? `, market Lv${market} +${market * 10}%` : ''}${mayor ? `, mayor ${w.mayors[j.region].mayorName} +10%` : ''}${decreeBonus ? `, ${DECREES[decree.id][1]} +${decreeBonus * 100}%` : ''}): +${fmt(stipend)}${stones ? ` · +${stones} stones` : ''}. The settlement feeds those who feed it.${treasuryNote}`, ['.settlement serve']);
  }
  const tier = citizenTier(n.citizen.lifetime);
  return R(`🏘️ *SETTLEMENT — ${region}* · you are *${CITIZEN_TIERS[tier][0]}* (${n.citizen.pts} spendable / ${n.citizen.lifetime} lifetime citizen pts)\n` +
    CITIZEN_TIERS.map(([label, need, pay], i) =>
      `${i <= tier ? '✅' : '▫️'} ${label} — ${need} pts${pay ? ` · stipend ${fmt(pay)}/day` : ''}`).join('\n') +
    `\nCitizen+ (60 lifetime) opens higher-faction pledges. Spend pts building: .settlementbuild · Serve: .settlement serve · draw: .settlement claim`,
    ['.settlement serve', '.settlement claim', '.settlementbuild']);
}, ['citizen', 'township']);

// ── Eight higher factions (above sects; exclusive pledge) ────────────────
const HIGHER_FACTIONS = {
  courtremnant: ['🏛️', 'Heavenly Court Remnant', 'wil', 'Old heaven, fallen banners, law above sects.'],
  dragonpalace: ['🐉', 'Dragon Palace', 'vit', 'Sea dragons who remember when qi was young.'],
  phoenixroost: ['🐦‍🔥', 'Phoenix Roost', 'luck', 'Rebirth cult; death is a revolving door.'],
  voidtower: ['🗼', 'Void Tower', 'int', 'Scholars who stare into the void professionally.'],
  beastthrone: ['🦁', 'Beast Throne', 'str', 'Beast kings and the humans they tolerate.'],
  moonshrine: ['🌙', 'Moon Shrine', 'agi', 'Moon-blessed assassins and healers, same knives.'],
  starforge: ['⭐', 'Starforge Alliance', 'per', 'Smiths who hammer fallen stars into artifacts.'],
  abysscourt: ['🕳️', 'Abyss Court', 'cha', 'The drowned dynasty, still holding court below.'],
};
const HIGHER_RANKS = ['Pledger', 'Acolyte', 'Envoy', 'Warden', 'Heir'];
cmd('higherfaction', 'Eight higher factions above the sects: pledge, tribute, rank', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'pledge') {
    const id = (ctx.args[1] || '').toLowerCase();
    if (!HIGHER_FACTIONS[id]) return R('Usage: .higherfaction pledge <' + Object.keys(HIGHER_FACTIONS).join('|') + '>');
    if (n.higher.faction === id) return R(`Already pledged to ${HIGHER_FACTIONS[id][1]}.`);
    const qualified = citizenTier(n.citizen.lifetime) >= 2 || j.realm >= 2 || n.fame >= 30;
    if (!qualified) return R('Higher factions do not take nobodies: need Citizen tier (.settlement), Foundation realm, or fame 30 (.fame). Your sect is the ladder; this is the roof.');
    if (n.higher.faction) { // switching costs standing
      if (j.rep < 5) return R(`Breaking your pledge to ${HIGHER_FACTIONS[n.higher.faction][1]} costs 5 rep (you ${j.rep}). They remember oath-breakers.`);
      j.rep -= 5; n.higher.merit = 0; n.higher.rank = 0;
    }
    n.higher.faction = id;
    return R(`${HIGHER_FACTIONS[id][0]} *Pledged to the ${HIGHER_FACTIONS[id][1]}* — a power above sects. ${HIGHER_FACTIONS[id][3]}\nTribute cores/stones to rank up: .higherfaction tribute cores 10`, ['.higherfaction', '.higherfaction tribute cores 10']);
  }
  if (sub === 'tribute') {
    if (!n.higher.faction) return R('Pledge first: .higherfaction pledge <id>');
    const kind = (ctx.args[1] || '').toLowerCase(), qty = Math.max(1, parseInt(ctx.args[2]) || 1);
    if (!['cores', 'stones'].includes(kind)) return R('Usage: .higherfaction tribute cores|stones <qty>');
    if (j[kind] < qty) return R(`You hold ${j[kind]} ${kind}.`);
    j[kind] -= qty;
    const merit = qty * (kind === 'cores' ? 2 : 1);
    n.higher.merit += merit;
    const rank = Math.min(HIGHER_RANKS.length - 1, Math.floor(Math.sqrt(n.higher.merit / 40)));
    const up = rank > n.higher.rank; n.higher.rank = rank;
    let boon = '';
    if (up) { const stat = HIGHER_FACTIONS[n.higher.faction][2]; const got = capStat(j, stat, 2);
      gainQi(ctx.u, 80 * rank); boon = `\n⬆️ *${HIGHER_RANKS[rank]} of the ${HIGHER_FACTIONS[n.higher.faction][1]}!* Boon: ${stat.toUpperCase()} +${got} (vessel-capped), +${80 * rank} qi.`; }
    return R(`${HIGHER_FACTIONS[n.higher.faction][0]} Tribute accepted: ${qty} ${kind} → +${merit} faction merit (${n.higher.merit}) · rank ${HIGHER_RANKS[n.higher.rank]}.${boon}`, ['.higherfaction']);
  }
  return R(`👑 *EIGHT HIGHER FACTIONS* — powers above sects, one pledge only\n` +
    Object.entries(HIGHER_FACTIONS).map(([id, [icon, label, stat, desc]]) =>
      `${n.higher.faction === id ? '✅' : '▫️'} ${icon} ${label} (.higherfaction pledge ${id}) — boon +${stat.toUpperCase()}. ${desc}`).join('\n') +
    `\nYours: ${n.higher.faction ? `${HIGHER_FACTIONS[n.higher.faction][1]} · ${HIGHER_RANKS[n.higher.rank]} · merit ${n.higher.merit}` : 'none (need Citizen/Foundation/fame 30)'}\nTribute: .higherfaction tribute cores|stones <qty>`,
    ['.higherfaction pledge dragonpalace', '.settlement']);
}, ['higherfactions', 'ascendantfaction']);

// ── World evolution stages (shared world qi pool) ────────────────────────
const WORLD_STAGES = [
  ['Dormant Qi', 0, 'Qi is thin. Cultivation is uphill.'],
  ['Qi Awakening', 200, 'Spirit veins stir; explore loot thickens.'],
  ['Veins Open', 600, 'Beasts grow bold and rich in cores.'],
  ['Spirit Tide', 1500, 'Pills purify easier; trees fruit heavy.'],
  ['Ascendant World', 3500, 'The world gate hums. Heaven is close.'],
];
export const worldStage = worldQi => WORLD_STAGES.reduce((acc, s, i) => (worldQi >= s[1] ? i : acc), 0);
cmd('worldevo', 'World evolution stages: feed the world qi, the world evolves', ctx => {
  const j = ensureJ(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'feed') {
    const kind = (ctx.args[1] || '').toLowerCase(), qty = Math.max(1, parseInt(ctx.args[2]) || 1);
    if (!['cores', 'stones'].includes(kind)) return R('Usage: .worldevo feed cores|stones <qty> — your surplus becomes world qi');
    if (j[kind] < qty) return R(`You hold ${j[kind]} ${kind}.`);
    const before = worldStage(w.worldQi);
    j[kind] -= qty; w.worldQi += qty * (kind === 'cores' ? 3 : 2);
    const stage = worldStage(w.worldQi);
    const back = Math.round(qty * (2 + stage)); gainQi(ctx.u, back); // evolved world returns more
    if (stage > before) w.chronicle2.unshift(`🌍 World evolved: ${WORLD_STAGES[stage][0]} (fed by ${ctx.u.name})`);
    return R(`🌍 Fed ${qty} ${kind} into the spirit veins. World qi ${w.worldQi} — stage *${WORLD_STAGES[stage][0]}*. The world breathes back: +${back} qi.` +
      (stage > before ? `\n🌍⬆️ *WORLD EVOLUTION — ${WORLD_STAGES[stage][0]}!* ${WORLD_STAGES[stage][2]} Everyone cultivates in the world you fed.` : ''),
      ['.worldevo', '.cultivate']);
  }
  const stage = worldStage(w.worldQi);
  return R(`🌍 *WORLD EVOLUTION — ${WORLD_STAGES[stage][0]}* (world qi ${w.worldQi})\n` +
    WORLD_STAGES.map(([label, need, desc], i) =>
      `${i <= stage ? '✅' : '▫️'} ${label} — ${need} world qi. ${desc}`).join('\n') +
    `\nWorld gate: ${w.gateOpen ? `OPEN (first ascendant ${w.firstAscendant})` : 'sealed — first ascension opens it (.ascension)'}` +
    (w.chronicle2.length ? `\n📜 ${w.chronicle2.slice(0, 3).join('\n📜 ')}` : '') +
    `\nFeed it: .worldevo feed cores|stones <qty>`,
    ['.worldevo feed cores 10', '.ascension']);
}, ['worldevolution', 'worldstage']);

// ── Branch evolutions with costs (tree, not a ladder) ────────────────────
const BRANCHES = {
  vampire: { shadow: ['Shadow Sovereign', 'agi'], blood: ['Blood Tyrant', 'str'] },
  werewolf: { alpha: ['Alpha of Alphas', 'cha'], lone: ['Lone Moon Wolf', 'agi'] },
  dragon: { flame: ['Flame Dragon', 'str'], storm: ['Storm Dragon', 'int'] },
  warlock: { soul: ['Soul Sovereign Path', 'wil'], curse: ['Curse Archmage Path', 'int'] },
};
cmd('branchevolve', 'Branch evolutions: choose your evolution tree branch, pay its cost', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (!j.system) return R('Choose a system first: .system — branches grow from its evolutions.');
  const tree = BRANCHES[j.system];
  const tier = j.evolution; // branch chosen per evolution tier
  if (tree[sub]) {
    if (n.branches[tier]) return R(`Tier ${tier} branch already chosen: *${tree[n.branches[tier]][0]}*. Branches do not re-grow — the next evolution tier branches again.`);
    const cores = 20 + tier * 20, crystals = 1 + tier;
    if (j.cores < cores || j.crystals < crystals)
      return R(`Branch *${tree[sub][0]}* costs ${cores} cores + ${crystals} crystals (have ${j.cores}/${j.crystals}). Hunt: .contracts .soulhunt · crystals: .trial .crystalshop`);
    j.cores -= cores; j.crystals -= crystals; n.branches[tier] = sub;
    const got = capStat(j, tree[sub][1], 3 + tier * 2);
    j.aura += 1;
    return R(`🌿🧬 *BRANCH EVOLUTION — ${tree[sub][0]}* (tier ${tier}, ${SYSTEMS[j.system].evolutions[tier]})!\n${tree[sub][1].toUpperCase()} +${got} (vessel cap ${statCapFor(j)}), aura +1, power ${jPower(ctx.u)}. The other branch is closed at this tier — that is what a branch means.`,
      ['.branchevolve', '.system', '.statcap']);
  }
  return R(`🌿 *BRANCH EVOLUTIONS* — ${SYSTEMS[j.system].name}, evolution tier ${tier} (${SYSTEMS[j.system].evolutions[tier]})\n` +
    Object.entries(tree).map(([id, [label, stat]]) =>
      `${n.branches[tier] === id ? '✅' : '▫️'} .branchevolve ${id} — ${label} (+${stat.toUpperCase()}) · cost ${20 + tier * 20} cores + ${1 + tier} crystals`).join('\n') +
    `\nChosen branches: ${Object.entries(n.branches).map(([t, b]) => `tier ${t}: ${tree[b]?.[0] || b}`).join(' · ') || 'none'} · evolve tiers: .evolve`,
    Object.keys(tree).map(id => `.branchevolve ${id}`));
}, ['branch', 'evolutionbranch']);

// ── Choose-one major quest rewards ───────────────────────────────────────
const MAJOR_REWARDS = {
  qi: ['🌊 Flood of Qi', j => gainQi(j._u, 300 + j.realm * 150), 'qi scaled by realm'],
  vessel: ['🧬 Vessel Tempering', j => { capStat(j, 'vit', 3); capStat(j, 'wil', 3); }, 'VIT+3 WIL+3 (capped)'],
  vault: ['💎 Crystal Vault', j => { j.crystals += 4; j.stones += 80; }, '+4 crystals, +80 stones'],
  manual: ['📘 Heaven Manual', j => { j.books.shadow = (j.books.shadow || 0) + 1; j.shadowPts += 3; }, 'shadow manual + 3 shadow pts'],
};
cmd('majorquest', 'Major quest: three rewards offered, choose ONE, forfeit the rest', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'start') {
    if (n.majorQuest) return R('A major quest already waits on your choice: .majorquest');
    if (n.majorClaimedRealm >= j.realm)
      return R(`This realm's major quest is claimed. Break through (${REALMS[j.realm]} → next) and heaven offers again. Choose-one means the forfeits stay forfeited.`);
    if (!spendEnergy(j, 25)) return R(`⚡ Need 25 energy (have ${j.energy}).`);
    n.majorQuest = { realm: j.realm, at: Date.now() };
    return R(`⚖️ *MAJOR QUEST COMPLETE* — the trial is done, the choice is the test.\nThree rewards. *Choose ONE.* The other two burn.\n` +
      Object.entries(MAJOR_REWARDS).map(([id, [label, , desc]]) => `.majorquest choose ${id} — ${label}: ${desc}`).join('\n'),
      Object.keys(MAJOR_REWARDS).map(id => `.majorquest choose ${id}`));
  }
  if (sub === 'choose') {
    const id = (ctx.args[1] || '').toLowerCase();
    if (!n.majorQuest) return R('No major quest awaiting choice. .majorquest start (25 energy, once per realm)');
    if (!MAJOR_REWARDS[id]) return R('Usage: .majorquest choose <' + Object.keys(MAJOR_REWARDS).join('|') + '>');
    j._u = ctx.u; MAJOR_REWARDS[id][1](j); delete j._u;
    n.majorClaimedRealm = n.majorQuest.realm; n.majorQuest = null; n.fame += 4;
    const forfeited = Object.keys(MAJOR_REWARDS).filter(k => k !== id).map(k => MAJOR_REWARDS[k][0]).join(', ');
    return R(`⚖️✨ *Chosen: ${MAJOR_REWARDS[id][0]}* (${MAJOR_REWARDS[id][2]}). Fame +4.\n🔥 Forfeited forever at this realm: ${forfeited}. No take-backs — that is the quest.`, ['.majorquest', '.ladders']);
  }
  return R(`⚖️ *MAJOR QUEST* — once per realm, three rewards, choose one\n${n.majorQuest ? 'Awaiting your choice:\n' + Object.entries(MAJOR_REWARDS).map(([id, [label, , desc]]) => `.majorquest choose ${id} — ${label}: ${desc}`).join('\n') : n.majorClaimedRealm >= j.realm ? `Claimed at ${REALMS[j.realm]}. Next offer after breakthrough.` : 'Ready: .majorquest start (25 energy)'}`,
    ['.majorquest start']);
}, ['majorreward', 'chooseone']);

// ── Stat caps by evolution ───────────────────────────────────────────────
cmd('statcap', 'Stat caps by evolution: the vessel limits every stat', ctx => {
  const j = ensureJ(ctx.u);
  const cap = statCapFor(j);
  const rows = Object.entries(j.stats).map(([k, v]) =>
    `${v >= cap ? '🧱' : '▫️'} ${k.toUpperCase()} ${v}/${cap}${v >= cap ? ' CAPPED' : ''}`).join(' · ');
  return R(`🧬 *STAT CAPS* — evolution tier ${j.evolution}${j.system ? ` (${SYSTEMS[j.system].evolutions[j.evolution]})` : ' (no system)'} · realm ${REALMS[j.realm]}\nCap per stat: *${cap}* ([25,50,80,120] by evolution + 5/realm). Gear never raises it; only evolving widens the vessel.\n${rows}\nStat points ${j.statPoints} — pour: .sysstats add <stat> (capped stats refuse) · widen: .evolve .branchevolve`,
    ['.evolve', '.branchevolve', '.sysstats']);
}, ['caps', 'vessel']);

// ── Weak opponents give no EXP after breakthrough ────────────────────────
cmd('huntlaw', 'Weak-prey law: foes 2+ realms below give no EXP after breakthrough', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u);
  const foeTier = parseInt(ctx.args[0]);
  if (Number.isInteger(foeTier) && foeTier >= 0) {
    const base = 40, got = expYield(j, foeTier, base);
    return R(`⚖️ Foe tier ${foeTier} (${REALMS[Math.min(foeTier, REALMS.length - 1)]}) vs you ${REALMS[j.realm]}: EXP yield ${got}/${base}.` +
      (got === 0 ? ' Weak prey — loot still drops, the body learns nothing. Hunt your realm or above.' : ' Worth hunting.'));
  }
  if ((ctx.args[0] || '').toLowerCase() === 'hunt') {
    const tier = Math.max(0, Math.min(REALMS.length - 1, parseInt(ctx.args[1]) || 0));
    if (!spendEnergy(j, 12)) return R(`⚡ Need 12 energy (have ${j.energy}).`);
    const base = 30 + tier * 25, got = expYield(j, tier, base);
    const cores = 1 + tier, cash = 20000 + tier * 15000;
    j.cores += cores; ctx.u.wallet += cash; gainQi(ctx.u, got); n.hunger = Math.min(100, n.hunger + 5);
    return R(`🏹 Hunted a tier-${tier} beast (${REALMS[tier]}-grade): +${cores} cores, +${fmt(cash)}, meat for the pot.` +
      (got ? ` +${got} qi — a worthy foe.` : ` +0 qi — *weak prey*: two+ realms below your breakthrough, the body learns nothing. Loot yes, EXP no.`),
      ['.huntlaw', '.contracts', '.explore']);
  }
  return R(`⚖️ *WEAK-PREY LAW* — after breakthrough, opponents 2+ realms below you give *no EXP/qi* (loot and cash still drop). Farming rabbits does not make a dragon.\nYou: ${REALMS[j.realm]} — prey below ${REALMS[Math.max(0, j.realm - 1)]} teaches nothing.\nCheck: .huntlaw <foeTier> · hunt: .huntlaw hunt <tier> · live in .explore/.mercenary too`,
    ['.huntlaw hunt ' + j.realm, '.contracts']);
}, ['weakprey', 'explaw']);

// ── Guild tags F–S lagging real power + potential-grade sash ─────────────
const GUILD_GRADES = [['F', 0], ['E', 150], ['D', 350], ['C', 700], ['B', 1200], ['A', 2000], ['S', 3500]];
export const guildGrade = power => GUILD_GRADES.reduce((acc, [g, need]) => (power >= need ? g : acc), 'F');
export const potentialGrade = (j, n) => {
  let score = j.realm * 220 + j.evolution * 350 + j.sysLevel * 25 + n.enlightenment * 4
    + (j.talent?.name === 'Ancient Bloodline' ? 900 : j.talent?.name === 'Heavenly Root' ? 550 : j.talent?.name === 'Mutant Cell' ? 400 : 0);
  return guildGrade(score);
};
cmd('guildtag', 'Guild tag F–S: assessed grade lags real power; potential sash tells truth', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  const real = guildGrade(bodyPower(ctx.u)); // body, not gear: tags grade the person
  const potential = potentialGrade(j, n);
  if (sub === 'assess') {
    if (ctx.u.wallet < 50000) return R(`Guild assessment costs ${fmt(50000)}. Wallet ${fmt(ctx.u.wallet)}.`);
    ctx.u.wallet -= 50000;
    const order = GUILD_GRADES.map(([g]) => g);
    const cur = n.guildTag ? order.indexOf(n.guildTag) : -1;
    // Failed assessment: the body no longer earns the paper it carries
    // (reincarnation, injury, a younger heir). The tag is DEMOTED one
    // grade and guild merit is docked — paper must match the body.
    if (cur > 0 && order.indexOf(real) < cur) {
      const demoted = order[cur - 1];
      n.guildTag = demoted; n.guildAssessedAt = Date.now(); n.guildDemotions++;
      const docked = Math.min(n.guildMerit, (cur + 1) * 10); n.guildMerit -= docked;
      return R(`🏷️📉 *FAILED ASSESSMENT — tag demoted ${order[cur]} → ${demoted}-rank.* Your body now fights at ${real}-rank; the guild does not honour paper the body cannot cash. Guild merit -${docked}, demotions ${n.guildDemotions}.\n🎗️ Potential sash: *${potential}-grade potential* — the sash still believes. Re-earn the grade: .guildboard · .guildtag assess`,
        ['.guildboard', '.guildtag assess']);
    }
    // Lagging by design: one assessment raises the tag at most one grade,
    // however far real power has run ahead. The guild trusts paper.
    const next = order[Math.min(order.indexOf(real), cur + 1)];
    n.guildTag = next; n.guildAssessedAt = Date.now();
    return R(`🏷️ *Guild assessment:* tag now *${next}-rank*${next !== real ? ` — but your body already fights at ${real}-rank. The tag lags; assess again to climb one more grade.` : ' — tag matches your real power. For now.'}\n🎗️ Potential sash: *${potential}-grade potential* (talent/realm/evolution/comprehension — the sash sees what the tag cannot).`,
      ['.guildtag', '.guildtag assess', '.ladders']);
  }
  return R(`🏷️ *GUILD TAG* — ${n.guildTag ? `*${n.guildTag}-rank* (assessed)` : 'unassessed'} · real body power ${bodyPower(ctx.u)} = ${real}-rank · 🎗️ potential sash *${potential}-grade*\n` +
    GUILD_GRADES.map(([g, need]) => `${g}:${need}`).join(' · ') +
    `\nTags lag real power by design (one grade per assessment) — veterans read the sash, novices read the tag. Gear does not move either.\nAssess: .guildtag assess (${fmt(50000)})`,
    ['.guildtag assess', '.ladders']);
}, ['guildrank', 'adventurertag']);

// ── Dual qi/mana incompatibility, dragon hybrid exception ────────────────
export const isDragonHybrid = (j, n) =>
  j.system === 'dragon' || n.branches?.[j.evolution] === 'flame' || n.branches?.[j.evolution] === 'storm'
  || j.talent?.name === 'Ancient Bloodline';
cmd('dualpath', 'Qi vs mana: incompatible pools, dragon hybrids alone fuse both', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  const hybrid = isDragonHybrid(j, n);
  if (sub === 'qi' || sub === 'mana') {
    if (n.dual.path && n.dual.path !== sub && !hybrid) {
      // Incompatibility is real: the other pool rejects you, with backlash.
      n.dual.backlash++; j.injury = (j.injury || 0) + 1;
      const scattered = Math.round(j.qi * 0.1); j.qi -= scattered;
      return R(`💥 *INCOMPATIBILITY BACKLASH* — your meridians are ${n.dual.path}-shaped; ${sub} tears through them. Injury +1, qi scattered -${scattered}, backlashes ${n.dual.backlash}.\nQi and mana do not mix — only a *dragon hybrid* (dragon system/branch/ancient bloodline) fuses both. Purge and switch: .dualpath purge (50 stones)`,
        ['.dualpath purge', '.dualpath']);
    }
    const fusing = hybrid && n.dual.path && n.dual.path !== sub && n.dual.path !== 'fusion';
    if (fusing) j.aura += 1;
    n.dual.path = hybrid && n.dual.path && n.dual.path !== sub ? 'fusion' : sub;
    if (sub === 'qi') { gainQi(ctx.u, 40); n.dual.qiPool += 40; }
    else { n.dual.manaPool += 40; j.blood = Math.min(100, j.blood + 20); }
    return R(`${sub === 'qi' ? '☯️ Qi circulates' : '🔮 Mana gathers'} — pool ${sub === 'qi' ? n.dual.qiPool : n.dual.manaPool}.` +
      (n.dual.path === 'fusion' ? '\n🐉 *DRAGON HYBRID FUSION* — qi and mana braid without tearing. You are the exception the novels whisper about. Aura +1.' : '') +
      (hybrid && n.dual.path !== 'fusion' ? '\n🐉 Dragon blood hums: you could hold the other pool too. Try .dualpath ' + (sub === 'qi' ? 'mana' : 'qi') : ''),
      ['.dualpath', '.cultivate']);
  }
  if (sub === 'purge') {
    if (!n.dual.path) return R('No pool shaped yet. .dualpath qi|mana');
    if (j.stones < 50) return R(`Purging your ${n.dual.path} meridians costs 50 stones (have ${j.stones}).`);
    j.stones -= 50; const old = n.dual.path;
    n.dual.path = null; n.dual.qiPool = 0; n.dual.manaPool = 0;
    return R(`🪷 Meridians purged of ${old}. Empty, aching, free. Choose again: .dualpath qi|mana`, ['.dualpath qi', '.dualpath mana']);
  }
  return R(`☯️🔮 *DUAL PATH* — shaped: *${n.dual.path || 'none'}* · qi pool ${n.dual.qiPool} · mana pool ${n.dual.manaPool} · backlashes ${n.dual.backlash}\nQi and mana are incompatible in one body — switching pools without purging causes backlash. *Dragon hybrids alone fuse both.*\nYou: ${hybrid ? '🐉 dragon hybrid — fusion open' : 'not a dragon hybrid (dragon system/branch or ancient bloodline)'}\n.dualpath qi · .dualpath mana · .dualpath purge (50 stones)`,
    ['.dualpath qi', '.dualpath mana']);
}, ['qimana', 'manapath']);

// ── Beast crystals: four sinks ───────────────────────────────────────────
cmd('beastcrystal', 'Beast crystals: hunt/convert, four sinks (pet/gear/pill/tree)', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'hunt') {
    if (!spendEnergy(j, 15)) return R(`⚡ Need 15 energy (have ${j.energy}).`);
    const tier = Math.max(0, Math.min(REALMS.length - 1, ctx.args[1] === undefined ? j.realm : (parseInt(ctx.args[1]) || 0)));
    const got = 1 + Math.floor(ctx.peace.rng() * 3) + Math.floor(tier / 3);
    n.beastCrystals += got;
    const qi = expYield(j, tier, 20 + tier * 15); gainQi(ctx.u, qi);
    return R(`💎 Hunted tier-${tier} crystal beasts: +${got} beast crystals (held ${n.beastCrystals})${qi ? ` · +${qi} qi` : ' · +0 qi (weak prey)'}. Four sinks wait: pet, gear, pill, tree.`, ['.beastcrystal', '.pet']);
  }
  if (sub === 'convert') {
    const qty = Math.max(1, parseInt(ctx.args[1]) || 1);
    if (j.cores < qty * 5) return R(`Converting needs 5 monster cores per beast crystal (have ${j.cores}).`);
    j.cores -= qty * 5; n.beastCrystals += qty;
    return R(`💎 ${qty * 5} cores condensed into ${qty} beast crystal(s). Held ${n.beastCrystals}.`, ['.beastcrystal']);
  }
  if (sub === 'sink') {
    const sink = (ctx.args[1] || '').toLowerCase();
    if (!['pet', 'gear', 'pill', 'tree'].includes(sink))
      return R('Four sinks: .beastcrystal sink pet|gear|pill|tree (1 crystal each)');
    if (n.beastCrystals < 1) return R('No beast crystals. .beastcrystal hunt · convert (5 cores)');
    if (sink === 'pet') {
      if (!n.pet) return R('No pet to feed. Adopt first: .pet adopt <name> — crystal kept.');
      n.beastCrystals--; n.pet.xp += 40;
      return R(`💎🐾 ${n.pet.name} crunches the crystal: pet XP +40 (${n.pet.xp}). Evolve branches: .pet evolve`, ['.pet']);
    }
    if (sink === 'gear') {
      if (!j.weapon && !j.armor) return R('No gear to infuse. Forge first: .forge weapon — crystal kept.');
      n.beastCrystals--;
      const item = j.weapon || j.armor; item.power += 15; item.beastInfused = (item.beastInfused || 0) + 1;
      return R(`💎⚔️ Crystal infused into ${item.name}: +15 combat power (now +${item.power}). Combat only — gear never moves breakthrough or stat caps.`, ['.beastcrystal']);
    }
    if (sink === 'pill') {
      if (!n.gradedPills.length) return R('No graded pill to purify. Brew: .pillforge brew — crystal kept.');
      n.beastCrystals--;
      const pill = n.gradedPills.sort((a, b) => b.purity - a.purity)[0];
      pill.purity = Math.min(100, pill.purity + 10);
      return R(`💎🧪 Crystal fire purifies your best pill: ${pill.tier} pill purity → ${pill.purity}%. Use: .pillforge use`, ['.pillforge']);
    }
    // tree sink handled with the spirit tree, same crystal
    const w = world(ctx), tree = w.trees[j.region];
    if (!tree) return R(`No spirit tree in ${REGIONS[j.region].name} to feed. Plant: .spirittree plant — crystal kept.`);
    n.beastCrystals--; tree.level = Math.min(9, tree.level + 1); tree.health = Math.min(100, tree.health + 20);
    return R(`💎🌳 The ${REGIONS[j.region].name} spirit tree drinks the crystal: level ${tree.level}, health ${tree.health}. Harvest: .spirittree harvest`, ['.spirittree']);
  }
  return R(`💎 *BEAST CRYSTALS* — held ${n.beastCrystals}\nEarn: .beastcrystal hunt [tier] · .beastcrystal convert <n> (5 cores each)\n*Four sinks* (1 crystal): sink pet (pet XP) · sink gear (+15 combat, gear only) · sink pill (+10% purity) · sink tree (spirit tree level)`,
    ['.beastcrystal hunt', '.beastcrystal sink pet', '.pet']);
}, ['beastcrystals', 'crystalsink']);

// ── Branching pet evolution ──────────────────────────────────────────────
const PET_BRANCHES = {
  swift: ['Stormwing', 'agi', 'wings of living wind'],
  armored: ['Ironback', 'vit', 'a walking fortress with a heartbeat'],
  arcane: ['Voidmane', 'int', 'eyes full of small galaxies'],
};
cmd('pet', 'Pet: adopt, feed crystals, branching evolution (swift/armored/arcane)', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  const syncServant = () => { // pet fights beside you via servants, never a party slot
    j.servants = j.servants.filter(s => !s.pet);
    if (n.pet) j.servants.push({ name: `${n.pet.name} (${n.pet.form})`, power: n.pet.power, pet: true });
  };
  if (sub === 'adopt') {
    if (n.pet) return R(`🐾 ${n.pet.name} already rides with you (${n.pet.form}, power ${n.pet.power}). One heart, one pet.`);
    const name = ctx.args.slice(1).join(' ') || 'Little Beast';
    if (j.cores < 10) return R(`Adopting a spirit-beast egg costs 10 monster cores (have ${j.cores}).`);
    j.cores -= 10;
    n.pet = { name, form: 'Spirit Cub', xp: 0, level: 1, power: 30, branch: null, evolutions: 0 };
    syncServant();
    return R(`🐾🥚 *${name} hatches* — a Spirit Cub, power 30, fighting beside you (no party slot). Feed beast crystals: .beastcrystal sink pet · branches at 100 XP: .pet evolve`, ['.pet', '.beastcrystal hunt']);
  }
  if (!n.pet) return R('🐾 No pet. Adopt a spirit-beast egg: .pet adopt <name> (10 cores)', ['.pet adopt Shadow']);
  if (sub === 'feed') {
    if (n.beastCrystals < 1) return R('No beast crystals to feed. .beastcrystal hunt');
    n.beastCrystals--; n.pet.xp += 40;
    return R(`🐾💎 ${n.pet.name} devours a crystal: XP ${n.pet.xp}. ${n.pet.xp >= 100 * (n.pet.evolutions + 1) ? 'Ready to branch-evolve: .pet evolve swift|armored|arcane' : ''}`, ['.pet evolve']);
  }
  if (sub === 'evolve') {
    const branch = (ctx.args[1] || '').toLowerCase();
    const need = 100 * (n.pet.evolutions + 1);
    if (!PET_BRANCHES[branch])
      return R(`🐾 Branching evolution — choose the shape of ${n.pet.name}:\n` +
        Object.entries(PET_BRANCHES).map(([id, [label, stat, desc]]) =>
          `.pet evolve ${id} — ${label} (+${stat.toUpperCase()} to you, ${desc})`).join('\n') +
        `\nNeeds ${need} pet XP (have ${n.pet.xp}) + 2 beast crystals (have ${n.beastCrystals}). Branches lock per evolution.`);
    if (n.pet.xp < need) return R(`${n.pet.name} needs ${need} pet XP to evolve (have ${n.pet.xp}). Feed: .pet feed`);
    if (n.beastCrystals < 2) return R(`Branch evolution burns 2 beast crystals (have ${n.beastCrystals}).`);
    n.beastCrystals -= 2; n.pet.xp -= need; n.pet.evolutions++; n.pet.level += 5;
    n.pet.branch = branch; n.pet.form = PET_BRANCHES[branch][0];
    n.pet.power += 80 + n.pet.evolutions * 40;
    const got = capStat(j, PET_BRANCHES[branch][1], 2);
    syncServant();
    return R(`🐾🧬 *PET EVOLUTION — ${n.pet.name} becomes ${n.pet.form}!* ${PET_BRANCHES[branch][2]}. Pet power ${n.pet.power}, your ${PET_BRANCHES[branch][1].toUpperCase()} +${got} (bond, capped). Next branch at ${100 * (n.pet.evolutions + 1)} XP.`,
      ['.pet', '.beastcrystal hunt']);
  }
  return R(`🐾 *${n.pet.name}* — ${n.pet.form} · Lv${n.pet.level} · power ${n.pet.power} · XP ${n.pet.xp} · evolutions ${n.pet.evolutions}${n.pet.branch ? ` · branch ${n.pet.branch}` : ''}\nBeast crystals ${n.beastCrystals}. Feed: .pet feed · branch-evolve: .pet evolve swift|armored|arcane`, ['.pet feed', '.pet evolve']);
}, ['spiritpet', 'beastpet']);

// ── Manufactured beast-human vs natural line vs hunters ──────────────────
const BEASTHUMAN = {
  manufactured: ['🧪', 'Manufactured Solution', 'Lab-born beast-human: instant power, instability, upkeep. Hunters smell the chemicals.'],
  natural: ['🌙', 'Natural Line', 'Born of the old blood: slow, stable, moon-synced. No upkeep, no shortcuts.'],
  hunter: ['🏹', 'Beast Hunter', 'You hunt what the labs made and the moon blessed. Rep with settlements, dread to beasts.'],
};
cmd('beasthuman', 'Beast-human lines: manufactured solution vs natural line vs hunters', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  const bh = n.beastHuman;
  if (BEASTHUMAN[sub] && sub !== bh.line) {
    if (bh.line) {
      if (j.stones < 60) return R(`Purging the ${BEASTHUMAN[bh.line][1]} from your blood costs 60 stones (have ${j.stones}). Lines do not stack.`);
      j.stones -= 60; bh.level = 0; bh.instability = 0;
    }
    bh.line = sub;
    if (sub === 'manufactured') { const got = capStat(j, 'str', 4); bh.instability = 30;
      return R(`🧪 *MANUFACTURED SOLUTION injected.* STR +${got} instantly — and instability 30%. Power now, pay upkeep in crystals, hunters will come. Dose/advance: .beasthuman advance`, ['.beasthuman advance']); }
    if (sub === 'natural') return R(`🌙 *NATURAL LINE awakens.* No instant gift — the old blood grows with the moon. Advance under moonlight: .beasthuman advance (hunger-fed, stable).`, ['.beasthuman advance', '.moon']);
    return R(`🏹 *BEAST HUNTER sworn.* Manufactured and natural alike are prey with paperwork. Hunt: .beasthuman advance`, ['.beasthuman advance']);
  }
  if (sub === 'advance') {
    if (!bh.line) return R('Choose a line first: .beasthuman manufactured|natural|hunter');
    if (!spendEnergy(j, 18)) return R(`⚡ Need 18 energy (have ${j.energy}).`);
    if (bh.line === 'manufactured') {
      if (n.beastCrystals < 1) { bh.instability = Math.min(100, bh.instability + 15);
        return R(`🧪⚠️ Upkeep unpaid — no beast crystal. Instability climbs to ${bh.instability}%. The solution eats its host when unfed. .beastcrystal hunt`); }
      n.beastCrystals--; bh.level++; bh.instability = Math.max(10, bh.instability - 5);
      const got = capStat(j, 'str', 2); gainQi(ctx.u, 30);
      return R(`🧪 Dose ${bh.level} stabilised with a crystal: STR +${got}, +30 qi, instability ${bh.instability}%. Manufactured power is rented, never owned.`, ['.beasthuman']);
    }
    if (bh.line === 'natural') {
      if (n.hunger < 30) return R('🌙 The natural line grows fed, not starved. Eat: .hunger eat');
      const moon = moonPhase(); bh.level++;
      const got = capStat(j, moon.full ? 'agi' : 'vit', moon.full ? 3 : 2);
      n.hunger -= 15; gainQi(ctx.u, moon.full ? 80 : 35);
      return R(`🌙 Natural line deepens (Lv${bh.level}) under ${moon.name}: ${moon.full ? 'AGI' : 'VIT'} +${got}, +${moon.full ? 80 : 35} qi, hunger -15. Slow. Stable. Yours.`, ['.beasthuman', '.moon']);
    }
    // hunter: triangle — manufactured prey pays best, natural fights back
    bh.hunts++; bh.level++;
    const prey = ctx.peace.rng() < 0.5 ? 'manufactured' : 'natural';
    const pay = prey === 'manufactured' ? 180000 : 120000;
    ctx.u.wallet += pay; j.rep += 2; j.cores += 4;
    if (prey === 'natural') j.injury = (j.injury || 0) + 1;
    return R(`🏹 Hunted a ${prey} beast-human (hunt #${bh.hunts}): +${fmt(pay)} bounty, +4 cores, rep +2${prey === 'natural' ? ', but the old blood fought back — injury +1' : ' — lab-made prey, clean kill'}. Settlements sleep safer; beasts remember your scent.`, ['.beasthuman advance']);
  }
  return R(`🧬 *BEAST-HUMAN LINES* — yours: ${bh.line ? `${BEASTHUMAN[bh.line][0]} ${BEASTHUMAN[bh.line][1]} Lv${bh.level}${bh.line === 'manufactured' ? ` · instability ${bh.instability}%` : ''}${bh.line === 'hunter' ? ` · hunts ${bh.hunts}` : ''}` : 'none'}\n` +
    Object.entries(BEASTHUMAN).map(([id, [icon, label, desc]]) => `${bh.line === id ? '✅' : '▫️'} .beasthuman ${id} — ${icon} ${label}. ${desc}`).join('\n') +
    `\nAdvance your line: .beasthuman advance (switching purges for 60 stones)`,
    ['.beasthuman manufactured', '.beasthuman natural', '.beasthuman hunter']);
}, ['beastline', 'solution']);

// ── Curse-removal voluntary loyalty endgame ──────────────────────────────
cmd('curse', 'Cursed retainer: build loyalty, remove the curse, they choose to stay or go', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  const c = n.curse;
  if (sub === 'accept') {
    if (c.retainer) return R(`⛓️ ${c.retainer} already serves under the curse (loyalty ${c.loyalty}).`);
    if (c.freed) return R('The curse is already broken. What remains is whatever they chose.');
    const name = ctx.args.slice(1).join(' ') || 'Ashen Retainer';
    c.retainer = name; c.loyalty = 0;
    j.servants.push({ name: `${name} (cursed)`, power: 120, cursed: true });
    return R(`⛓️ *${name}* kneels — bound by a curse, not by choice. Power +120 while bound.\nThe endgame is not keeping them bound. Build loyalty (.curse care), then break it (.curse remove) and see who they choose to be.`, ['.curse care', '.curse']);
  }
  if (!c.retainer && !c.freed) return R('⛓️ No cursed retainer. Accept one: .curse accept <name> — power now, a choice later.', ['.curse accept Ashen']);
  if (sub === 'care') {
    if (c.freed) return R('No curse left to soften. Loyalty now is just loyalty.');
    if (!spendEnergy(j, 12)) return R(`⚡ Need 12 energy (have ${j.energy}).`);
    const deeds = ['shared your meal without being asked', 'asked their real name and used it',
      'took their night watch so they could sleep', 'defended them before the sect elders',
      'taught them a skill the curse never allowed'];
    c.loyalty = Math.min(100, c.loyalty + 12 + Math.floor(n.merit / 20));
    return R(`⛓️🤝 You ${deeds[Math.floor(ctx.peace.rng() * deeds.length)]}. Loyalty ${c.loyalty}/100 — not the curse talking, the person. ${c.loyalty >= 60 ? 'Break it: .curse remove — they will likely stay by choice.' : 'Remove too early and freedom walks away.'}`, ['.curse care', '.curse remove']);
  }
  if (sub === 'remove') {
    if (c.freed) return R('Already freed.');
    if (j.mats.herbs < 6 || j.stones < 40)
      return R(`Curse-removal rite needs 6 herbs + 40 stones (have ${j.mats.herbs}/${j.stones}).`);
    j.mats.herbs -= 6; j.stones -= 40; c.freed = true;
    const stayChance = Math.min(0.95, 0.15 + c.loyalty / 125 + n.merit / 500);
    const stays = ctx.peace.rng() < stayChance;
    c.stayed = stays;
    j.servants = j.servants.filter(s => !s.cursed);
    if (stays) {
      j.servants.push({ name: `${c.retainer} (voluntary oath)`, power: 180, loyal: true });
      n.merit += 25; n.fame += 8;
      if (!n.titles.includes('Chainbreaker')) n.titles.push('Chainbreaker');
      return R(`⛓️💥 *CURSE BROKEN.* ${c.retainer} stands free… and kneels again, by choice. *Voluntary loyalty* — the only kind that counts. Power +180 (stronger free than bound), merit +25, fame +8, title Chainbreaker.`, ['.curse', '.meritvault']);
    }
    n.merit += 15; n.fame += 4;
    return R(`⛓️💥 *CURSE BROKEN.* ${c.retainer} breathes free air, bows once — and walks into their own life. Loyalty ${c.loyalty} was not enough to make staying a choice. Merit +15, fame +4 for freeing them anyway. That, too, is the endgame.`, ['.curse', '.meritvault']);
  }
  return R(`⛓️ *CURSED RETAINER* — ${c.freed ? `${c.retainer}: freed, ${c.stayed ? 'stayed by voluntary oath (+180)' : 'chose their own road'}` : `${c.retainer}: bound (+120) · loyalty ${c.loyalty}/100`}\nCare builds the person, not the chain: .curse care · break it: .curse remove (6 herbs + 40 stones)`, ['.curse care', '.curse remove']);
}, ['cursedretainer', 'chainbreaker']);

// ── Trait-stealing physique ──────────────────────────────────────────────
const TRAIT_FOES = {
  wolf: ['str', 'Wolf Muscle'], serpent: ['agi', 'Serpent Spine'], boar: ['vit', 'Ironhide'],
  wraith: ['int', 'Grave Mind'], fox: ['luck', 'Fox Fortune'], hawk: ['per', 'Hawk Eyes'],
  noble: ['cha', 'Noble Bearing'], monk: ['wil', 'Monk Resolve'],
};
cmd('traitsteal', 'Trait-stealing physique: imprint foe traits into your body (slots by realm)', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  const slots = 2 + Math.floor(j.realm / 2);
  if (TRAIT_FOES[sub] || sub === 'player') {
    if (!spendEnergy(j, 18)) return R(`⚡ Need 18 energy (have ${j.energy}).`);
    let stat, label;
    if (sub === 'player') {
      const t = ctx.mentions[0] ? ctx.peace.user(ctx.mentions[0]) : null;
      if (!t) return R('Usage: .traitsteal player @user — imprint their strongest trait (they keep theirs)');
      const tj = ensureJ(t);
      stat = Object.entries(tj.stats).sort((a, b) => b[1] - a[1])[0][0];
      label = `${t.name}'s ${stat.toUpperCase()} trait`;
    } else [stat, label] = TRAIT_FOES[sub];
    const steals = n.traitSteals[label] || 0;
    if (steals >= 3) return R(`🧬 ${label} is fully imprinted (×3). The physique learns nothing more from it — steal variety.`);
    if (n.traits.length >= slots && !n.traits.includes(label))
      return R(`🧬 Physique slots full (${n.traits.length}/${slots} at ${REALMS[j.realm]}). Break through for more slots, or deepen held traits. Held: ${n.traits.join(' · ')}`);
    n.traitSteals[label] = steals + 1;
    if (!n.traits.includes(label)) n.traits.push(label);
    const got = capStat(j, stat, steals === 0 ? 2 : 1);
    n.hunger = Math.max(0, n.hunger - 10);
    return R(`🧬🩸 *Trait stolen: ${label}* (imprint ×${steals + 1}/3) — ${stat.toUpperCase()} +${got} (vessel cap ${statCapFor(j)}), hunger -10. The physique rewrites itself with other creatures' gifts. Slots ${n.traits.length}/${slots}.`, ['.traitsteal', '.statcap']);
  }
  return R(`🧬 *TRAIT-STEALING PHYSIQUE* — slots ${n.traits.length}/${slots} (2 + realm/2)\nHeld: ${n.traits.map(t => `${t} ×${n.traitSteals[t]}`).join(' · ') || 'none'}\nSteal: ` +
    Object.entries(TRAIT_FOES).map(([id, [stat, label]]) => `.traitsteal ${id} (${label}, +${stat.toUpperCase()})`).join('\n') +
    `\nOr imprint a player: .traitsteal player @user (copy, never theft of their stat)`,
    ['.traitsteal wolf', '.traitsteal fox']);
}, ['trait', 'stealtrait']);

// ── First-ascension server event: opens the world gate for everyone ──────
cmd('ascension', 'First ascension: first to Immortal Ascension opens the world gate', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'claim') {
    if (w.gateOpen) return R(`🌌 The world gate already stands open — first ascendant ${w.firstAscendant}. Enter: .ascension enter`);
    if (j.realm < 10)
      return R(`🌌 Ascension demands Immortal Ascension realm (you ${REALMS[j.realm]}). The first to cross opens the gate for the whole server — history has one name on it. Cultivate: .cultivate .enlighten`);
    w.gateOpen = true; w.firstAscendant = ctx.u.name; n.ascended = true;
    w.worldQi += 1000;
    w.chronicle2.unshift(`🌌 FIRST ASCENSION: ${ctx.u.name} opened the world gate`);
    n.fame += 50; j.aura += 3; gainQi(ctx.u, 1000);
    if (!n.titles.includes('First Ascendant')) n.titles.push('First Ascendant');
    n.activeTitle = 'First Ascendant';
    return R(`🌌⚡ *FIRST ASCENSION — SERVER EVENT!* ${ctx.u.name} crosses into Immortal Ascension and the *WORLD GATE OPENS* for everyone. World qi +1000 (stage ${WORLD_STAGES[worldStage(w.worldQi)][0]}), fame +50, aura +3, title First Ascendant. Every player may now .ascension enter.`,
      ['.ascension enter', '.worldevo']);
  }
  if (sub === 'enter') {
    if (!w.gateOpen) return R('🌌 The world gate is sealed. Someone must ascend first (.ascension claim at Immortal Ascension) — perhaps you.');
    if (j.realm < 5) return R(`🌌 Gate winds would shred you below Soul Formation (you ${REALMS[j.realm]}). Grow, then enter.`);
    if (!spendEnergy(j, 20)) return R(`⚡ Need 20 energy (have ${j.energy}).`);
    const qi = 150 + j.realm * 60; gainQi(ctx.u, qi); j.stones += 30; n.fame += 2;
    return R(`🌌 You step through the gate ${w.firstAscendant} opened: otherworld qi +${qi}, +30 stones, fame +2. The higher world is real now — for everyone, because one person crossed first. Regions beyond: .higherworld`, ['.higherworld', '.ascension', '.worldevo']);
  }
  return R(`🌌 *ASCENSION / WORLD GATE* — ${w.gateOpen ? `OPEN · first ascendant ${w.firstAscendant}` : 'SEALED · no one has crossed yet'}\nYou: ${REALMS[j.realm]}${n.ascended ? ' · 👑 First Ascendant' : ''}\nFirst to Immortal Ascension claims the server event: .ascension claim · through the gate (Soul Formation+): .ascension enter`,
    ['.ascension claim', '.ascension enter', '.worldevo']);
}, ['worldgate', 'ascend']);

// ── Pill tiers with purity % ─────────────────────────────────────────────
const PILL_TIERS = [
  ['mortal', 'Mortal Pill', 4, 0.03], ['spirit', 'Spirit Pill', 8, 0.06],
  ['earth', 'Earth Pill', 14, 0.10], ['heaven', 'Heaven Pill', 24, 0.15],
  ['saint', 'Saint Pill', 40, 0.20],
];
export const pillBonusFor = pill => {
  const tier = PILL_TIERS.find(t => t[0] === pill.tier);
  return tier ? Math.min(0.25, tier[3] * (pill.purity / 100) * 1.25) : 0;
};
cmd('pillforge', 'Graded pills: tiers Mortal→Saint with purity %, bonus scales', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'brew') {
    const tier = PILL_TIERS.find(t => t[0] === (ctx.args[1] || 'mortal').toLowerCase());
    if (!tier) return R('Usage: .pillforge brew <' + PILL_TIERS.map(t => t[0]).join('|') + '>');
    if (j.mats.herbs < tier[2]) return R(`*${tier[1]}* needs ${tier[2]} herbs (have ${j.mats.herbs}). Gather: .travel bamboo → .explore · .jobs`);
    j.mats.herbs -= tier[2];
    const a = attributes(ctx.u);
    const stage = worldStage(world(ctx).worldQi);
    // Purity: skill + profession + evolved world; never gear.
    const purity = Math.max(30, Math.min(100, Math.round(
      45 + a.int * 0.7 + a.wil * 0.4 + stage * 4
      + (j.profession === 'alchemist' ? 12 : 0) + (ctx.peace.rng() - 0.5) * 30)));
    n.gradedPills.push({ tier: tier[0], purity });
    return R(`🧪 *${tier[1]}* forged — purity *${purity}%*${purity >= 90 ? ' (near-perfect; the furnace sang)' : purity < 50 ? ' (cloudy; impurities remain)' : ''}. Breakthrough bonus if used: +${Math.round(pillBonusFor({ tier: tier[0], purity }) * 100)}%. Held ${n.gradedPills.length}. Purify further: .beastcrystal sink pill`,
      ['.pillforge use', '.pillforge']);
  }
  if (sub === 'use') {
    if (!n.gradedPills.length) return R('No graded pills. Brew: .pillforge brew spirit');
    n.gradedPills.sort((a, b) => pillBonusFor(b) - pillBonusFor(a));
    const pill = n.gradedPills.shift();
    n.pillBonus = pillBonusFor(pill);
    const imp = impurityGainFor(n, pill); n.impurity = Math.min(150, n.impurity + imp); // cleansing physique refuses part of the poison
    const tier = PILL_TIERS.find(t => t[0] === pill.tier);
    return R(`🧪💊 *${tier[1]}* (${pill.purity}% purity) dissolves on your tongue. Next breakthrough +${Math.round(n.pillBonus * 100)}% (body medicine, burns on the attempt). Impurity +${imp} (now ${n.impurity}${n.impurity >= 70 ? ' — ⚠️ pill poison: detox .pillpoison detox' : ''}). Go: .breakthrough`, ['.breakthrough', '.pillforge', '.pillpoison']);
  }
  return R(`🧪 *PILL FORGE* — tiers × purity decide the bonus (cap +25%)\n` +
    PILL_TIERS.map(([id, label, herbs, base]) =>
      `.pillforge brew ${id} — ${label} · ${herbs} herbs · base +${Math.round(base * 100)}% at 100% purity`).join('\n') +
    `\nHeld: ${n.gradedPills.map(p => `${p.tier} ${p.purity}%`).join(' · ') || 'none'} · plain pills ${j.pills} (.alchemy)\nUse best: .pillforge use · purify: .beastcrystal sink pill`,
    ['.pillforge brew spirit', '.pillforge use']);
}, ['gradedpill', 'pilltier']);

// ── Star-chase points race event ─────────────────────────────────────────
cmd('starchase', 'Star-chase race: shared points race, prize pool to the leader', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'start') {
    if (w.starchase) return R(`⭐ A star-chase is already running (pool ${fmt(w.starchase.pool)}). Chase: .starchase chase`);
    const entry = Math.max(50000, parseInt(ctx.args[1]) || 100000);
    if (ctx.u.wallet < entry) return R(`Opening a star-chase seeds the pool with ${fmt(entry)}. Wallet ${fmt(ctx.u.wallet)}.`);
    ctx.u.wallet -= entry;
    w.starchase = { pool: entry, points: {}, names: {}, starter: ctx.from, at: Date.now() };
    return R(`⭐🌠 *STAR-CHASE OPEN!* Falling stars streak the sky — chase them for points, leader takes the pool ${fmt(entry)}. Everyone: .starchase chase (12 energy). Starter closes: .starchase close`,
      ['.starchase chase']);
  }
  if (!w.starchase) return R('⭐ No star-chase running. Open one: .starchase start [pool]', ['.starchase start 100000']);
  const race = w.starchase;
  if (sub === 'chase') {
    if (!spendEnergy(j, 12)) return R(`⚡ Need 12 energy (have ${j.energy}).`);
    const a = attributes(ctx.u);
    const moon = moonPhase();
    const pts = Math.max(1, Math.round(4 + a.agi * 0.35 + a.per * 0.25 + ctx.peace.rng() * 12 + (moon.full ? 4 : 0)));
    race.points[ctx.from] = (race.points[ctx.from] || 0) + pts;
    race.names[ctx.from] = ctx.u.name; n.starPts += pts;
    const lead = Object.entries(race.points).sort((x, y) => y[1] - x[1])[0];
    return R(`⭐🌠 You chase a falling star across rooftops: +${pts} pts (${race.points[ctx.from]} total)${moon.full ? ' · full-moon bonus' : ''}. Leader: ${race.names[lead[0]]} (${lead[1]}). Pool ${fmt(race.pool)}.`,
      ['.starchase chase', '.starchase']);
  }
  if (sub === 'close') {
    if (race.starter !== ctx.from) return R('Only the starter closes the chase. Keep running: .starchase chase');
    const rows = Object.entries(race.points).sort((x, y) => y[1] - x[1]);
    if (!rows.length) { ctx.u.wallet += race.pool; w.starchase = null;
      return R('⭐ Chase closed with no runners — pool returned to the starter.'); }
    const [winnerId, winnerPts] = rows[0];
    const winner = ctx.peace.user(winnerId);
    if (winner) { winner.wallet += race.pool; ensureNovel(winner).fame += 6; ensureJ(winner).stones += 20; }
    w.chronicle2.unshift(`⭐ Star-chase won by ${race.names[winnerId]} (${winnerPts} pts, ${fmt(race.pool)})`);
    const pool = race.pool; w.starchase = null;
    return R(`⭐🏆 *STAR-CHASE WON by ${race.names[winnerId]}* — ${winnerPts} pts takes the pool ${fmt(pool)}, +20 stones, fame +6.\nStandings: ${rows.map(([id, p]) => `${race.names[id]} ${p}`).join(' · ')}`,
      ['.starchase start 100000', '.fame']);
  }
  const rows = Object.entries(race.points).sort((x, y) => y[1] - x[1]);
  return R(`⭐ *STAR-CHASE LIVE* — pool ${fmt(race.pool)} · your pts ${race.points[ctx.from] || 0} (lifetime ${n.starPts})\nStandings: ${rows.map(([id, p]) => `${race.names[id]} ${p}`).join(' · ') || 'no runners yet'}\nChase: .starchase chase (12 energy, AGI/PER/moon count) · starter closes: .starchase close`,
    ['.starchase chase', '.starchase close']);
}, ['starchaserace', 'fallingstar']);

// ── Territory spirit tree artifact ───────────────────────────────────────
cmd('spirittree', 'Territory spirit tree: plant, tend, harvest, grow the artifact', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region, tree = w.trees[region];
  if (sub === 'plant') {
    if (tree) return R(`🌳 ${REGIONS[region].name} already holds a spirit tree (Lv${tree.level}, planted by ${tree.ownerName}). Tend or harvest it.`);
    if (n.beastCrystals < 3 || j.mats.herbs < 10 || j.stones < 50)
      return R(`Planting a territory spirit tree needs 3 beast crystals + 10 herbs + 50 stones (have ${n.beastCrystals}/${j.mats.herbs}/${j.stones}). Crystals: .beastcrystal hunt`);
    n.beastCrystals -= 3; j.mats.herbs -= 10; j.stones -= 50;
    w.trees[region] = { owner: ctx.from, ownerName: ctx.u.name, level: 1, health: 100, at: Date.now(), artifactClaimed: false };
    w.chronicle2.unshift(`🌳 Spirit tree planted in ${REGIONS[region].name} by ${ctx.u.name}`);
    n.fame += 5;
    return R(`🌳✨ *SPIRIT TREE PLANTED in ${REGIONS[region].name}!* A living territory artifact — it breathes qi over the region, fruits for harvesters, and at Lv3 bears a tree-heart artifact. Fame +5. Tend: .spirittree tend · feed crystals: .beastcrystal sink tree`,
      ['.spirittree tend', '.spirittree harvest']);
  }
  if (!tree) return R(`🌳 No spirit tree in ${REGIONS[region].name}. Plant the territory artifact: .spirittree plant (3 beast crystals + 10 herbs + 50 stones)`, ['.spirittree plant', '.beastcrystal hunt']);
  if (sub === 'tend') {
    if (j.mats.herbs < 2) return R(`Tending needs 2 herbs (have ${j.mats.herbs}).`);
    if (!spendEnergy(j, 10)) return R(`⚡ Need 10 energy (have ${j.energy}).`);
    j.mats.herbs -= 2; tree.health = Math.min(100, tree.health + 15);
    const qi = 10 + tree.level * 8; gainQi(ctx.u, qi);
    if (tree.owner !== ctx.from) { n.citizen.pts += 3; n.citizen.lifetime += 3; } // tending another's tree is citizenship
    return R(`🌳💧 You tend the ${REGIONS[region].name} spirit tree (Lv${tree.level}, health ${tree.health}). Its shade returns +${qi} qi${tree.owner !== ctx.from ? ' · citizen pts +3' : ''}.`, ['.spirittree harvest', '.settlement']);
  }
  if (sub === 'harvest') {
    if (Date.now() - n.treeHarvestAt < 6 * 3600e3 && n.treeHarvestAt)
      return R('🌳 The tree is still fruiting from your last harvest. Six hours, cultivator.');
    n.treeHarvestAt = Date.now();
    const owner = tree.owner === ctx.from || (!!n.higher.faction && w.treeControl[region] === n.higher.faction);
    const fruit = Math.max(1, Math.round(tree.level * (owner ? 2 : 1) * (1 + worldStage(w.worldQi) * 0.25)));
    const qi = fruit * 30; gainQi(ctx.u, qi); j.mats.herbs += fruit;
    tree.health = Math.max(20, tree.health - 10);
    return R(`🌳🍑 Harvested ${fruit} spirit fruit from the Lv${tree.level} tree${owner ? ' (owner share)' : ''}: +${qi} qi, +${fruit} herbs. Tree health ${tree.health} — tend it back.`, ['.spirittree tend']);
  }
  if (sub === 'artifact') {
    if (tree.owner !== ctx.from) return R(`The tree-heart belongs to its planter, ${tree.ownerName}.`);
    if (tree.level < 3) return R(`Tree-heart artifact forms at Lv3 (tree Lv${tree.level}). Feed it: .beastcrystal sink tree`);
    if (tree.artifactClaimed) return R('Tree-heart already claimed from this tree. It grows one heart.');
    tree.artifactClaimed = true;
    j.soulbound = { name: 'Spirit Tree Heart', power: 120 + tree.level * 40, grade: 'celestial' };
    return R(`🌳💚 *TREE-HEART ARTIFACT claimed* — soulbound celestial (+${j.soulbound.power}), grown not forged: it aids breakthrough like body, because the territory grew it with you. Power ${jPower(ctx.u)}.`, ['.spirittree', '.soulforge']);
  }
  const all = Object.entries(w.trees).map(([r, t]) =>
    `${REGIONS[r].name}: Lv${t.level} health ${t.health} by ${t.ownerName}`).join(' · ') || 'none';
  return R(`🌳 *SPIRIT TREES* — ${all}\nHere (${REGIONS[region].name}): Lv${tree.level} · health ${tree.health} · planter ${tree.ownerName}${tree.artifactClaimed ? ' · heart claimed' : tree.level >= 3 ? ' · 💚 heart ready (.spirittree artifact)' : ''}\nPlant: .spirittree plant · tend: .spirittree tend · harvest: .spirittree harvest · feed: .beastcrystal sink tree`,
    ['.spirittree tend', '.spirittree harvest', '.beastcrystal sink tree']);
}, ['spirittrees', 'treeartifact']);


// ── Wave 3: the world after the gate ─────────────────────────────────────
// Higher-world regions behind the opened ascension gate, guild quest board
// graded by the lagging tag, settlement buildings bought with citizen
// points, beast-tide defense scaled by world evolution, pill impurity /
// poison + detox, pet breeding into second-generation branches, higher-
// faction wars over spirit trees, reincarnation / legacy heir on death.
// All composed into wave 1+2 state. VIP dormant, gear combat-only (guild
// board and faction wars grade the body), body levels.
const petServantPower = j => j.servants.filter(s => s.pet || s.offspring)
  .reduce((sum, s) => sum + s.power, 0);

// ── Higher-world regions (behind the opened ascension gate) ──────────────
export const HIGHER_REGIONS = {
  jadeheaven: { name: 'Jade Heaven Steps', realm: 5, danger: 8, loot: 'stones',
    desc: 'Stairs of green jade climbing into cloud. Immortals leave footprints; thieves leave none.' },
  starfall: { name: 'Starfall Immortal Sea', realm: 7, danger: 10, loot: 'crystals',
    desc: 'A sea of fallen stars. Crystal beasts swim where constellations drowned.' },
  shatteredvoid: { name: 'Shattered Void Marches', realm: 9, danger: 12, loot: 'ore',
    desc: 'Reality cracked here and never healed. Void ore grows in the fractures.' },
  primordial: { name: 'Primordial Dao Ruins', realm: 10, danger: 14, loot: 'herbs',
    desc: 'Ruins older than the first sect. Dao herbs root in the bones of gods.' },
};
cmd('higherworld', 'Higher-world regions beyond the ascension gate: travel, explore, return', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx);
  const sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'travel') {
    const id = (ctx.args[1] || '').toLowerCase(), r = HIGHER_REGIONS[id];
    if (!r) return R('Usage: .higherworld travel <' + Object.keys(HIGHER_REGIONS).join('|') + '>');
    if (!w.gateOpen)
      return R(`🌌 The world gate is sealed — the higher world is a rumour until the first ascension opens it (.ascension claim at Immortal Ascension). Nobody crosses early. Not even you.`);
    if (j.realm < r.realm)
      return R(`🌌 *${r.name}* would unmake a ${REALMS[j.realm]} body — it demands ${REALMS[r.realm]}. The gate is open; the regions still grade the body, and gear does not count.`);
    if (!spendEnergy(j, 20)) return R(`⚡ Need 20 energy to cross (have ${j.energy}).`);
    n.higherRegion = id;
    const first = !n.higherVisits[id];
    n.higherVisits[id] = (n.higherVisits[id] || 0) + 1;
    if (first) n.fame += 3;
    return R(`🌌✨ Through the gate ${w.firstAscendant} opened, into *${r.name}* (danger ${'💀'.repeat(Math.min(7, r.danger - 7))}). ${r.desc}${first ? '\nFirst crossing — fame +3. The higher world knows your name now.' : ''}\nExplore: .higherworld explore · home: .higherworld return`,
      ['.higherworld explore', '.higherworld return']);
  }
  if (sub === 'return' || sub === 'home') {
    if (!n.higherRegion) return R('You are already in the lower world. .higherworld');
    const left = HIGHER_REGIONS[n.higherRegion].name; n.higherRegion = null;
    return R(`🌌 You descend from ${left} to ${REGIONS[j.region].name}. The gate stays open behind you — that is what the first ascension bought everyone.`, ['.higherworld', '.explore']);
  }
  if (sub === 'explore') {
    if (!n.higherRegion) return R('Cross first: .higherworld travel <region> (gate must stand open).', ['.higherworld']);
    const r = HIGHER_REGIONS[n.higherRegion];
    if (!spendEnergy(j, 15)) return R(`⚡ Need 15 energy (have ${j.energy}).`);
    const foe = Math.round(r.danger * 90 * (0.7 + ctx.peace.rng() * 0.6));
    const mine = jPower(ctx.u) * (0.75 + ctx.peace.rng() * 0.6);
    if (mine <= foe) {
      j.injury = (j.injury || 0) + 1;
      return R(`💀 The ${r.name} rejects you — foe ${foe} vs your ${jPower(ctx.u)}. The higher world expels rather than kills: injury +1, pride scattered. Grow the body, return.`, ['.higherworld explore', '.cultivate']);
    }
    const stones = r.danger * 8, cores = r.danger;
    let crystals = 1 + Math.floor(r.danger / 4);
    const controlled = n.immortalSect.id
      && world(ctx).nativeControl?.[n.higherRegion] === n.immortalSect.id;
    if (controlled) crystals += 1; // your sect holds this ground (.nativewar)
    j.stones += stones; j.cores += cores; n.beastCrystals += crystals;
    if (r.loot === 'ore') j.mats.ore += 4; if (r.loot === 'herbs') j.mats.herbs += 6;
    const qi = expYield(j, r.realm, r.danger * 20); gainQi(ctx.u, qi);
    const native = n.immortalSect.id && IMMORTAL_SECTS[n.immortalSect.id]?.region === n.higherRegion;
    if (native) n.immortalSect.merit += 5; // native sect notices service on its own ground
    return R(`🌌⚔️ *${r.name} yields:* +${stones} stones, +${cores} cores, +${crystals} beast crystals${r.loot === 'ore' ? ', +4 void ore' : r.loot === 'herbs' ? ', +6 dao herbs' : ''}${qi ? `, +${qi} qi` : ', +0 qi (weak prey)'}. Higher loot for a higher body.${native ? ` Native sect merit +5 (${n.immortalSect.merit}).` : ''}${controlled ? ' Your sect controls this region: +1 crystal.' : ''}`, ['.higherworld explore', '.beastcrystal']);
  }
  return R(`🌌 *HIGHER WORLD* — gate ${w.gateOpen ? `OPEN (first ascendant ${w.firstAscendant})` : 'SEALED — first ascension opens it (.ascension)'}` +
    `${n.higherRegion ? ` · you stand in *${HIGHER_REGIONS[n.higherRegion].name}*` : ` · you are in the lower world (${REGIONS[j.region].name})`}\n` +
    Object.entries(HIGHER_REGIONS).map(([id, r]) =>
      `${n.higherRegion === id ? '📍' : w.gateOpen && j.realm >= r.realm ? '▫️' : '🔒'} .higherworld travel ${id} — ${r.name} · demands ${REALMS[r.realm]} · loot ${r.loot}. ${r.desc}`).join('\n') +
    `\nExplore there: .higherworld explore · descend: .higherworld return`,
    ['.higherworld travel jadeheaven', '.ascension', '.worldevo']);
}, ['higherregions', 'upperworld']);

// ── Guild quest board graded by the lagging tag ──────────────────────────
export const GUILD_QUESTS = {
  F: ['Clear the cellar spirit rats', 120, 60000, 3, 0],
  E: ['Escort herb gatherers past wolf country', 300, 120000, 6, 1],
  D: ['Break the bandit toll on the Bamboo road', 650, 250000, 10, 2],
  C: ['Slay the Ironhide Boar King\'s mate', 1200, 500000, 16, 3],
  B: ['Purge the Ghost Market counterfeit ring', 2100, 900000, 24, 5],
  A: ['Hunt the manufactured beast-human pack', 3400, 1600000, 36, 7],
  S: ['Face the Abyss Court\'s drowned general', 5500, 3000000, 55, 9],
};
export const guildQuestUnlocked = (tag, grade) =>
  GUILD_GRADES.findIndex(([g]) => g === (tag || 'F')) >= GUILD_GRADES.findIndex(([g]) => g === grade);
cmd('guildboard', 'Guild quest board: quests unlock by your lagging tag, not real power', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  const tag = n.guildTag || 'F', real = guildGrade(bodyPower(ctx.u));
  if (sub === 'take') {
    const grade = (ctx.args[1] || '').toUpperCase(), q = GUILD_QUESTS[grade];
    if (!q) return R('Usage: .guildboard take <F|E|D|C|B|A|S>');
    if (!guildQuestUnlocked(n.guildTag, grade))
      return R(`🏷️🔒 *${grade}-rank quest locked.* The board reads your tag (*${tag}-rank*), not your body (${real}-rank real power). The guild trusts paper — raise the tag one grade per assessment: .guildtag assess. That lag is the law of the board.`,
        ['.guildtag assess', '.guildboard']);
    if (!spendEnergy(j, 15)) return R(`⚡ Need 15 energy (have ${j.energy}).`);
    const [title, foe, pay, cores, foeTier] = q;
    const idx = GUILD_GRADES.findIndex(([g]) => g === grade);
    const mine = Math.round(bodyPower(ctx.u) * (0.85 + ctx.peace.rng() * 0.3)); // body proof: gear stays home
    if (mine <= foe) {
      j.injury = (j.injury || 0) + 1;
      return R(`🏷️💀 *${title}* — failed. Your body ${mine} vs foe ${foe} (gear does not count on guild paper). Injury +1, no pay. Train the body or take a lower grade.`, ['.guildboard', '.cultivate']);
    }
    ctx.u.wallet += pay; j.cores += cores;
    const qi = expYield(j, foeTier, 30 + idx * 40); gainQi(ctx.u, qi);
    const merit = (idx + 1) * 5, citizen = 2 + idx;
    n.guildMerit += merit; n.guildQuestsDone++;
    n.citizen.pts += citizen; n.citizen.lifetime += citizen;
    return R(`🏷️✅ *${grade}-rank quest complete: ${title}.* Body ${mine} vs foe ${foe}.\n+${fmt(pay)} · +${cores} cores${qi ? ` · +${qi} qi` : ' · +0 qi (weak prey)'} · guild merit +${merit} (${n.guildMerit}) · citizen pts +${citizen}. The tag may lag; the record grows.`,
      ['.guildboard', '.guildtag assess']);
  }
  return R(`🏷️ *GUILD QUEST BOARD* — your tag *${tag}-rank*${n.guildTag ? '' : ' (unassessed: F trial only — .guildtag assess)'} · real body ${real}-rank · guild merit ${n.guildMerit} · done ${n.guildQuestsDone}\n` +
    Object.entries(GUILD_QUESTS).map(([grade, [title, foe, pay, cores]]) =>
      `${guildQuestUnlocked(n.guildTag, grade) ? '▫️' : '🔒'} .guildboard take ${grade} — [${grade}] ${title} · foe ${foe} · ${fmt(pay)} + ${cores} cores`).join('\n') +
    `\nThe board grades by the *lagging tag*, never real power, and quests test the body — gear stays home.`,
    ['.guildboard take ' + tag, '.guildtag assess']);
}, ['guildquests', 'adventurerboard']);

// ── Settlement buildings bought with citizen points ──────────────────────
export const BUILDINGS = {
  wall: ['🧱', 'Settlement Wall', 'Beast-tide defense: +60 damage per defender per level (.beasttide)'],
  market: ['🏮', 'Spirit Market', 'Citizen stipend +10% per level (.settlement claim)'],
  shrine: ['⛩️', 'Ancestral Shrine', 'Settlement service returns +5 qi per level (.settlement serve)'],
  academy: ['📚', 'Comprehension Academy', 'Enlightenment tablet +2% per level (.enlighten)'],
};
export const buildingCost = level => 30 * (level + 1); // citizen pts, level = current
cmd('settlementbuild', 'Settlement buildings/upgrades: spend citizen points, shared by the region', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region, town = (w.buildings[region] ??= {});
  if (sub === 'build' || sub === 'upgrade') {
    const id = (ctx.args[1] || '').toLowerCase(), b = BUILDINGS[id];
    if (!b) return R('Usage: .settlementbuild build <' + Object.keys(BUILDINGS).join('|') + '>');
    const level = town[id] || 0;
    if (level >= 5) return R(`${b[0]} *${b[1]}* stands at Lv5 — the settlement can hold no grander.`);
    if (citizenTier(n.citizen.lifetime) < 1)
      return R('Visitors do not raise buildings. Become a Resident first (20 lifetime citizen pts): .settlement serve');
    const cost = buildingCost(level);
    if (n.citizen.pts < cost)
      return R(`${b[0]} *${b[1]}* Lv${level} → Lv${level + 1} costs ${cost} citizen points (spendable ${n.citizen.pts}, lifetime ${n.citizen.lifetime} — tier never drops). Serve: .settlement serve · guild board: .guildboard`);
    if (!spendEnergy(j, 10)) return R(`⚡ Need 10 energy to raise timbers (have ${j.energy}).`);
    n.citizen.pts -= cost; town[id] = level + 1; town[id + 'By'] = ctx.u.name;
    n.fame += 2;
    w.chronicle2.unshift(`🏘️ ${REGIONS[region].name} ${b[1]} raised to Lv${level + 1} by ${ctx.u.name}`);
    return R(`🏘️🔨 *${b[0]} ${b[1]} Lv${level + 1} raised in ${REGIONS[region].name}!* Spent ${cost} citizen points (${n.citizen.pts} left, lifetime ${n.citizen.lifetime} — your ${CITIZEN_TIERS[citizenTier(n.citizen.lifetime)][0]} tier holds). Fame +2.\nEffect: ${b[2]}. The whole region lives in what you built.`,
      ['.settlementbuild', '.settlement', '.beasttide']);
  }
  if (sub === 'repair') return repairBuilding(ctx, (ctx.args[1] || '').toLowerCase());
  return R(`🏘️ *SETTLEMENT BUILDINGS — ${REGIONS[region].name}* · your citizen pts ${n.citizen.pts} spendable / ${n.citizen.lifetime} lifetime (${CITIZEN_TIERS[citizenTier(n.citizen.lifetime)][0]})${w.mayors[region]?.mayor ? ` · mayor ${w.mayors[region].mayorName}` : ''}\n` +
    Object.entries(BUILDINGS).map(([id, [icon, label, effect]]) => {
      const level = town[id] || 0, condition = buildingCondition(w, region, id);
      return `${icon} .settlementbuild build ${id} — ${label} Lv${level}/5${level < 5 ? ` · next ${buildingCost(level)} citizen pts` : ' · MAX'}${level ? ` · condition ${condition}${condition < 50 ? ' ⚠️ half effect — .settlementbuild repair ' + id : ''}` : ''}${town[id + 'By'] ? ` · raised by ${town[id + 'By']}` : ''}\n   ${effect}`;
    }).join('\n') +
    `\nBuildings are shared by the region and bought with citizen points — serving the town literally builds it. Beast tides decay them; repair after: .settlementbuild repair <id> · mayor: .mayor`,
    ['.settlementbuild build wall', '.settlement serve', '.mayor']);
}, ['buildtown', 'townbuild']);

// ── Beast-tide defense scaled by world-evolution stage ───────────────────
export const beastTideHp = stage => 600 * (stage + 1) + stage * 400;
cmd('beasttide', 'Beast-tide defense event: the evolved world sends a stronger tide', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const stage = worldStage(w.worldQi);
  if (sub === 'start') {
    if (w.beastTide) return R(`🌊 A beast tide already breaks on ${REGIONS[w.beastTide.region].name} (${w.beastTide.hp}/${w.beastTide.maxHp} HP). Defend: .beasttide defend`);
    const hp = beastTideHp(stage), scar = tideScarLevel(w, j.region);
    w.beastTide = { region: j.region, stage, hp, maxHp: hp, waves: stage + 2,
      pool: Math.round(200000 * (stage + 1) * (1 + scar * 0.1)), // scarred land draws richer beasts
      defenders: {}, names: {}, startedBy: ctx.from, at: Date.now() };
    w.chronicle2.unshift(`🌊 Beast tide (world stage ${WORLD_STAGES[stage][0]}) breaks on ${REGIONS[j.region].name}`);
    return R(`🌊🐺 *BEAST TIDE — ${REGIONS[j.region].name}!* World evolution stage *${WORLD_STAGES[stage][0]}* sends ${stage + 2} waves: tide HP ${hp}, reward pool ${fmt(w.beastTide.pool)} split by contribution.\nThe richer the world's qi, the hungrier its beasts. Everyone defend: .beasttide defend (15 energy) — settlement wall adds damage.`,
      ['.beasttide defend', '.settlementbuild']);
  }
  if (!w.beastTide)
    return R(`🌊 *BEAST TIDE* — no tide running. World stage *${WORLD_STAGES[stage][0]}* (world qi ${w.worldQi}): a tide now would carry ${beastTideHp(stage)} HP, ${stage + 2} waves, pool ${fmt(200000 * (stage + 1))}. Tides repelled so far: ${w.tidesRepelled}.\nRaise one: .beasttide start · feed the world and it scales: .worldevo feed`,
      ['.beasttide start', '.worldevo']);
  const tide = w.beastTide;
  if (sub === 'defend') {
    if (!spendEnergy(j, 15)) return R(`⚡ Need 15 energy (have ${j.energy}).`);
    const wall = effectiveBuilding(w, tide.region, 'wall');
    const watch = decreeActive(w, tide.region)?.id === 'wallwatch' ? 80 : 0;
    const damage = Math.round((bodyPower(ctx.u) + petServantPower(j) + wall * 60 + watch)
      * (1 + mutationBonus(n, tide.region)) * (0.9 + ctx.peace.rng() * 0.2));
    tide.hp -= damage;
    tide.defenders[ctx.from] = (tide.defenders[ctx.from] || 0) + damage;
    tide.names[ctx.from] = ctx.u.name;
    const cores = 2 + tide.stage; j.cores += cores;
    const qi = expYield(j, tide.stage + 1, 25 + tide.stage * 20); gainQi(ctx.u, qi);
    if (tide.hp > 0)
      return R(`🌊⚔️ You hold the ${REGIONS[tide.region].name} wall: *${damage} damage*${wall ? ` (wall Lv${wall} +${wall * 60})` : ''} · tide ${tide.hp}/${tide.maxHp} HP · +${cores} cores${qi ? ` · +${qi} qi` : ''}. Your contribution ${tide.defenders[ctx.from]}. Keep defending: .beasttide defend`,
        ['.beasttide defend', '.beasttide']);
    // Tide broken: pool split by contribution, citizenship for every defender.
    const rows = Object.entries(tide.defenders).sort((a, b) => b[1] - a[1]);
    const total = rows.reduce((sum, [, d]) => sum + d, 0);
    const citizen = 10 + tide.stage * 5;
    for (const [id, dmg] of rows) {
      const u = ctx.peace.db.users[id]; if (!u) continue;
      u.wallet += Math.round(tide.pool * dmg / total);
      const dn = ensureNovel(u);
      dn.citizen.pts += citizen; dn.citizen.lifetime += citizen;
      dn.beastCrystals += 1; dn.fame += 3;
    }
    w.tidesRepelled++;
    // The tide leaves marks: buildings decay, the region is tide-scarred.
    const decayed = decayBuildings(w, tide.region, 25);
    const scar = scarRegion(w, tide.region);
    w.chronicle2.unshift(`🌊 Beast tide repelled at ${REGIONS[tide.region].name} by ${rows.map(([id]) => tide.names[id]).join(', ')}`);
    const summary = rows.map(([id, dmg]) =>
      `${tide.names[id]} ${dmg} dmg → ${fmt(Math.round(tide.pool * dmg / total))}`).join(' · ');
    w.beastTide = null;
    return R(`🌊🏆 *BEAST TIDE REPELLED at ${REGIONS[tide.region].name}!* Final blow ${damage}. Pool split by contribution: ${summary}.\nEvery defender: +${citizen} citizen pts, +1 beast crystal, fame +3. Tides repelled: ${w.tidesRepelled}. The evolved world tests what it feeds.\n🩹 Aftermath: ${REGIONS[tide.region].name} is tide-scarred Lv${scar} (service halved until cleansed: .tideboss cleanse)${decayed.length ? ` · buildings decayed (${decayed.join(' · ')}) — repair: .settlementbuild repair <id>` : ''}. Its boss still circles: .tideboss summon`,
      ['.tideboss summon', '.settlementbuild', '.worldevo']);
  }
  const rows = Object.entries(tide.defenders).sort((a, b) => b[1] - a[1]);
  return R(`🌊 *BEAST TIDE LIVE — ${REGIONS[tide.region].name}* · stage ${WORLD_STAGES[tide.stage][0]} · ${tide.waves} waves · HP ${tide.hp}/${tide.maxHp} · pool ${fmt(tide.pool)}\nDefenders: ${rows.map(([id, d]) => `${tide.names[id]} ${d}`).join(' · ') || 'none yet — the wall is empty'}\nDefend: .beasttide defend (15 energy; body + pet + settlement wall)`,
    ['.beasttide defend']);
}, ['tidedefense', 'tiderepel']);

// ── Pill impurity / poison + detox ───────────────────────────────────────
const PILL_IMPURITY_FACTOR = { mortal: 1, spirit: 1.2, earth: 1.5, heaven: 1.9, saint: 2.4 };
export const impurityGain = pill =>
  Math.round((100 - pill.purity) / 4 * (PILL_IMPURITY_FACTOR[pill.tier] || 1));
export const impurityBand = impurity =>
  impurity >= 110 ? '☠️ SEVERE PILL POISON' : impurity >= 70 ? '☠️ PILL POISONED'
    : impurity >= 30 ? '🌫️ cloudy meridians' : '✨ clean meridians';
cmd('pillpoison', 'Pill impurity/poison: cloudy pills cloud you — detox before breakthrough', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'detox') {
    if (n.impurity <= 0) return R('✨ Meridians already clean. No detox needed — brew purer: .pillforge');
    if (j.mats.herbs < 8 || j.stones < 30)
      return R(`Detox rite needs 8 herbs + 30 stones (have ${j.mats.herbs}/${j.stones}). Poison does not negotiate.`);
    if (!spendEnergy(j, 15)) return R(`⚡ Need 15 energy (have ${j.energy}).`);
    j.mats.herbs -= 8; j.stones -= 30;
    n.impurity = Math.max(0, n.impurity - 45); n.detoxes++;
    const cleansed = noteCleansing(n);
    j.injury = Math.max(0, (j.injury || 0) - 1);
    return R(`🪷🧪 *DETOX complete.* Black impurity sweats out of your pores: impurity → ${n.impurity} (${impurityBand(n.impurity)}), injury eased. Detoxes ${n.detoxes}.${cleansed} Purer pills poison less: .pillforge · purify: .beastcrystal sink pill`,
      ['.pillpoison', '.pillforge']);
  }
  if (sub === 'vent') {
    if (n.impurity <= 0) return R('✨ Nothing to vent. Meridians clean.');
    if (!spendEnergy(j, 25)) return R(`⚡ Need 25 energy (have ${j.energy}).`);
    const scattered = Math.round(j.qi * 0.05); j.qi -= scattered;
    n.impurity = Math.max(0, n.impurity - 15);
    return R(`🌬️ You vent impurity through your pores: -15 impurity (now ${n.impurity}), qi scattered -${scattered}. The poor cultivator's detox — herbs are kinder (.pillpoison detox).`, ['.pillpoison detox']);
  }
  const penalty = Math.min(15, Math.round(n.impurity / 10));
  return R(`🧪 *PILL IMPURITY — ${n.impurity}* · ${impurityBand(n.impurity)} · breakthrough chance -${penalty}% until cleansed\n` +
    `Every graded pill leaves its impurity behind: gain scales with (100 − purity) × tier — a cloudy Saint pill poisons hardest. Purity is not decoration.\n` +
    `Bands: <30 clean · 30–69 cloudy · 70–109 poisoned · 110+ severe.\nDetox: .pillpoison detox (8 herbs + 30 stones, -45) · vent: .pillpoison vent (25 energy, -15, qi scatters) · held pills: ${n.gradedPills.map(p => `${p.tier} ${p.purity}%`).join(' · ') || 'none'}`,
    ['.pillpoison detox', '.pillforge', '.breakthrough']);
}, ['detox', 'impurity']);

// ── Pet breeding: second-generation branches ─────────────────────────────
export const GEN2_FORMS = {
  'swift+swift': 'Tempest Roc', 'armored+swift': 'Sky-Fortress Tortoise',
  'arcane+swift': 'Starwind Kirin', 'armored+armored': 'Mountain-Back Behemoth',
  'arcane+armored': 'Rune-Shell Leviathan', 'arcane+arcane': 'Void-Eyed Dragonling',
};
export const gen2Form = (a, b) => GEN2_FORMS[[a, b].sort().join('+')] || 'Spirit Chimera';
const GEN2_BRANCHES = {
  apex: ['Apex Predator', 'str'], guardian: ['Guardian Beast', 'vit'], mystic: ['Mystic Oracle', 'int'],
};
const syncOffspring = (j, n) => {
  j.servants = j.servants.filter(s => !s.offspring);
  for (const o of n.offspring)
    // Wave 7 mutation lineages (.mutlineage): mount/servant forms show
    // in the servant list; power already carries the form bonus.
    j.servants.push({ name: `${o.name} (${o.form})${o.mount ? ' 🐎 mount' : o.servantForm ? ' 🧎 servant-form' : ''}`,
      power: o.power, offspring: true, mount: !!o.mount, servantForm: !!o.servantForm,
      level: o.servantForm ? 1 + (o.mutation?.level || 0) : undefined });
};
cmd('petbreed', 'Pet breeding: evolved pets birth second-generation branch offspring', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'breed') {
    if (!n.pet) return R('🐾 No pet to breed. Adopt: .pet adopt <name>');
    if (!n.pet.branch || n.pet.evolutions < 1)
      return R(`🐾 ${n.pet.name} is still a ${n.pet.form} — only branch-evolved pets breed true. Evolve first: .pet evolve swift|armored|arcane (100 XP + 2 crystals).`);
    if (Date.now() - n.breedAt < 6 * 3600e3 && n.breedAt)
      return R(`🐾 ${n.pet.name} needs rest after the last breeding. Six hours, breeder. Offspring: .petbreed`);
    const partnerUser = ctx.mentions[0] ? ctx.peace.db.users[ctx.mentions[0]] : null;
    const partnerPet = partnerUser ? ensureNovel(partnerUser).pet : null;
    if (ctx.mentions[0] && (!partnerPet || !partnerPet.branch))
      return R(`🐾 ${partnerUser?.name || 'Their'} pet has not branch-evolved — it cannot breed true. Wild mate instead: .petbreed breed <name> (no mention, +2 crystals).`);
    const cost = partnerPet ? 3 : 5;
    if (n.beastCrystals < cost)
      return R(`Breeding burns ${cost} beast crystals (${partnerPet ? 'partnered' : 'wild mate'}; have ${n.beastCrystals}). Hunt: .beastcrystal hunt`);
    const branches = Object.keys(PET_BRANCHES);
    const mateBranch = partnerPet ? partnerPet.branch
      : branches[Math.floor(ctx.peace.rng() * branches.length)];
    const matePower = partnerPet ? partnerPet.power : n.pet.power;
    const name = ctx.args.slice(1).filter(a => !a.startsWith('@')).join(' ') || 'Second Generation';
    n.beastCrystals -= cost; n.breedAt = Date.now();
    const form = gen2Form(n.pet.branch, mateBranch);
    const offspring = { name, form, gen: 2, lineage: `${n.pet.branch}+${mateBranch}`,
      parents: [n.pet.name, partnerPet ? partnerPet.name : 'wild ' + mateBranch + ' beast'],
      power: Math.round((n.pet.power + matePower) / 2 * 0.6) + 40, xp: 0, evolutions: 0, branch2: null };
    n.offspring.push(offspring); syncOffspring(j, n);
    const got = capStat(j, PET_BRANCHES[n.pet.branch][1], 1);
    return R(`🐾🥚 *SECOND GENERATION BORN — ${name}, a ${form}!* Lineage ${offspring.lineage} (${offspring.parents.join(' × ')}), power ${offspring.power}, fighting beside you (no party slot). Your ${PET_BRANCHES[n.pet.branch][1].toUpperCase()} +${got} (bond, capped).\nFeed it crystals: .petbreed feed · its own branch waits at 100 XP: .petbreed evolve apex|guardian|mystic`,
      ['.petbreed', '.petbreed feed']);
  }
  if (sub === 'feed') {
    const o = n.offspring[parseInt(ctx.args[1]) - 1] || n.offspring.at(-1);
    if (!o) return R('🐾 No offspring yet. Breed: .petbreed breed <name> [@user]');
    if (n.beastCrystals < 1) return R('No beast crystals to feed. .beastcrystal hunt');
    n.beastCrystals--; o.xp += 40;
    return R(`🐾💎 ${o.name} (${o.form}) devours a crystal: XP ${o.xp}. ${o.xp >= 100 && !o.branch2 ? 'Second-generation branch ready: .petbreed evolve apex|guardian|mystic' : ''}`, ['.petbreed evolve apex']);
  }
  if (sub === 'evolve') {
    const branch = (ctx.args[1] || '').toLowerCase(), o = n.offspring.at(-1);
    if (!o) return R('🐾 No offspring yet. Breed: .petbreed breed <name> [@user]');
    if (!GEN2_BRANCHES[branch])
      return R(`🐾 Second-generation branches for ${o.name} (${o.form}, XP ${o.xp}):\n` +
        Object.entries(GEN2_BRANCHES).map(([id, [label, stat]]) =>
          `.petbreed evolve ${id} — ${label} (+${stat.toUpperCase()} to you)`).join('\n') +
        `\nNeeds 100 XP + 2 beast crystals. The child chooses a shape neither parent had.`);
    if (o.branch2) return R(`${o.name} already chose the ${GEN2_BRANCHES[o.branch2][0]} branch. Branches lock — breed the next generation.`);
    if (o.xp < 100) return R(`${o.name} needs 100 XP to branch (have ${o.xp}). Feed: .petbreed feed`);
    if (n.beastCrystals < 2) return R(`Second-generation evolution burns 2 beast crystals (have ${n.beastCrystals}).`);
    n.beastCrystals -= 2; o.xp -= 100; o.evolutions++; o.branch2 = branch;
    o.form = `${GEN2_BRANCHES[branch][0]} ${o.form}`; o.power += 120;
    const got = capStat(j, GEN2_BRANCHES[branch][1], 2);
    syncOffspring(j, n);
    return R(`🐾🧬 *SECOND-GENERATION EVOLUTION — ${o.name} becomes ${o.form}!* Power ${o.power}, your ${GEN2_BRANCHES[branch][1].toUpperCase()} +${got} (bond, capped). Two bloodlines, one new shape.`, ['.petbreed', '.pet']);
  }
  return R(`🐾 *PET LINEAGE* — ${n.pet ? `${n.pet.name} (${n.pet.form}${n.pet.branch ? ', ' + n.pet.branch + ' branch' : ', unevolved'})` : 'no pet (.pet adopt <name>)'} · beast crystals ${n.beastCrystals}\n` +
    (n.offspring.length
      ? n.offspring.map((o, i) => `${i + 1}. ${o.name} — ${o.form} · gen ${o.gen} · ${o.lineage} · power ${o.power} · XP ${o.xp}${o.branch2 ? ' · ' + o.branch2 : ''}`).join('\n')
      : 'No offspring. Evolved pets breed second-generation branches: swift+armored = Sky-Fortress Tortoise, arcane+arcane = Void-Eyed Dragonling…') +
    `\nBreed: .petbreed breed <name> [@user] (3 crystals partnered, 5 wild) · feed: .petbreed feed · evolve: .petbreed evolve apex|guardian|mystic`,
    ['.petbreed breed Tempest', '.pet', '.beastcrystal hunt']);
}, ['breedpet', 'petlineage']);

// ── Higher-faction wars over spirit trees ────────────────────────────────
export const treeWarHp = tree => 400 + tree.level * 300;
cmd('factionwar', 'Higher-faction wars over spirit trees: declare, strike, defend, capture', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = REGIONS[(ctx.args[1] || '').toLowerCase()] ? (ctx.args[1] || '').toLowerCase() : j.region;
  const tree = w.trees[region], war = w.factionWars[region];
  const factionName = id => HIGHER_FACTIONS[id] ? HIGHER_FACTIONS[id][1] : 'the planter alone';
  if (sub === 'declare') {
    if (!n.higher.faction)
      return R('👑 Tree wars are higher-faction business. Pledge first: .higherfaction pledge <id> (Citizen/Foundation/fame 30).');
    if (!tree) return R(`🌳 No spirit tree in ${REGIONS[region].name} to war over. Plant one: .spirittree plant — then defend it.`);
    if (war) return R(`⚔️ A war already rages over the ${REGIONS[region].name} tree (${factionName(war.attacker)} vs ${factionName(war.defender)}, HP ${war.hp}/${war.maxHp}). Strike/defend: .factionwar strike|defend`);
    const ownerUser = ctx.peace.db.users[tree.owner];
    const defender = w.treeControl[region]
      || (ownerUser ? ensureNovel(ownerUser).higher.faction : null) || 'planter';
    const vendetta = vendettaActive(w, n.higher.faction, defender);
    if (!vendetta && Date.now() - (w.treeWarAt[region] || 0) < DAY && w.treeWarAt[region])
      return R(`🌳 The ${REGIONS[region].name} tree still heals from the last war. One day of peace per war — even factions let roots mend. (A vendetta waives this: .betrayal)`);
    if (defender === n.higher.faction)
      return R(`🌳 Your own ${factionName(defender)} already holds the ${REGIONS[region].name} tree. Harvest its owner share: .spirittree harvest`);
    const truce = pactActive(w, n.higher.faction, defender, 'truce');
    if (truce)
      return R(`🕊️ A tribute truce binds ${factionName(n.higher.faction)} and ${factionName(defender)} until ${new Date(truce.until).toDateString()} — no tree war between you while tribute holds. Pacts: .factionpact`);
    const hp = treeWarHp(tree);
    w.factionWars[region] = { region, attacker: n.higher.faction, defender, hp, maxHp: hp,
      shield: 0, attackers: {}, defenders: {}, names: {}, startedBy: ctx.from, at: Date.now() };
    w.chronicle2.unshift(`⚔️ ${factionName(n.higher.faction)} declares war for the ${REGIONS[region].name} spirit tree`);
    return R(`⚔️🌳 *FACTION WAR DECLARED — ${factionName(n.higher.faction)} marches on the ${REGIONS[region].name} spirit tree* (Lv${tree.level}, war HP ${hp}), held by ${factionName(defender)}.\nAttackers strike: .factionwar strike · defenders shield: .factionwar defend (shield ${Math.ceil(hp * 0.75)} repels). Capture transfers the tree and its harvest share.`,
      ['.factionwar strike', '.factionwar defend', '.spirittree']);
  }
  if (sub === 'strike' || sub === 'defend') {
    if (!war) return R(`⚔️ No war over the ${REGIONS[region].name} tree. Declare: .factionwar declare`);
    const attacking = sub === 'strike';
    const alliedAttack = pactActive(w, n.higher.faction, war.attacker, 'alliance');
    const alliedDefend = pactActive(w, n.higher.faction, war.defender, 'alliance');
    if (attacking && n.higher.faction !== war.attacker && !alliedAttack)
      return R(`⚔️ Only ${factionName(war.attacker)} pledged (or their allies: .factionpact) may strike in this war (you: ${n.higher.faction ? factionName(n.higher.faction) : 'unpledged'}). Declare your own war elsewhere, or defend.`);
    if (!attacking && n.higher.faction !== war.defender && !alliedDefend && tree?.owner !== ctx.from)
      return R(`🛡️ Only ${factionName(war.defender)} pledged, their allies, or the planter may defend this tree.`);
    if (!spendEnergy(j, 20)) return R(`⚡ Need 20 energy (have ${j.energy}).`);
    // Body + rank + pet: gear is combat-only and this is faction paper.
    // A vendetta against the other side sharpens every blow by 15%.
    const foeFaction = attacking ? war.defender : war.attacker;
    const vendetta = vendettaActive(w, n.higher.faction, foeFaction);
    const power = Math.round((bodyPower(ctx.u) + n.higher.rank * 40 + petServantPower(j))
      * (vendetta ? 1.15 : 1));
    n.higher.merit += 5;
    if (!attacking) {
      war.shield += power;
      war.defenders[ctx.from] = (war.defenders[ctx.from] || 0) + power;
      war.names[ctx.from] = ctx.u.name;
      if (war.shield >= war.maxHp * 0.75) {
        for (const id of Object.keys(war.defenders)) {
          const u = ctx.peace.db.users[id]; if (!u) continue;
          ensureNovel(u).higher.merit += 30; ensureNovel(u).fame += 4;
        }
        if (HIGHER_FACTIONS[war.defender]) w.treeControl[region] = war.defender;
        w.chronicle2.unshift(`🛡️ ${factionName(war.defender)} repelled the war for the ${REGIONS[region].name} tree`);
        delete w.factionWars[region]; w.treeWarAt[region] = Date.now();
        return R(`🛡️🏆 *WAR REPELLED — ${factionName(war.defender)} holds the ${REGIONS[region].name} spirit tree!* Shield ${war.shield} broke the assault. Defenders: +30 faction merit, fame +4. The tree remembers who stood under it.`, ['.spirittree harvest', '.higherfaction']);
      }
      return R(`🛡️ You shield the ${REGIONS[region].name} tree: +${power} shield (${war.shield}/${Math.ceil(war.maxHp * 0.75)} to repel) · faction merit +5.`, ['.factionwar defend', '.factionwar']);
    }
    const absorbed = Math.min(war.shield, power);
    war.shield -= absorbed; war.hp -= (power - absorbed);
    war.attackers[ctx.from] = (war.attackers[ctx.from] || 0) + power;
    war.names[ctx.from] = ctx.u.name;
    if (war.hp > 0)
      return R(`⚔️ You strike the ${REGIONS[region].name} tree guard: ${power} power${absorbed ? ` (${absorbed} eaten by shield)` : ''} · tree war HP ${war.hp}/${war.maxHp} · shield ${war.shield} · faction merit +5.`, ['.factionwar strike', '.factionwar']);
    // Capture: tree and harvest share pass to the attacking faction.
    for (const id of Object.keys(war.attackers)) {
      const u = ctx.peace.db.users[id]; if (!u) continue;
      ensureNovel(u).higher.merit += 30; ensureNovel(u).fame += 4;
    }
    const starter = ctx.peace.db.users[war.startedBy];
    tree.owner = war.startedBy; tree.ownerName = starter?.name || ctx.u.name;
    tree.health = Math.max(30, tree.health - 40);
    w.treeControl[region] = war.attacker;
    w.chronicle2.unshift(`⚔️ ${factionName(war.attacker)} captured the ${REGIONS[region].name} spirit tree`);
    delete w.factionWars[region]; w.treeWarAt[region] = Date.now();
    return R(`⚔️🏆 *TREE CAPTURED — ${factionName(war.attacker)} takes the ${REGIONS[region].name} spirit tree!* Planter rights pass to ${tree.ownerName}, faction control set, tree health ${tree.health}. Attackers: +30 faction merit, fame +4. Harvest the owner share: .spirittree harvest`, ['.spirittree harvest', '.higherfaction']);
  }
  const wars = Object.values(w.factionWars);
  return R(`⚔️🌳 *FACTION TREE WARS* — yours: ${n.higher.faction ? factionName(n.higher.faction) : 'unpledged (.higherfaction)'}\n` +
    (wars.length
      ? wars.map(x => `${REGIONS[x.region].name}: ${factionName(x.attacker)} vs ${factionName(x.defender)} · HP ${x.hp}/${x.maxHp} · shield ${x.shield}`).join('\n')
      : 'No wars raging. Spirit trees are territory — factions above sects fight over roots, not banners.') +
    `\nHere (${REGIONS[region].name}): ${tree ? `tree Lv${tree.level} by ${tree.ownerName} · control ${w.treeControl[region] ? factionName(w.treeControl[region]) : 'planter'}` : 'no tree (.spirittree plant)'}\nDeclare: .factionwar declare [region] · strike/defend: .factionwar strike|defend`,
    ['.factionwar declare', '.higherfaction', '.spirittree']);
}, ['treewar', 'higherwar']);

// ── Reincarnation / legacy heir on death ─────────────────────────────────
export const legacyPointsFor = (j, n) =>
  10 + j.realm * 8 + Math.floor(n.fame / 10) + n.generation * 5;
cmd('reincarnate', 'Legacy heir + reincarnation: death passes the line to your heir', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'heir' || sub === 'prepare') {
    const name = ctx.args.slice(1).join(' ');
    if (j.realm < 2)
      return R('👑 A legacy heir unlocks at Foundation Establishment — your line must be worth inheriting (.legacy heir agrees).');
    if (!name) return R('Usage: .reincarnate heir <heir name> — name who carries the line when death comes');
    n.heir = { name, at: Date.now() }; j.flags.heirNamed = true;
    return R(`👑 *Legacy heir named: ${name}.* Titles, fame, citizen standing, pet and chronicle pass down. When death takes you (.explore odds: .deathodds), claim the line: .reincarnate claim`, ['.reincarnate', '.legacy']);
  }
  if (sub === 'claim') {
    if (!n.heir) return R('👑 No heir named — death would end the line. Name one while you live: .reincarnate heir <name> (Foundation+)');
    if (j.deaths <= n.deathsAccounted)
      return R(`👑 ${n.heir.name} waits, but you still live (deaths ${j.deaths}, accounted ${n.deathsAccounted}). Reincarnation is claimed after a death, not instead of living.`);
    const rival = n.rivalHeir && !n.rivalHeir.defeated ? n.rivalHeir : null;
    // Wave 6 heir factions (.heirfaction) stand behind the succession:
    // a true-heir court adds legacy, a rival court adds it only when the
    // rival was defeated in life.
    const factionBonus = n.heirFaction === 'true' ? 3
      : n.heirFaction === 'rival' && n.rivalHeir?.defeated ? 3 : 0;
    const gain = Math.floor(legacyPointsFor(j, n) * (rival ? 0.5 : 1))
      + (n.rivalHeir?.defeated ? 5 : 0) + factionBonus; // contested succession halves the legacy
    const fromRealm = REALMS[j.realm];
    n.legacyPts += gain; n.generation++; n.reincarnations++;
    n.deathsAccounted = j.deaths;
    j.realm = Math.max(0, j.realm - 2); j.stage = 1; j.qi = 0;
    j.bankedQi = Math.floor((j.bankedQi || 0) / 2);
    for (const k of Object.keys(j.stats)) j.stats[k] = Math.max(5, Math.floor(j.stats[k] * 0.7));
    j.injury = 0; n.impurity = Math.floor(n.impurity / 2);
    n.hunger = 100; n.crippled = false; n.pillBonus = 0;
    n.fame = Math.floor(n.fame * 0.8);
    if (!n.titles.includes('Reborn')) n.titles.push('Reborn');
    // Heir talent inheritance: a bequest made in life (.pastlife bequeath)
    // passes whole; unbequeathed talent passes thinned. Strongest-stat
    // bequest settles into the young body; past-life quests reopen.
    const bequest = n.heirTalent;
    const passed = inheritedTalent(bequest?.talent || j.talent, !!bequest && !rival);
    let inheritance = '';
    if (passed) {
      j.talent = passed; n.inheritedTalent = passed;
      inheritance = `\n🧬 Heir talent inherited: *${passed.name}* (cultivation ×${passed.mult.toFixed(2)}${bequest ? ', bequeathed whole' : ', thinned by death — bequeath in life: .pastlife bequeath'}).`;
    }
    if (bequest?.stat) {
      const got = capStat(j, bequest.stat, 3);
      inheritance += ` Ancestor's ${bequest.stat.toUpperCase()} settles in: +${got} (capped).`;
    }
    if (bequest?.trait && !n.traits.includes(bequest.trait)) n.traits.push(bequest.trait);
    n.heirTalent = null;
    if (rival) inheritance += ` ⚔️ Rival heir *${rival.name}* contested the succession — legacy halved, talent thinned. Defeat the next rival in life: .rivalheir challenge.`;
    n.rivalHeir = null; // a new generation, a new succession
    n.pastLife = { gen: n.generation, stage: 0, fragments: n.pastLife.fragments };
    return R(`👑🕊️ *REINCARNATION — generation ${n.generation}.* ${n.heir.name} takes up the line where death cut it (${fromRealm} → ${REALMS[j.realm]} Stage 1: the body is young, the memory is old).\nLegacy points +${gain} (${n.legacyPts}) · stats tempered to 70% · fame, titles, citizen standing, pet${n.offspring.length ? ' and offspring' : ''} inherited · impurity halved, wounds gone.${inheritance}\nPast-life memories stir: .pastlife remember · Spend legacy: .reincarnate spend <stat|enlighten|citizen> · name the next heir: .reincarnate heir <name>`,
      ['.reincarnate spend wil', '.reincarnate heir', '.cultivate']);
  }
  if (sub === 'spend') {
    const what = (ctx.args[1] || '').toLowerCase();
    if (n.legacyPts < 5) return R(`Legacy spending costs 5 legacy points (have ${n.legacyPts}). Earn them by dying well: .reincarnate claim after a death.`);
    if (j.stats[what] !== undefined) {
      n.legacyPts -= 5;
      const got = capStat(j, what, 2);
      return R(`👑 Ancestral memory settles into the young body: ${what.toUpperCase()} +${got} (vessel cap ${statCapFor(j)}). Legacy points ${n.legacyPts}.`, ['.reincarnate']);
    }
    if (what === 'enlighten') {
      n.legacyPts -= 5; n.enlightenment = Math.min(100, n.enlightenment + 20);
      return R(`👑 The heir remembers the tablet: comprehension ${n.enlightenment}%. Legacy points ${n.legacyPts}.`, ['.enlighten', '.breakthrough']);
    }
    if (what === 'citizen') {
      n.legacyPts -= 5; n.citizen.pts += 20; n.citizen.lifetime += 20;
      return R(`👑 The settlement honours the name: citizen pts +20 (${n.citizen.pts} spendable). Legacy points ${n.legacyPts}. Build: .settlementbuild`, ['.settlementbuild']);
    }
    return R('Usage: .reincarnate spend <str|agi|vit|int|luck|per|cha|wil|enlighten|citizen> (5 legacy pts)');
  }
  return R(`👑 *REINCARNATION / LEGACY HEIR* — generation ${n.generation} · heir ${n.heir ? `*${n.heir.name}*` : 'unnamed'} · deaths ${j.deaths} (accounted ${n.deathsAccounted}) · legacy points ${n.legacyPts} · reincarnations ${n.reincarnations}\n` +
    `${j.deaths > n.deathsAccounted && n.heir ? '💀 A death waits unclaimed — the heir can take the line: .reincarnate claim\n' : ''}` +
    `Death is a door, not a wall: the heir inherits fame/titles/citizen standing/pet at realm −2, stats 70%, and legacy points (now worth ${legacyPointsFor(j, n)}).\nName heir: .reincarnate heir <name> (Foundation+) · claim after death: .reincarnate claim · spend: .reincarnate spend <stat|enlighten|citizen>`,
    ['.reincarnate heir Ashen', '.reincarnate claim', '.deathodds']);
}, ['reincarnation', 'rebirth']);


// ── Wave 4: natives, parties, mayors, bosses, antidotes, apex, pacts ────
// Higher-world native sects + immortal-market auction tier, guild S-rank
// raid parties (tag demotion on failed assessments lives in .guildtag),
// settlement mayor elections + building decay/repair after beast tides,
// beast-tide boss wave + tide-scarred regions, pill-poison antidote
// recipes + impurity-cleansing physique traits, pet third-generation
// apex fusion + breeding market, faction-war alliances/tribute truces +
// tree-heart theft, reincarnation past-life memory quests + heir talent
// inheritance. All composed into wave 1–3 state. VIP dormant, gear
// combat-only (raids/boss/theft grade the body), body levels.
const repairBuilding = (ctx, id) => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx);
  const region = j.region, town = (w.buildings[region] ??= {}), b = BUILDINGS[id];
  if (!b) return R('Usage: .settlementbuild repair <' + Object.keys(BUILDINGS).join('|') + '> (or .mayor repair <id>)');
  const level = town[id] || 0;
  if (!level) return R(`${b[0]} No ${b[1]} stands in ${REGIONS[region].name} to repair. Build: .settlementbuild build ${id}`);
  const condition = buildingCondition(w, region, id);
  if (condition >= 100) return R(`${b[0]} *${b[1]}* Lv${level} is sound (condition 100). The tide has not touched it — yet.`);
  const isMayor = w.mayors[region]?.mayor === ctx.from;
  const cost = Math.ceil(repairCost(condition) * (isMayor ? 0.5 : 1));
  if (n.citizen.pts < cost)
    return R(`Repairing ${b[1]} (condition ${condition}${condition < 50 ? ', half effect' : ''}) costs ${cost} citizen points${isMayor ? ' (mayor rate)' : ''} (spendable ${n.citizen.pts}). Serve: .settlement serve`);
  if (!spendEnergy(j, 10)) return R(`⚡ Need 10 energy to haul timbers (have ${j.energy}).`);
  n.citizen.pts -= cost;
  (w.buildingHealth[region] ??= {})[id] = 100;
  n.citizen.lifetime += 5; n.fame += 1; // repair is citizenship too
  return R(`🏘️🔧 *${b[0]} ${b[1]} Lv${level} repaired in ${REGIONS[region].name}* — condition ${condition} → 100, full effect restored. Spent ${cost} citizen points${isMayor ? ' (mayor rate: the town works for its mayor)' : ''}, lifetime +5, fame +1. What the tide broke, citizens mend.`,
    ['.settlementbuild', '.mayor', '.beasttide']);
};

// ── Higher-world native sects + immortal-market auction tier ─────────────
// The eight higher factions are lower-world powers reaching up; these
// sects are NATIVE beyond the gate — you join standing on their ground,
// in their region, at the realm that region demands. Their market trades
// in spirit stones, not mortal cash, at a tier above .auctionhouse.
export const IMMORTAL_SECTS = {
  jadecourt: { name: 'Jade Court Sect', icon: '🟢', region: 'jadeheaven', stat: 'wil',
    desc: 'Native immortals of the Jade Steps. Law written in green stone.' },
  drownedstar: { name: 'Drowned Star Palace', icon: '🌊', region: 'starfall', stat: 'int',
    desc: 'Palace beneath the Starfall Sea, lit by drowned constellations.' },
  voidwardens: { name: 'Shattered Void Wardens', icon: '🪞', region: 'shatteredvoid', stat: 'agi',
    desc: 'They patrol the cracks in reality and charge reality rent.' },
  daoremnant: { name: 'Primordial Dao Remnant', icon: '☯️', region: 'primordial', stat: 'per',
    desc: 'Older than the first sect. They remember gods as children.' },
};
export const IMMORTAL_RANKS = ['Outer Disciple', 'Inner Disciple', 'Core Disciple', 'Native Elder', 'Sect Heir'];
export const immortalRankFor = merit =>
  Math.min(IMMORTAL_RANKS.length - 1, Math.floor(Math.sqrt(Math.max(0, merit) / 60)));
cmd('immortalsect', 'Higher-world native sects beyond the gate + immortal-market auction (stones)', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const sect = n.immortalSect.id ? IMMORTAL_SECTS[n.immortalSect.id] : null;
  const inHigher = !!n.higherRegion;
  if (sub === 'join') {
    const id = (ctx.args[1] || '').toLowerCase(), s = IMMORTAL_SECTS[id];
    if (!s) return R('Usage: .immortalsect join <' + Object.keys(IMMORTAL_SECTS).join('|') + '>');
    if (!w.gateOpen)
      return R('🌌 The world gate is sealed — native sects are a rumour until the first ascension opens it (.ascension). Nobody joins a sect they cannot reach.');
    if (n.higherRegion !== s.region)
      return R(`${s.icon} The *${s.name}* is native to ${HIGHER_REGIONS[s.region].name} — stand on their ground to join: .higherworld travel ${s.region} (demands ${REALMS[HIGHER_REGIONS[s.region].realm]}). Lower-world pledges are .higherfaction; this is the real roof.`);
    if (n.immortalSect.id === id) return R(`Already ${IMMORTAL_RANKS[n.immortalSect.rank]} of the ${s.name} (merit ${n.immortalSect.merit}).`);
    if (n.immortalSect.id) {
      if (j.rep < 10) return R(`Leaving the ${sect.name} for another native sect costs 10 rep (you ${j.rep}). Natives remember oath-breakers longer than mortals live.`);
      j.rep -= 10; n.immortalSect.merit = 0; n.immortalSect.rank = 0;
    }
    n.immortalSect = { id, merit: 0, rank: 0, joinedAt: Date.now(), stipendAt: 0 };
    n.fame += 5;
    return R(`${s.icon}✨ *Joined the ${s.name}* — native beyond the gate, ${IMMORTAL_RANKS[0]}. ${s.desc}\nFame +5. Tribute stones/crystals to rank: .immortalsect tribute stones 50 · explore their ground for merit: .higherworld explore · market: .immortalsect market`,
      ['.immortalsect', '.immortalsect tribute stones 50', '.higherworld explore']);
  }
  if (sub === 'tribute') {
    if (!sect) return R('Join a native sect first, standing in its region: .immortalsect join <id>');
    const kind = (ctx.args[1] || '').toLowerCase(), qty = Math.max(1, parseInt(ctx.args[2]) || 1);
    if (!['stones', 'crystals'].includes(kind)) return R('Usage: .immortalsect tribute stones|crystals <qty>');
    const held = kind === 'stones' ? j.stones : n.beastCrystals;
    if (held < qty) return R(`You hold ${held} ${kind}.`);
    if (kind === 'stones') j.stones -= qty; else n.beastCrystals -= qty;
    // Wave 8 sect-heir tribute decree (.sectregalia decree tribute).
    const tributeDecree = sectDecreeActive(w, n.immortalSect.id)?.id === 'tribute';
    const merit = Math.round(qty * (kind === 'crystals' ? 4 : 1)
      * (tributeDecree ? 1.25 : 1));
    n.immortalSect.merit += merit;
    const rank = immortalRankFor(n.immortalSect.merit);
    let boon = '';
    if (rank > n.immortalSect.rank) {
      n.immortalSect.rank = rank;
      const got = capStat(j, sect.stat, 2); gainQi(ctx.u, 150 * rank);
      boon = `\n⬆️ *${IMMORTAL_RANKS[rank]} of the ${sect.name}!* Boon: ${sect.stat.toUpperCase()} +${got} (vessel-capped), +${150 * rank} qi.`;
    }
    return R(`${sect.icon} Tribute accepted beyond the gate: ${qty} ${kind} → +${merit} native merit (${n.immortalSect.merit}) · ${IMMORTAL_RANKS[n.immortalSect.rank]}.${boon}`, ['.immortalsect']);
  }
  if (sub === 'stipend') {
    if (!sect) return R('No native sect, no stipend. Join beyond the gate: .immortalsect');
    if (!inHigher) return R(`${sect.icon} The ${sect.name} pays stipends beyond the gate. Cross first: .higherworld travel ${sect.region}`);
    if (Date.now() - n.immortalSect.stipendAt < DAY && n.immortalSect.stipendAt)
      return R('Native stipend already drawn today. Tomorrow, disciple.');
    n.immortalSect.stipendAt = Date.now();
    const controlBonus = Object.values(w.nativeControl || {}).includes(n.immortalSect.id) ? 1.5 : 1; // holding any native ground (home or seized)
    // Wave 8 sect-heir stipend decree (.sectregalia decree stipend).
    const stipendDecree = sectDecreeActive(w, n.immortalSect.id)?.id === 'stipend' ? 1.25 : 1;
    const stones = Math.round((40 + n.immortalSect.rank * 40) * controlBonus * stipendDecree);
    const crystals = 1 + n.immortalSect.rank;
    j.stones += stones; n.beastCrystals += crystals;
    return R(`${sect.icon}💎 Native stipend (${IMMORTAL_RANKS[n.immortalSect.rank]} of the ${sect.name}): +${stones} stones · +${crystals} beast crystals${controlBonus > 1 ? ' (your sect controls native ground: stipend +50% — .nativewar)' : ''}${stipendDecree > 1 ? ' (💎 Sect-Heir Stipend Decree +25% — .sectregalia)' : ''}. Immortals pay in what mortals hoard.`, ['.immortalsect market']);
  }
  // Immortal-market auction tier: stones-denominated, higher world only,
  // 10% increments, 10% fee burned to the gate. Mortal cash is refused.
  if (sub === 'market' || sub === 'consign' || sub === 'bid' || sub === 'close') {
    const action = sub === 'market' ? (ctx.args[1] || '').toLowerCase() : sub;
    const argAt = sub === 'market' ? 2 : 1;
    if (!inHigher)
      return R('🌌🏛️ The immortal market sits beyond the ascension gate — mortal cash and mortal feet stay below. Cross: .higherworld travel <region>, then .immortalsect market');
    const stockOf = (jj, nn) => ({ crystals: nn.beastCrystals, cores: jj.cores, herbs: jj.mats.herbs, ore: jj.mats.ore });
    const move = (jj, nn, kind, delta) => {
      if (kind === 'crystals') nn.beastCrystals += delta;
      else if (kind === 'cores') jj.cores += delta;
      else jj.mats[kind] += delta;
    };
    if (action === 'consign') {
      const kind = (ctx.args[argAt] || '').toLowerCase();
      const qty = parseInt(ctx.args[argAt + 1]) || 0, start = parseInt(ctx.args[argAt + 2]) || 0;
      if (!(kind in stockOf(j, n)) || qty <= 0 || start < 50)
        return R('Usage: .immortalsect market consign <crystals|cores|herbs|ore> <qty> <startStones≥50> — the immortal tier opens at 50 stones, no mortal lots');
      if (stockOf(j, n)[kind] < qty) return R(`You hold ${stockOf(j, n)[kind]} ${kind}.`);
      move(j, n, kind, -qty);
      const lot = { id: w.seq++, kind, qty, price: start, seller: ctx.from, sellerName: ctx.u.name, bidder: null, bidderName: null, region: n.higherRegion, at: Date.now() };
      w.immortalLots.push(lot);
      return R(`🌌🏛️ Immortal lot #${lot.id} consigned in ${HIGHER_REGIONS[n.higherRegion].name}: ${qty} ${kind}, opens ${start} stones. Increments 10%, fee 10% burned to the gate. Bid: .immortalsect market bid ${lot.id} <stones>`, ['.immortalsect market']);
    }
    if (action === 'bid') {
      const lot = w.immortalLots.find(x => x.id === parseInt(ctx.args[argAt]));
      const amount = parseInt(ctx.args[argAt + 1]) || 0;
      if (!lot || !amount) return R('Usage: .immortalsect market bid <lot> <stones>');
      if (lot.seller === ctx.from) return R('No bidding on your own lot. The natives see everything.');
      const min = lot.bidder ? Math.ceil(lot.price * 1.1) : lot.price;
      if (amount < min) return R(`Minimum bid ${min} stones (10% increments at the immortal tier).`);
      if (j.stones < amount) return R(`You hold ${j.stones} stones; ${amount} escrows while you lead. Explore: .higherworld explore`);
      if (lot.bidder) { const prev = ctx.peace.db.users[lot.bidder]; if (prev) ensureJ(prev).stones += lot.price; }
      j.stones -= amount; lot.price = amount; lot.bidder = ctx.from; lot.bidderName = ctx.u.name;
      return R(`🌌🔨 Leading immortal lot #${lot.id} (${lot.qty} ${lot.kind}) at ${amount} stones, escrowed. Seller closes: .immortalsect market close ${lot.id}`, ['.immortalsect market']);
    }
    if (action === 'close') {
      const lot = w.immortalLots.find(x => x.id === parseInt(ctx.args[argAt]));
      if (!lot || lot.seller !== ctx.from) return R('Only the seller closes an immortal lot.');
      w.immortalLots = w.immortalLots.filter(x => x !== lot);
      if (!lot.bidder) { move(j, n, lot.kind, lot.qty); return R(`🌌 Immortal lot #${lot.id} unsold — ${lot.qty} ${lot.kind} returned.`); }
      const fee = Math.round(lot.price * 0.1), net = lot.price - fee;
      j.stones += net;
      const buyer = ctx.peace.db.users[lot.bidder];
      if (buyer) move(ensureJ(buyer), ensureNovel(buyer), lot.kind, lot.qty);
      n.fame += 4;
      if (sect) n.immortalSect.merit += 10;
      return R(`🌌🔨 *IMMORTAL LOT SOLD* #${lot.id}: ${lot.qty} ${lot.kind} to ${lot.bidderName} for ${lot.price} stones · gate fee ${fee} burned · you net ${net} stones · fame +4${sect ? ' · native merit +10' : ''}`,
        ['.immortalsect market', '.immortalsect']);
    }
    return R(`🌌🏛️ *IMMORTAL MARKET — ${HIGHER_REGIONS[n.higherRegion].name}* · stones only, 10% increments, 10% gate fee · you hold ${j.stones} stones\n` +
      (w.immortalLots.length
        ? w.immortalLots.map(l => `#${l.id} ${l.qty} ${l.kind} · ${l.price} stones${l.bidderName ? ` · leading ${l.bidderName}` : ''} · seller ${l.sellerName}`).join('\n')
        : 'No lots standing. The natives are watching what you consign first.') +
      `\nConsign: .immortalsect market consign crystals 5 200 · bid: .immortalsect market bid <lot> <stones> · close: .immortalsect market close <lot>\nMortal lots stay below: .auctionhouse`,
      ['.immortalsect market consign crystals 5 200', '.higherworld explore']);
  }
  return R(`🌌 *HIGHER-WORLD NATIVE SECTS* — gate ${w.gateOpen ? 'OPEN' : 'SEALED (.ascension)'} · you stand ${inHigher ? `in *${HIGHER_REGIONS[n.higherRegion].name}*` : 'in the lower world'}\n` +
    Object.entries(IMMORTAL_SECTS).map(([id, s]) =>
      `${n.immortalSect.id === id ? '✅' : n.higherRegion === s.region ? '▫️' : '🔒'} ${s.icon} ${s.name} (.immortalsect join ${id}) — native to ${HIGHER_REGIONS[s.region].name}, demands ${REALMS[HIGHER_REGIONS[s.region].realm]}, boon +${s.stat.toUpperCase()}. ${s.desc}`).join('\n') +
    `\nYours: ${sect ? `${sect.name} · ${IMMORTAL_RANKS[n.immortalSect.rank]} · merit ${n.immortalSect.merit}` : 'none — join standing in their region'}\nTribute: .immortalsect tribute stones|crystals <qty> · stipend: .immortalsect stipend · immortal market: .immortalsect market`,
    ['.higherworld', '.immortalsect market', '.higherfaction']);
}, ['nativesect', 'immortalmarket']);

// ── Guild S-rank raid parties ────────────────────────────────────────────
// The board's S quest is solo paper; the raid is a party: an S-tag leader
// opens it, A-tag-or-better adventurers join, and the boss grades bodies
// (gear stays home, pets fight). Failed assessments demote tags in
// .guildtag assess — paper the body cannot cash is taken back.
export const guildRaidHp = members => 9000 + members * 2500;
const gradeIdx = grade => GUILD_GRADES.findIndex(([g]) => g === (grade || 'F'));
cmd('guildraid', 'Guild S-rank raid party: S-tag leader, A+ party, boss grades bodies', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const raid = w.guildRaid;
  if (sub === 'open' || sub === 'start') {
    if (raid) return R(`🏷️🐉 An S-rank raid already rages (${Object.keys(raid.party).length} in party, boss ${raid.hp}/${raid.maxHp} HP). Join: .guildraid join · strike: .guildraid strike`);
    if (n.guildTag !== 'S')
      return R(`🏷️🔒 Only an *S-tag* adventurer opens an S-rank raid (your tag: ${n.guildTag || 'unassessed'}). The board reads paper; the raid reads the leader's paper first. Climb: .guildtag assess · .guildboard`);
    if (!spendEnergy(j, 25)) return R(`⚡ Need 25 energy to open the raid (have ${j.energy}).`);
    const hp = guildRaidHp(1);
    w.guildRaid = { leader: ctx.from, leaderName: ctx.u.name, hp, maxHp: hp,
      pool: 8000000, party: { [ctx.from]: 0 }, names: { [ctx.from]: ctx.u.name },
      roles: {}, strikes: 0, enraged: false, marks: 0, shield: 0, at: Date.now() };
    w.chronicle2.unshift(`🏷️ S-rank raid opened by ${ctx.u.name}`);
    return R(`🏷️🐉 *S-RANK RAID OPEN — the Abyss Court's drowned general rises!* Leader ${ctx.u.name} (S-tag), boss HP ${hp} (scales +2500 per party member), pool ${fmt(8000000)} split by contribution.\nA-tag or better, join the party: .guildraid join · strike with the body: .guildraid strike (20 energy, gear stays home, pets fight)`,
      ['.guildraid join', '.guildraid strike']);
  }
  if (sub === 'join') {
    if (!raid) return R('🏷️ No raid open. An S-tag leader opens one: .guildraid open');
    if (raid.party[ctx.from] !== undefined) return R(`Already in the party (${Object.keys(raid.party).length} strong). Strike: .guildraid strike`);
    if (gradeIdx(n.guildTag) < gradeIdx('A'))
      return R(`🏷️🔒 S-rank parties take *A-tag or better* (your tag: ${n.guildTag || 'unassessed'}). Real power does not substitute — the guild trusts paper, and failed assessments demote it. Assess: .guildtag assess`);
    raid.party[ctx.from] = 0; raid.names[ctx.from] = ctx.u.name;
    raid.hp += 2500; raid.maxHp += 2500; raid.pool += 2000000;
    return R(`🏷️⚔️ ${ctx.u.name} (${n.guildTag}-tag) joins the S-rank party — ${Object.keys(raid.party).length} strong. Boss HP ${raid.hp}/${raid.maxHp}, pool ${fmt(raid.pool)}. Strike: .guildraid strike`, ['.guildraid strike']);
  }
  if (sub === 'strike') {
    if (!raid) return R('🏷️ No raid open. .guildraid open (S-tag leader)');
    if (raid.party[ctx.from] === undefined) return R('🏷️ You are not in this party. A-tag or better: .guildraid join');
    if (!spendEnergy(j, 20)) return R(`⚡ Need 20 energy (have ${j.energy}).`);
    raid.roles ??= {}; raid.strikes = (raid.strikes || 0) + 1;
    raid.marks ??= 0; raid.shield ??= 0;
    const role = raid.roles[ctx.from];
    let damage = Math.round((bodyPower(ctx.u) + petServantPower(j)) * (0.9 + ctx.peace.rng() * 0.2));
    let roleNote = '';
    // Wave 6 role synergies (.raidhard): composed parties hit harder.
    const synergies = raidSynergies(raid.roles).map(([id]) => id);
    // Wave 7 drafting/curses/ultimates (.raiddraft): synergy strikes
    // charge the party ultimate; curses bite in the affix block below.
    // Wave 8 curse-breaking rites (.raidbanphase rite) stop the bite.
    // Wave 10 curse fusion (.cursefusion fuse): a fused second curse
    // bites beside the sealed one; breaking stops both.
    const curses = raid.curseBroken ? []
      : [raid.draft?.curse, raid.draft?.fusedCurse].filter(Boolean);
    const curse = curses[0] || null;
    if (synergies.length) {
      raid.ultCharge = (raid.ultCharge || 0) + synergies.length;
      if (raid.ultCharge >= ULTIMATE_CHARGE)
        roleNote += ` (🌟 synergy ultimate READY ${raid.ultCharge}/${ULTIMATE_CHARGE} — .raiddraft ultimate)`;
    }
    if (synergies.includes('trinity') && !curses.includes('silence')) {
      damage = Math.round(damage * 1.1);
      roleNote += ' (✨ trinity synergy +10%)';
    } else if (synergies.includes('trinity')) {
      roleNote += ' (🤐 silence curse: trinity bonus silenced)';
    }
    if (curses.includes('bloodmoon')) {
      damage = Math.round(damage * 1.1);
      roleNote += ' (🌕 bloodmoon +10%)';
    }
    if (role === 'vanguard') {
      damage = Math.round(damage * 1.25);
      roleNote += ' (🛡️ vanguard +25%)';
      if (synergies.includes('spearhead')) {
        damage = Math.round(damage * 1.1);
        roleNote += ' (🗡️ spearhead synergy +10%)';
      }
    }
    if (role === 'tactician') {
      raid.marks = Math.min(5, raid.marks + 1);
      roleNote += ` (♟️ tactician mark ${raid.marks}/5 — marks cancel enrage resistance)`;
    }
    if (role === 'support') {
      let shield = Math.round(damage * 0.8);
      if (curses.includes('ironroot')) shield = Math.round(shield / 2); // ironroot curse
      if (synergies.includes('bulwark')) shield = Math.round(shield * 1.25); // bulwark synergy
      raid.shield += shield;
      for (const id of Object.keys(raid.party)) {
        const pu = ctx.peace.db.users[id];
        if (pu) ensureJ(pu).injury = Math.max(0, (ensureJ(pu).injury || 0) - 1);
      }
      damage = Math.round(damage * 0.5);
      roleNote += ` (🪷 support: +${shield} party shield, party injury eased)`;
      raid.party[ctx.from] += shield; // support contribution counts
    }
    let enrageNote = '';
    // Wave 6 hard-mode affixes (.raidhard set): armored eats unmarked
    // damage; thorns punish strikers the shield/support cannot cover.
    const affixes = raid.hard?.affixes || [];
    if (affixes.includes('armored')) {
      if (raid.marks > 0) { raid.marks--; enrageNote += ' 🪨 Tactician mark cracks the armor.'; }
      else { damage = Math.round(damage * 0.85); enrageNote += ' 🪨 Armored affix resists 15% (marks crack it).'; }
    }
    if (affixes.includes('thorns') && role !== 'support') {
      if (raid.shield >= 100) { raid.shield -= 100; enrageNote += ' 🌵 Party shield eats the thorns.'; }
      else { j.injury = (j.injury || 0) + 1; enrageNote += ' 🌵 Thorns affix: injury +1.'; }
    }
    if (raid.enraged) {
      if (raid.marks > 0) { raid.marks--; enrageNote = ' ♟️ Mark spent — enrage resistance cancelled.'; }
      else { damage = Math.round(damage * 0.8); enrageNote = ' 🔥 ENRAGED boss resists 20% (tactician marks cancel it: .raidrole).'; }
      // Enrage mauling: support shield eats it, else a vanguard absorbs
      // it for the party, else the striker takes it.
      if (raid.shield >= 200) { raid.shield -= 200; enrageNote += ' 🪷 Shield eats the mauling.'; }
      else if (Object.values(raid.roles).includes('vanguard') && role !== 'vanguard')
        enrageNote += ' 🛡️ Your vanguard absorbs the mauling.';
      else { j.injury = (j.injury || 0) + 1; enrageNote += ' 💀 Enrage mauls you: injury +1.'; }
    }
    // Wave 7 curses that answer the blow itself (.raiddraft).
    if (curses.includes('bloodmoon') && role !== 'support') {
      if (raid.shield >= 150) { raid.shield -= 150; enrageNote += ' 🌕 Party shield eats the bloodmoon.'; }
      else { j.injury = (j.injury || 0) + 1; enrageNote += ' 🌕 Bloodmoon curse: injury +1.'; }
    }
    raid.hp -= damage; raid.party[ctx.from] += damage;
    if (curses.includes('voidhunger') && raid.hp > 0) {
      if (role === 'support') enrageNote += ' 🕳️ Support starves the void-hunger.';
      else {
        raid.hp = Math.min(raid.maxHp, raid.hp + 50);
        enrageNote += ' 🕳️ Void-hunger curse: boss heals 50.';
      }
    }
    // Vampiric affix: the boss drinks the blow back unless support struck.
    if (affixes.includes('vampiric') && raid.hp > 0) {
      if (role === 'support') enrageNote += ' 🩸 Support denies the vampiric drain.';
      else {
        const healed = Math.round(damage * 0.1);
        raid.hp = Math.min(raid.maxHp, raid.hp + healed);
        enrageNote += ` 🩸 Vampiric affix: boss heals ${healed}.`;
      }
    }
    const cores = 8; j.cores += cores;
    if (raid.hp > 0) {
      if (!raid.enraged && raid.hp <= raidEnrageThreshold(raid)) {
        raid.enraged = true; raid.pool = Math.round(raid.pool * 1.25);
        enrageNote += `\n🔥👹 *THE DROWNED GENERAL ENRAGES* (below ${affixes.includes('frenzied') ? '50' : '30'}% HP${affixes.includes('frenzied') ? ' — frenzied affix' : ''})! Damage resisted, strikers mauled, pool +25% (${fmt(raid.pool)}). Roles answer it: .raidrole vanguard|support|tactician`;
      }
      return R(`🏷️⚔️ You strike the drowned general: *${damage} damage* (body + pet; gear stayed home)${roleNote} · boss ${raid.hp}/${raid.maxHp} HP · +${cores} cores · your contribution ${raid.party[ctx.from]}.${enrageNote}`, ['.guildraid strike', '.guildraid']);
    }
    const rows = Object.entries(raid.party).sort((a, b) => b[1] - a[1]);
    const total = rows.reduce((sum, [, d]) => sum + d, 0) || 1;
    for (const [id, dmg] of rows) {
      const u = ctx.peace.db.users[id]; if (!u) continue;
      u.wallet += Math.round(raid.pool * dmg / total);
      const rn = ensureNovel(u);
      rn.guildMerit += 80; rn.guildRaidsDone++; rn.fame += 8; rn.beastCrystals += 3;
      rn.citizen.pts += 15; rn.citizen.lifetime += 15;
      if (affixes.length) { // hard-mode clear pays on top (.raidhard)
        rn.guildMerit += 20 * affixes.length; rn.fame += 2 * affixes.length;
        rn.beastCrystals += 2 * affixes.length; rn.raidHardClears++;
      }
    }
    w.raidsCleared++;
    w.chronicle2.unshift(`🏷️ S-rank raid cleared by ${rows.map(([id]) => raid.names[id]).join(', ')}`);
    const summary = rows.map(([id, dmg]) => `${raid.names[id]} ${dmg} dmg → ${fmt(Math.round(raid.pool * dmg / total))}`).join(' · ');
    const hardNote = affixes.length
      ? ` HARD MODE (${affixes.join(', ')}) cleared: extra merit +${20 * affixes.length}, fame +${2 * affixes.length}, +${2 * affixes.length} crystals each.` : '';
    w.guildRaid = null;
    return R(`🏷️🏆 *S-RANK RAID CLEARED — the drowned general sinks for good!* Final blow ${damage}. Pool split: ${summary}.${hardNote}\nEvery raider: guild merit +80, fame +8, +3 beast crystals, citizen pts +15. Raids cleared: ${w.raidsCleared}. S paper, S party, S proof.`,
      ['.guildraid open', '.guildboard', '.guildtag']);
  }
  return R(`🏷️🐉 *GUILD S-RANK RAID* — your tag *${n.guildTag || 'unassessed'}* · real body ${guildGrade(bodyPower(ctx.u))}-rank · guild merit ${n.guildMerit} · raids cleared by you ${n.guildRaidsDone} · demotions ${n.guildDemotions}\n` +
    (raid
      ? `LIVE: leader ${raid.leaderName} · party ${Object.entries(raid.party).map(([id, d]) => `${raid.names[id]} ${d}`).join(' · ')} · boss ${raid.hp}/${raid.maxHp} HP · pool ${fmt(raid.pool)}\nJoin (A+ tag): .guildraid join · strike: .guildraid strike`
      : 'No raid open. An S-tag leader opens one; A-tag or better joins; the boss grades bodies, never gear.\nOpen: .guildraid open') +
    `\nSolo paper: .guildboard · assessments climb one grade — and failed ones demote: .guildtag assess`,
    ['.guildraid open', '.guildboard', '.guildtag assess']);
}, ['sraid', 'raidparty']);

// ── Settlement mayor elections (+ building decay/repair) ─────────────────
// Citizens elect a mayor per region: Resident+ runs, citizens vote, the
// winner serves a term — stipends run +10% under a mayor (.settlement
// claim), repairs cost the mayor half, and the mayor draws a salary
// scaled by standing buildings. Tides decay buildings; repair restores.
cmd('mayor', 'Settlement mayor election: run, vote, close, salary, repair at mayor rate', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region, town = (w.mayors[region] ??= { mayor: null, mayorName: null, termAt: 0, election: null, salaryAt: 0 });
  const tier = citizenTier(n.citizen.lifetime);
  if (sub === 'run' || sub === 'stand') {
    if (tier < 1) return R(`Visitors do not run for mayor. Become a Resident of ${REGIONS[region].name} first (20 lifetime citizen pts): .settlement serve`);
    // Wave 6 term limits: two consecutive terms, then the town rests you.
    if (town.lastMayor === ctx.from && (town.consecutive || 0) >= MAYOR_TERM_LIMIT
      && Date.now() - town.termAt >= 7 * DAY)
      return R(`🏛️ Term limit: you served ${MAYOR_TERM_LIMIT} consecutive terms as mayor of ${REGIONS[region].name}. Another mayor must govern before you stand again (.mayorlaw).`);
    if (town.mayor === ctx.from && Date.now() - town.termAt < 7 * DAY)
      return R(`🏛️ You already govern ${REGIONS[region].name} (term ends ${new Date(town.termAt + 7 * DAY).toDateString()}). Govern: .mayor salary · .mayor repair <building>`);
    town.election ??= { candidates: {}, openedBy: ctx.from, at: Date.now() };
    if (town.election.candidates[ctx.from]) return R(`🏛️ Already standing for mayor of ${REGIONS[region].name} (${Object.keys(town.election.candidates[ctx.from].votes).length} votes). Citizens vote: .mayor vote @you`);
    town.election.candidates[ctx.from] = { name: ctx.u.name, votes: {}, at: Date.now() };
    return R(`🏛️🗳️ *${ctx.u.name} stands for mayor of ${REGIONS[region].name}!* (${CITIZEN_TIERS[tier][0]}, ${n.citizen.lifetime} lifetime citizen pts)\nCitizens vote: .mayor vote @${ctx.u.name} · close the election: .mayor close · a mayor means stipends +10%, half-price repairs, and a salary from standing buildings.`,
      ['.mayor vote', '.mayor close', '.settlement']);
  }
  if (sub === 'vote') {
    if (!town.election) return R(`🏛️ No election open in ${REGIONS[region].name}. Stand: .mayor run (Resident+)`);
    if (tier < 1) return R('Visitors do not vote. Become a Resident first: .settlement serve');
    const target = ctx.mentions[0];
    const candidate = target ? town.election.candidates[target] : null;
    if (!candidate) return R(`Usage: .mayor vote @candidate — standing: ${Object.values(town.election.candidates).map(c => c.name).join(' · ') || 'nobody yet'}`);
    for (const c of Object.values(town.election.candidates)) delete c.votes[ctx.from]; // one citizen, one vote, changeable
    candidate.votes[ctx.from] = 1;
    return R(`🗳️ Vote cast for *${candidate.name}* as mayor of ${REGIONS[region].name} (${Object.keys(candidate.votes).length} votes). Close: .mayor close`, ['.mayor', '.mayor close']);
  }
  if (sub === 'close') {
    if (!town.election) return R(`🏛️ No election open in ${REGIONS[region].name}. Stand: .mayor run`);
    const rows = Object.entries(town.election.candidates)
      .map(([id, c]) => ({ id, name: c.name, votes: Object.keys(c.votes).length, at: c.at }))
      .sort((a, b) => b.votes - a.votes || a.at - b.at);
    if (!rows.length) { town.election = null; return R('🏛️ Election closed with no candidates. The settlement governs itself, badly.'); }
    const winner = rows[0];
    // Wave 6 term limits enforced at the count too.
    if (town.lastMayor === winner.id && (town.consecutive || 0) >= MAYOR_TERM_LIMIT) {
      town.election = null;
      return R(`🏛️ Term limit: ${winner.name} served ${MAYOR_TERM_LIMIT} consecutive terms in ${REGIONS[region].name} and cannot take a third. The settlement chooses another: .mayor run`);
    }
    town.consecutive = town.lastMayor === winner.id ? (town.consecutive || 0) + 1 : 1;
    town.lastMayor = winner.id;
    town.terms ??= {}; town.terms[winner.id] = (town.terms[winner.id] || 0) + 1;
    town.mayor = winner.id; town.mayorName = winner.name; town.termAt = Date.now(); town.salaryAt = 0;
    town.election = null;
    const wu = ctx.peace.db.users[winner.id];
    if (wu) ensureNovel(wu).fame += 10;
    w.chronicle2.unshift(`🏛️ ${winner.name} elected mayor of ${REGIONS[region].name}`);
    return R(`🏛️👑 *MAYOR ELECTED — ${winner.name} governs ${REGIONS[region].name}* (${winner.votes} votes; ${rows.map(r => `${r.name} ${r.votes}`).join(' · ')}). Term 7 days, fame +10.\nUnder a mayor: citizen stipends +10% (.settlement claim), mayor repairs at half citizen pts (.mayor repair <building>), mayor salary from standing buildings (.mayor salary).`,
      ['.mayor', '.settlement claim', '.settlementbuild']);
  }
  if (sub === 'salary') {
    if (town.mayor !== ctx.from)
      return R(`🏛️ Only the mayor of ${REGIONS[region].name} draws the salary${town.mayor ? ` (${town.mayorName})` : ' — and there is none. Stand: .mayor run'}.`);
    if (Date.now() - town.salaryAt < DAY && town.salaryAt) return R('Mayor salary already drawn today. Govern, then tomorrow.');
    town.salaryAt = Date.now();
    const buildings = w.buildings[region] || {};
    const levels = Object.keys(BUILDINGS).reduce((sum, id) => sum + effectiveBuilding(w, region, id), 0);
    const taxDecree = decreeActive(w, region)?.id === 'tax';
    const pay = Math.round((50000 + levels * 25000) * (taxDecree ? 1.5 : 1));
    ctx.u.wallet += pay; j.stones += 10 + levels * 5;
    return R(`🏛️💰 Mayor salary (${REGIONS[region].name}, ${levels} effective building levels standing): +${fmt(pay)} · +${10 + levels * 5} stones${taxDecree ? ' (🧾 Tax Decree: salary +50% — citizens notice: .decree recall)' : ''}. Buildings decay after tides — a mayor who repairs earns more: .mayor repair <building>`, ['.settlementbuild']);
  }
  if (sub === 'repair') return repairBuilding(ctx, (ctx.args[1] || '').toLowerCase());
  const buildings = w.buildings[region] || {};
  return R(`🏛️ *MAYOR — ${REGIONS[region].name}* · mayor ${town.mayor ? `*${town.mayorName}* (term ends ${new Date(town.termAt + 7 * DAY).toDateString()})` : 'none — the settlement drifts'} · you are ${CITIZEN_TIERS[tier][0]}\n` +
    (town.election
      ? `🗳️ Election open: ${Object.values(town.election.candidates).map(c => `${c.name} (${Object.keys(c.votes).length} votes)`).join(' · ')}\nVote: .mayor vote @candidate · stand: .mayor run · close: .mayor close\n`
      : 'No election open. Stand (Resident+): .mayor run\n') +
    `Buildings: ${Object.entries(BUILDINGS).map(([id, [icon, label]]) => `${icon} ${label} Lv${buildings[id] || 0} condition ${buildingCondition(w, region, id)}`).join(' · ')}\n` +
    `Beast tides decay buildings (-25 condition; below 50 half effect) and scar the region. Repair: .mayor repair <building> (mayor half price) · salary: .mayor salary · build: .settlementbuild`,
    ['.mayor run', '.settlementbuild', '.settlement']);
}, ['townmayor', 'election']);

// ── Beast-tide boss wave + tide-scarred regions ──────────────────────────
// Repelling the tide is not the end: its boss circles the scarred region.
// Summon it, party it down by body+pet+wall, and cleanse the scar the
// tide left (service halved while scarred; pool fattens — .beasttide).
export const tideBossHp = stage => Math.round(beastTideHp(stage) * 1.5);
cmd('tideboss', 'Beast-tide boss wave + tide-scarred regions: summon, strike, cleanse the scar', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const stage = worldStage(w.worldQi), region = j.region, scar = tideScarLevel(w, region);
  if (sub === 'summon' || sub === 'start') {
    if (w.tideBoss) return R(`🌊👹 The tide boss already rages on ${REGIONS[w.tideBoss.region].name} (${w.tideBoss.hp}/${w.tideBoss.maxHp} HP). Strike: .tideboss strike`);
    if (w.beastTide) return R('🌊 The tide itself still breaks — repel it first (.beasttide defend), then its boss circles the scar.');
    if (!scar && !w.tidesRepelled)
      return R(`🌊 No tide has scarred ${REGIONS[region].name} and no boss circles it. Raise and repel a tide first: .beasttide start — the boss comes for the scar.`);
    const hp = tideBossHp(stage);
    w.tideBoss = { region, stage, hp, maxHp: hp, pool: Math.round(400000 * (stage + 1) * (1 + scar * 0.15)),
      defenders: {}, names: {}, startedBy: ctx.from, at: Date.now() };
    w.chronicle2.unshift(`🌊👹 Tide boss summoned over scarred ${REGIONS[region].name}`);
    return R(`🌊👹 *TIDE BOSS WAVE — ${REGIONS[region].name} (scar Lv${scar})!* World stage *${WORLD_STAGES[stage][0]}*: boss HP ${hp}, pool ${fmt(w.tideBoss.pool)} split by contribution.\nEveryone strike: .tideboss strike (20 energy; body + pet + settlement wall). Killing it cleanses one scar level and drops beast crystals.`,
      ['.tideboss strike', '.settlementbuild']);
  }
  if (sub === 'strike' || sub === 'defend') {
    const boss = w.tideBoss;
    if (!boss) return R('🌊👹 No tide boss raging. Summon over a scarred region: .tideboss summon');
    if (!spendEnergy(j, 20)) return R(`⚡ Need 20 energy (have ${j.energy}).`);
    const wall = effectiveBuilding(w, boss.region, 'wall');
    const watch = decreeActive(w, boss.region)?.id === 'wallwatch' ? 80 : 0;
    const damage = Math.round((bodyPower(ctx.u) + petServantPower(j) + wall * 60 + watch)
      * (1 + mutationBonus(n, boss.region)) * (0.9 + ctx.peace.rng() * 0.2));
    boss.hp -= damage;
    boss.defenders[ctx.from] = (boss.defenders[ctx.from] || 0) + damage;
    boss.names[ctx.from] = ctx.u.name;
    j.cores += 4 + boss.stage;
    if (boss.hp > 0)
      return R(`🌊⚔️ You strike the tide boss: *${damage} damage*${wall ? ` (wall Lv${wall})` : ''} · boss ${boss.hp}/${boss.maxHp} HP · +${4 + boss.stage} cores · contribution ${boss.defenders[ctx.from]}.`, ['.tideboss strike', '.tideboss']);
    const rows = Object.entries(boss.defenders).sort((a, b) => b[1] - a[1]);
    const total = rows.reduce((sum, [, d]) => sum + d, 0) || 1;
    for (const [id, dmg] of rows) {
      const u = ctx.peace.db.users[id]; if (!u) continue;
      u.wallet += Math.round(boss.pool * dmg / total);
      const dn = ensureNovel(u);
      dn.beastCrystals += 3; dn.fame += 6;
      dn.citizen.pts += 20; dn.citizen.lifetime += 20;
    }
    w.bossesSlain++;
    const scarAfter = Math.max(0, tideScarLevel(w, boss.region) - 1);
    if (w.tideScars[boss.region]) w.tideScars[boss.region].level = scarAfter;
    const decayed = decayBuildings(w, boss.region, 15);
    w.chronicle2.unshift(`🌊👹 Tide boss slain at ${REGIONS[boss.region].name} by ${rows.map(([id]) => boss.names[id]).join(', ')}`);
    const summary = rows.map(([id, dmg]) => `${boss.names[id]} ${dmg} dmg → ${fmt(Math.round(boss.pool * dmg / total))}`).join(' · ');
    w.tideBoss = null;
    return R(`🌊🏆 *TIDE BOSS SLAIN at ${REGIONS[boss.region].name}!* Final blow ${damage}. Pool split: ${summary}.\nEvery striker: +3 beast crystals, fame +6, citizen pts +20. Scar cleansed to Lv${scarAfter}${decayed.length ? ` · buildings decayed (${decayed.join(' · ')}) — repair: .mayor repair <id>` : ''}. Bosses slain: ${w.bossesSlain}.`,
      ['.tideboss', '.mayor repair wall', '.beasttide start']);
  }
  if (sub === 'cleanse') {
    if (!scar) return R(`✨ ${REGIONS[region].name} carries no tide scar. Service pays full: .settlement serve`);
    const cost = 20 * scar;
    if (n.citizen.pts < cost || j.mats.herbs < 10)
      return R(`Cleansing the Lv${scar} scar on ${REGIONS[region].name} needs ${cost} citizen points + 10 herbs (have ${n.citizen.pts}/${j.mats.herbs}). Or kill its boss: .tideboss summon`);
    if (!spendEnergy(j, 20)) return R(`⚡ Need 20 energy (have ${j.energy}).`);
    n.citizen.pts -= cost; j.mats.herbs -= 10;
    w.tideScars[region].level = scar - 1; w.tideScars[region].cleansed++;
    n.citizen.lifetime += 10; n.fame += 3;
    return R(`🪷🌊 *Scar cleansed — ${REGIONS[region].name} tide scar Lv${scar} → Lv${scar - 1}.* Spent ${cost} citizen points + 10 herbs, lifetime +10, fame +3.${scar - 1 === 0 ? ' The land breathes clean; service pays full again.' : ' Service still halved while any scar remains.'}`,
      ['.settlement serve', '.tideboss']);
  }
  const boss = w.tideBoss;
  return R(`🌊👹 *TIDE BOSS / TIDE-SCARRED REGIONS* — world stage *${WORLD_STAGES[stage][0]}* · bosses slain ${w.bossesSlain} · tides repelled ${w.tidesRepelled}\n` +
    Object.entries(REGIONS).map(([id, r]) => `${id === region ? '📍' : '▫️'} ${r.name}: scar Lv${tideScarLevel(w, id)}${tideScarLevel(w, id) ? ' (service halved, tide pool +10%/Lv)' : ''}`).join('\n') +
    `\n${boss ? `👹 BOSS LIVE on ${REGIONS[boss.region].name}: HP ${boss.hp}/${boss.maxHp} · pool ${fmt(boss.pool)} · strikers ${Object.entries(boss.defenders).map(([id, d]) => `${boss.names[id]} ${d}`).join(' · ') || 'none yet'}\nStrike: .tideboss strike` : 'No boss raging. Summon over a scarred region: .tideboss summon'}\nCleanse scar: .tideboss cleanse (citizen pts + herbs) · tides: .beasttide · repair: .mayor repair <id>`,
    ['.tideboss summon', '.tideboss cleanse', '.beasttide']);
}, ['bosswave', 'tidescar']);

// ── Pill-poison antidote recipes + cleansing physique traits ────────────
// Detox (.pillpoison) is the rite; antidotes are the craft: recipes
// brewed ahead, potency graded by the brewer's body (int/wil, never
// gear), carried and used when poison bites. Every detox/antidote use
// deepens the cleansing physique (noteCleansing) until impurity itself
// gains less hold (.pillforge use composes impurityGainFor).
export const ANTIDOTE_RECIPES = {
  cleardew: { name: 'Clear-Dew Antidote', herbs: 6, stones: 20, crystals: 0, cleanse: 30,
    desc: 'Morning dew and bitter root. The working cultivator\'s answer.' },
  meridian: { name: 'Meridian-Cleansing Antidote', herbs: 12, stones: 60, crystals: 1, cleanse: 70,
    desc: 'Crystal fire burns the channels clean; eases injury too.' },
  saint: { name: 'Saint\'s Absolution Antidote', herbs: 24, stones: 150, crystals: 3, cleanse: 130,
    desc: 'Dao herbs, crystal marrow, absolution. Severe poison ends here.' },
};
export const antidotePotency = (recipe, quality) =>
  Math.round(recipe.cleanse * (0.6 + quality / 100 * 0.8));
cmd('antidote', 'Pill-poison antidote recipes: brew, carry, use — cleansing physique deepens', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const trait = cleansingTraitFor(n.cleansing.uses);
  if (sub === 'brew') {
    const id = (ctx.args[1] || '').toLowerCase(), r = ANTIDOTE_RECIPES[id];
    if (!r) return R('Usage: .antidote brew <' + Object.keys(ANTIDOTE_RECIPES).join('|') + '>');
    // Wave 7 antidote patents (.poisonpatent): a foreign patent holder
    // draws a royalty on every dose brewed under their formula.
    // Wave 10 patent expiry (.patentterm): an expired patent is
    // public formula — no royalty, no infringement record.
    const patent = Object.values(w.patents || {})
      .find(pt => pt.owner !== ctx.from && patentActive(pt));
    // Wave 9 licensing markets (.patentmarket): a licensed brewer pays
    // no royalty and leaves no infringement evidence.
    const licensed = patent
      && (n.licensedPatents || []).includes(patent.name.toLowerCase());
    const royalty = patent && !licensed ? PATENT_ROYALTY : 0;
    if (j.mats.herbs < r.herbs || j.stones < r.stones + royalty || n.beastCrystals < r.crystals)
      return R(`*${r.name}* needs ${r.herbs} herbs + ${r.stones + royalty} stones${royalty ? ` (incl. ${royalty} patent royalty to ${patent.ownerName})` : ''}${r.crystals ? ` + ${r.crystals} beast crystals` : ''} (have ${j.mats.herbs}/${j.stones}/${n.beastCrystals}). Herbs: .higherworld explore · crystals: .beastcrystal hunt`);
    if (!spendEnergy(j, 12)) return R(`⚡ Need 12 energy at the furnace (have ${j.energy}).`);
    j.mats.herbs -= r.herbs; j.stones -= r.stones + royalty; n.beastCrystals -= r.crystals;
    if (patent && royalty) {
      const holder = ctx.peace.db.users[patent.owner];
      if (holder) ensureJ(holder).stones += royalty;
      patent.royalties = (patent.royalties || 0) + royalty;
      // Wave 8 infringement suits (.patentsuit): unlicensed brews under
      // a standing patent are the evidence; a license clears the brewer.
      if (!(n.licensedPatents || []).includes(patent.name.toLowerCase())) {
        patent.brews ??= {};
        patent.brews[ctx.from] = (patent.brews[ctx.from] || 0) + 1;
      }
    }
    const a = attributes(ctx.u);
    const quality = Math.max(30, Math.min(100, Math.round(
      45 + a.int * 0.7 + a.wil * 0.4 + (j.profession === 'alchemist' ? 12 : 0)
      + (ctx.peace.rng() - 0.5) * 30)));
    n.antidotes.push({ id, quality });
    return R(`🧪🪷 *${r.name}* brewed — quality *${quality}%*, cleanses ~${antidotePotency(r, quality)} impurity when used. Carried ${n.antidotes.length}. Poison now: ${n.impurity} (${impurityBand(n.impurity)})${patent && royalty ? `. Patent royalty ${royalty} stones to ${patent.ownerName} (.poisonpatent)` : licensed ? `. Licensed under ${patent.name} — no royalty, no infringement record (.patentmarket)` : ''}. Use: .antidote use`,
      ['.antidote use', '.antidote']);
  }
  if (sub === 'use') {
    if (!n.antidotes.length) return R('No antidotes carried. Brew: .antidote brew cleardew (6 herbs + 20 stones)');
    if (n.impurity <= 0) return R('✨ Meridians clean — save the antidote for when poison actually bites. Cloudy pills are coming: .pillforge');
    n.antidotes.sort((a, b) => antidotePotency(ANTIDOTE_RECIPES[b.id], b.quality)
      - antidotePotency(ANTIDOTE_RECIPES[a.id], a.quality));
    const dose = n.antidotes.shift(), r = ANTIDOTE_RECIPES[dose.id];
    const resistFactor = antidoteResistanceFactor(n.antidoteResistance[dose.id] || 0);
    const cleanse = Math.round(antidotePotency(r, dose.quality) * resistFactor);
    n.antidoteResistance[dose.id] = (n.antidoteResistance[dose.id] || 0) + 1;
    n.impurity = Math.max(0, n.impurity - cleanse);
    if (dose.id !== 'cleardew') j.injury = Math.max(0, (j.injury || 0) - 1);
    const cleansed = noteCleansing(n);
    return R(`🪷💊 *${r.name}* (${dose.quality}% quality) floods your meridians: impurity -${cleanse} → ${n.impurity} (${impurityBand(n.impurity)})${dose.id !== 'cleardew' ? ', injury eased' : ''}${resistFactor < 1 ? ` (antidote resistance: this recipe answers at ${Math.round(resistFactor * 100)}% — rotate recipes: .poisoncraft)` : ''}. Carried ${n.antidotes.length}.${cleansed}\nBreakthrough penalty now -${Math.min(15, Math.round(n.impurity / 10))}%: .breakthrough · brew more: .antidote brew ${dose.id}`,
      ['.antidote', '.pillpoison', '.breakthrough']);
  }
  const next = CLEANSING_TRAITS.find(t => n.cleansing.uses < t[0]);
  return R(`🧪🪷 *ANTIDOTE RECIPES* — impurity ${n.impurity} (${impurityBand(n.impurity)}) · carried ${n.antidotes.map(d => `${ANTIDOTE_RECIPES[d.id].name} ${d.quality}%`).join(' · ') || 'none'}\n` +
    Object.entries(ANTIDOTE_RECIPES).map(([id, r]) =>
      `.antidote brew ${id} — ${r.name} · ${r.herbs} herbs + ${r.stones} stones${r.crystals ? ` + ${r.crystals} crystals` : ''} · cleanses ~${r.cleanse}. ${r.desc}`).join('\n') +
    `\n🧬 Cleansing physique: ${trait ? `*${trait[1]}* (impurity gain -${trait[2] * 100}%)` : 'unawakened'} · cleansings ${n.cleansing.uses}${next ? ` · next trait ${next[1]} at ${next[0]} cleansings (detox/antidote)` : ' · physique complete'}\nBrew: .antidote brew <id> · use best: .antidote use · rite: .pillpoison detox`,
    ['.antidote brew cleardew', '.antidote use', '.pillpoison']);
}, ['antidotes', 'cleansephysique']);

// ── Pet third-generation apex fusion + breeding market ───────────────────
// Two second-generation offspring that each chose a branch2 fuse into a
// third-generation apex — neither parent survives as itself; the apex
// carries both bloodlines. The breeding market sells offspring for
// stones (escrowed by the market, servants resync on both sides).
export const GEN3_FORMS = {
  'apex+apex': 'World-Devouring Apex', 'apex+guardian': 'Unbroken Mountain Sovereign',
  'apex+mystic': 'Fate-Hunting Starbeast', 'guardian+guardian': 'Eternal Bastion Tortoise',
  'guardian+mystic': 'Oracle of the Deep Roots', 'mystic+mystic': 'Void-Crowned Dragon God',
};
export const gen3Form = (a, b) => GEN3_FORMS[[a, b].sort().join('+')] || 'Primordial Chimera';
cmd('petfusion', 'Pet third-generation apex fusion + breeding market (offspring for stones)', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'fuse') {
    const ready = n.offspring.filter(o => o.gen === 2 && o.branch2);
    if (ready.length < 2)
      return R(`🐾🧬 Apex fusion needs TWO second-generation offspring that each chose a branch (apex/guardian/mystic) — you have ${ready.length} ready of ${n.offspring.length} offspring. Breed: .petbreed breed <name> · branch: .petbreed evolve <branch>`);
    if (n.beastCrystals < 8)
      return R(`Apex fusion burns 8 beast crystals (have ${n.beastCrystals}). Hunt: .beastcrystal hunt · higher world: .higherworld explore`);
    const [a, b] = ready.slice(-2);
    const name = ctx.args.slice(1).join(' ') || 'Apex';
    n.beastCrystals -= 8;
    n.offspring = n.offspring.filter(o => o !== a && o !== b);
    const form = gen3Form(a.branch2, b.branch2);
    const apex = { name, form, gen: 3, lineage: `${a.branch2}+${b.branch2}`,
      parents: [a.name, b.name], power: Math.round((a.power + b.power) * 0.8) + 200,
      xp: 0, evolutions: 1, branch2: 'apex3' };
    n.offspring.push(apex); syncOffspring(j, n);
    const got = capStat(j, 'vit', 2);
    n.fame += 6;
    return R(`🐾👑 *THIRD-GENERATION APEX FUSION — ${name}, the ${form}!* ${a.name} (${a.form}) and ${b.name} (${b.form}) are one bloodline now: power ${apex.power}, fighting beside you (no party slot). Your VIT +${got} (bond, capped), fame +6.\nSell apex bloodlines: .petfusion market list <stones> · lineage: .petbreed`,
      ['.petfusion', '.petbreed']);
  }
  if (sub === 'market' || sub === 'list' || sub === 'buy') {
    const action = sub === 'market' ? (ctx.args[1] || '').toLowerCase() : sub;
    const argAt = sub === 'market' ? 2 : 1;
    if (action === 'list') {
      const price = parseInt(ctx.args[argAt]) || 0;
      const idx = parseInt(ctx.args[argAt + 1]);
      const o = Number.isInteger(idx) && n.offspring[idx - 1] ? n.offspring[idx - 1] : n.offspring.at(-1);
      if (!o) return R('🐾 No offspring to list. Breed: .petbreed breed <name>');
      if (price < 50) return R('Usage: .petfusion market list <stones≥50> [offspring#] — apex bloodlines do not sell cheap');
      n.offspring = n.offspring.filter(x => x !== o); syncOffspring(j, n);
      const lot = { id: w.seq++, seller: ctx.from, sellerName: ctx.u.name, price, offspring: o, at: Date.now() };
      w.petLots.push(lot);
      return R(`🐾🏛️ Breeding-market lot #${lot.id}: *${o.name}* (${o.form}, gen ${o.gen}, ${o.lineage}, power ${o.power}) listed for ${price} stones. It leaves your side until sold or reclaimed. Buyers: .petfusion market buy ${lot.id}`,
        ['.petfusion market']);
    }
    if (action === 'buy') {
      const lot = w.petLots.find(x => x.id === parseInt(ctx.args[argAt]));
      if (!lot) return R('Usage: .petfusion market buy <lot> — see lots: .petfusion market');
      if (lot.seller === ctx.from) {
        w.petLots = w.petLots.filter(x => x !== lot);
        n.offspring.push(lot.offspring); syncOffspring(j, n);
        return R(`🐾 Lot #${lot.id} reclaimed — ${lot.offspring.name} (${lot.offspring.form}) returns to your side.`);
      }
      if (j.stones < lot.price) return R(`Lot #${lot.id} costs ${lot.price} stones (you hold ${j.stones}). Explore: .higherworld explore`);
      j.stones -= lot.price;
      const seller = ctx.peace.db.users[lot.seller];
      if (seller) ensureJ(seller).stones += Math.round(lot.price * 0.9); // 10% market fee
      w.petLots = w.petLots.filter(x => x !== lot);
      n.offspring.push(lot.offspring); syncOffspring(j, n);
      return R(`🐾💎 *BREEDING MARKET SALE — ${lot.offspring.name} (${lot.offspring.form}, gen ${lot.offspring.gen}, power ${lot.offspring.power}) is yours* for ${lot.price} stones (seller nets ${Math.round(lot.price * 0.9)} after the 10% market fee). It fights beside you now. Lineage: .petbreed`,
        ['.petbreed', '.petfusion market']);
    }
    return R(`🐾🏛️ *BREEDING MARKET* — offspring for stones, 10% fee · you hold ${j.stones} stones\n` +
      (w.petLots.length
        ? w.petLots.map(l => `#${l.id} ${l.offspring.name} — ${l.offspring.form} · gen ${l.offspring.gen} · ${l.offspring.lineage} · power ${l.offspring.power} · ${l.price} stones · seller ${l.sellerName}`).join('\n')
        : 'No lots standing. Apex bloodlines sell first — fuse, then list.') +
      `\nList yours: .petfusion market list <stones> [offspring#] · buy/reclaim: .petfusion market buy <lot>`,
      ['.petfusion market list 500', '.petbreed']);
  }
  const ready = n.offspring.filter(o => o.gen === 2 && o.branch2);
  return R(`🐾👑 *APEX FUSION / BREEDING MARKET* — beast crystals ${n.beastCrystals} · offspring ${n.offspring.length} (${ready.length} gen2 branch-evolved, fusion needs 2 + 8 crystals)\n` +
    (n.offspring.length
      ? n.offspring.map((o, i) => `${i + 1}. ${o.name} — ${o.form} · gen ${o.gen} · ${o.lineage} · power ${o.power}${o.branch2 ? ' · ' + o.branch2 : ''}`).join('\n')
      : 'No offspring. The line starts at .petbreed breed <name>.') +
    `\nFuse apex: .petfusion fuse <name> · market: .petfusion market · breed/feed/evolve: .petbreed`,
    ['.petfusion fuse Apex', '.petfusion market', '.petbreed']);
}, ['apexfusion', 'breedmarket']);

// ── Faction-war alliances / tribute truces + tree-heart theft ────────────
// Pacts are proposed by one pledged faction and accepted by the other:
// alliances fight in each other's tree wars (.factionwar composes them),
// tribute truces bar declarations while tribute holds. And the
// tree-heart a planter waits to claim can be STOLEN by a rival faction
// whose body beats the tree's guard — theft, not war, with a price.
cmd('factionpact', 'Faction alliances/tribute truces + tree-heart theft', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const factionName = id => HIGHER_FACTIONS[id] ? HIGHER_FACTIONS[id][1] : id;
  if (sub === 'ally' || sub === 'truce') {
    if (!n.higher.faction) return R('👑 Pacts are higher-faction business. Pledge first: .higherfaction pledge <id>');
    const other = (ctx.args[1] || '').toLowerCase();
    if (!HIGHER_FACTIONS[other] || other === n.higher.faction)
      return R(`Usage: .factionpact ${sub} <faction> — ${Object.keys(HIGHER_FACTIONS).filter(f => f !== n.higher.faction).join('|')}`);
    if (pactActive(w, n.higher.faction, other))
      return R(`🤝 A pact already binds ${factionName(n.higher.faction)} and ${factionName(other)} (${pactActive(w, n.higher.faction, other).type}). Pacts: .factionpact`);
    let tribute = 0;
    if (sub === 'truce') {
      tribute = parseInt(ctx.args[2]) || 0;
      if (tribute < 50) return R('Usage: .factionpact truce <faction> <tributeStones≥50> — truces are bought, not begged');
      if (j.stones < tribute) return R(`Tribute escrows ${tribute} stones (you hold ${j.stones}).`);
      j.stones -= tribute;
    }
    const key = pactKey(n.higher.faction, other);
    if (w.pactProposals[key]) return R(`🤝 A proposal already waits between ${factionName(n.higher.faction)} and ${factionName(other)}. Their pledged accept: .factionpact accept`);
    w.pactProposals[key] = { type: sub === 'ally' ? 'alliance' : 'truce', from: n.higher.faction, to: other,
      tribute, by: ctx.from, byName: ctx.u.name, at: Date.now() };
    return R(`🤝📜 *${sub === 'ally' ? 'ALLIANCE' : 'TRIBUTE TRUCE'} PROPOSED — ${factionName(n.higher.faction)} → ${factionName(other)}*${tribute ? `, tribute ${tribute} stones escrowed` : ''}.\n${factionName(other)} pledged accept: .factionpact accept${sub === 'ally' ? ' — allies strike/defend in each other\'s tree wars' : ' — no tree war between you for 3 days while tribute holds'}.`,
      ['.factionpact accept', '.factionwar']);
  }
  if (sub === 'accept') {
    if (!n.higher.faction) return R('👑 Pledge first: .higherfaction pledge <id>');
    const key = Object.keys(w.pactProposals).find(k => w.pactProposals[k].to === n.higher.faction);
    if (!key) return R(`🤝 No pact proposal waits for ${factionName(n.higher.faction)}. Propose: .factionpact ally|truce <faction>`);
    const proposal = w.pactProposals[key];
    delete w.pactProposals[key];
    const days = proposal.type === 'alliance' ? 7 : 3;
    w.pacts[key] = { type: proposal.type, a: proposal.from, b: proposal.to,
      until: Date.now() + days * DAY, tribute: proposal.tribute };
    if (proposal.tribute) { // tribute passes to the accepting faction's envoy — you
      j.stones += proposal.tribute; n.higher.merit += 20;
    }
    const proposer = ctx.peace.db.users[proposal.by];
    if (proposer) ensureNovel(proposer).higher.merit += 20;
    w.chronicle2.unshift(`🤝 ${factionName(proposal.from)} and ${factionName(proposal.to)} sealed a ${proposal.type}`);
    return R(`🤝✨ *${proposal.type.toUpperCase()} SEALED — ${factionName(proposal.from)} ⚭ ${factionName(proposal.to)}* for ${days} days.${proposal.tribute ? ` Tribute ${proposal.tribute} stones passes to you, faction merit +20.` : ' Faction merit +20 both envoys.'}\n${proposal.type === 'alliance' ? 'Allies may strike/defend in each other\'s tree wars: .factionwar' : 'Tree-war declarations between you are barred while the truce holds.'}`,
      ['.factionpact', '.factionwar']);
  }
  if (sub === 'tribute') {
    if (!n.higher.faction) return R('👑 Pledge first: .higherfaction pledge <id>');
    const other = (ctx.args[1] || '').toLowerCase(), stones = parseInt(ctx.args[2]) || 0;
    const pact = pactActive(w, n.higher.faction, other, 'truce');
    if (!pact) return R(`No live truce with ${other || 'that faction'} to feed. Propose: .factionpact truce <faction> <stones>`);
    if (stones < 25 || j.stones < stones) return R(`Usage: .factionpact tribute <faction> <stones≥25> (you hold ${j.stones}) — each 25 stones extends the truce a day`);
    j.stones -= stones;
    pact.until += Math.floor(stones / 25) * DAY; pact.tribute += stones;
    n.higher.merit += Math.floor(stones / 5);
    return R(`🕊️ Tribute paid: ${stones} stones extend the ${factionName(n.higher.faction)}–${factionName(other)} truce to ${new Date(pact.until).toDateString()}. Faction merit +${Math.floor(stones / 5)}. Peace is a subscription; war is the free tier.`, ['.factionpact']);
  }
  if (sub === 'steal' || sub === 'theft') {
    const region = REGIONS[(ctx.args[1] || '').toLowerCase()] ? (ctx.args[1] || '').toLowerCase() : j.region;
    const tree = w.trees[region];
    if (!n.higher.faction) return R('👑 Tree-heart theft is higher-faction business. Pledge first: .higherfaction pledge <id>');
    if (!tree) return R(`🌳 No spirit tree in ${REGIONS[region].name} — no heart to steal. Plant your own: .spirittree plant`);
    if (tree.owner === ctx.from || w.treeControl[region] === n.higher.faction)
      return R(`🌳 That heart is already yours to claim: .spirittree artifact (Lv3+). Theft is for rivals.`);
    if (tree.level < 3) return R(`🌳 The ${REGIONS[region].name} tree is Lv${tree.level} — no heart has formed (Lv3). Feed it or wait: .beastcrystal sink tree`);
    if (tree.artifactClaimed) return R(`🌳💚 The ${REGIONS[region].name} tree-heart is already claimed. War for the tree instead: .factionwar declare`);
    if (Date.now() - n.heartStealAt < DAY && n.heartStealAt)
      return R('🌑 The roots remember your last attempt. One theft attempt per day, thief.');
    if (!spendEnergy(j, 25)) return R(`⚡ Need 25 energy (have ${j.energy}).`);
    n.heartStealAt = Date.now();
    const guard = tree.level * 350 + tree.health * 4;
    const mine = Math.round((bodyPower(ctx.u) + n.higher.rank * 40 + petServantPower(j)) * (0.85 + ctx.peace.rng() * 0.3));
    if (mine <= guard) {
      j.injury = (j.injury || 0) + 1; j.rep = Math.max(0, j.rep - 3);
      tree.health = Math.min(100, tree.health + 5);
      w.chronicle2.unshift(`🌑 ${ctx.u.name} was caught stealing the ${REGIONS[region].name} tree-heart`);
      return R(`🌑💀 *TREE-HEART THEFT FAILED* — the ${REGIONS[region].name} tree guard (${guard}) throws your body (${mine}) out of its roots. Injury +1, rep -3, and the chronicle names you. Gear does not pick locks the body cannot. Grow, or war openly: .factionwar declare`,
        ['.factionwar declare', '.cultivate']);
    }
    tree.artifactClaimed = true;
    tree.health = Math.max(20, tree.health - 30);
    n.stolenHearts++; n.fame += 8; n.higher.merit += 40;
    n.stolenHeart = { region, planter: tree.owner, planterName: tree.ownerName, at: Date.now() };
    j.soulbound = { name: 'Stolen Spirit Tree Heart', power: 120 + tree.level * 40, grade: 'celestial' };
    w.chronicle2.unshift(`🌑💚 ${ctx.u.name} stole the ${REGIONS[region].name} tree-heart for ${factionName(n.higher.faction)}`);
    // Wave 6 heart insurance (.vendettaboard insure): the planter's
    // policy pays out on theft, funding the ransom (.betrayal ransom).
    let insuranceNote = '';
    const planter = ctx.peace.db.users[tree.owner];
    if (planter) {
      const pn = ensureNovel(planter), pol = pn.heartInsurance;
      if (pol && pol.region === region && pol.until > Date.now()) {
        ensureJ(planter).stones += pol.cover;
        pn.heartInsurance = null; pn.insurancePayouts++; // wave 7 fraud evidence (.hunterguild)
        insuranceNote = ` 🛡️ Heart insurance pays ${tree.ownerName} ${pol.cover} stones toward the ransom.`;
      }
    }
    return R(`🌑💚 *TREE-HEART STOLEN — ${factionName(n.higher.faction)} takes the ${REGIONS[region].name} heart from under ${tree.ownerName}!* Body ${mine} vs guard ${guard}. Soulbound celestial (+${j.soulbound.power}), fame +8, faction merit +40, tree health ${tree.health}. Stolen hearts: ${n.stolenHearts}.${insuranceNote} The planter will come for war: .factionwar`,
      ['.factionwar', '.spirittree']);
  }
  const pacts = Object.values(w.pacts).filter(p => p.until > Date.now());
  const proposals = Object.values(w.pactProposals);
  return R(`🤝 *FACTION PACTS* — yours: ${n.higher.faction ? factionName(n.higher.faction) : 'unpledged (.higherfaction)'} · stolen hearts ${n.stolenHearts}\n` +
    (pacts.length ? pacts.map(p => `${p.type === 'alliance' ? '⚔️' : '🕊️'} ${factionName(p.a)} ⚭ ${factionName(p.b)} — ${p.type} until ${new Date(p.until).toDateString()}${p.tribute ? ` · tribute ${p.tribute} stones` : ''}`).join('\n') : 'No live pacts. Alliances fight together; truces are bought.') +
    (proposals.length ? `\n📜 Proposals waiting: ${proposals.map(p => `${factionName(p.from)} → ${factionName(p.to)} (${p.type})`).join(' · ')} — the receiving faction: .factionpact accept` : '') +
    `\nPropose: .factionpact ally <faction> · .factionpact truce <faction> <stones> · feed truce: .factionpact tribute <faction> <stones>\nSteal a tree-heart (Lv3+ tree, rival faction, body vs guard): .factionpact steal [region] · wars: .factionwar`,
    ['.factionpact ally dragonpalace', '.factionpact steal', '.factionwar']);
}, ['pact', 'treehearttheft']);

// ── Past-life memory quests + heir talent inheritance ────────────────────
// The reborn heir does not just inherit points: memories surface as a
// quest chain each generation (body-graded, once per generation), and
// talent bequeathed in life passes whole to the heir (.reincarnate claim
// composes inheritedTalent); unbequeathed talent passes thinned.
export const PAST_LIFE_QUESTS = [
  ['The Granary Fire', 'Smoke, a jade pendant, a rider you almost caught. Remember the form he used.', 'per'],
  ['The Tablet Room', 'Your ancestor sat before the comprehension tablet for nine days. Sit the tenth.', 'int'],
  ['The Drowned General', 'You have faced the Abyss Court before. Your body remembers the tide-line.', 'wil'],
  ['The First Tree', 'Hands that were yours planted roots that still breathe. Find them.', 'cha'],
  ['The Gate', 'You stood where the world tore open. Remember what looked back.', 'wil'],
];
export const inheritedTalent = (talent, bequeathed) => {
  if (!talent?.name) return null;
  const mult = bequeathed ? talent.mult : 1 + ((talent.mult || 1) - 1) * 0.8;
  return { name: talent.name, mult: Math.round(mult * 100) / 100, inherited: true };
};
cmd('pastlife', 'Past-life memory quests + heir talent bequest/inheritance', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (n.pastLife.gen !== n.generation)
    n.pastLife = { gen: n.generation, stage: 0, fragments: n.pastLife.fragments };
  if (sub === 'bequeath') {
    if (!n.heir) return R('👑 Name an heir first — a bequest needs a name to land on: .reincarnate heir <name> (Foundation+)');
    if (!j.talent) return R('🧬 No awakened talent to bequeath. Awaken: .awaken — then bequeath it whole, or death thins it.');
    const stat = Object.entries(j.stats).sort((a, b) => b[1] - a[1])[0][0];
    n.heirTalent = { talent: { name: j.talent.name, mult: j.talent.mult }, stat,
      trait: n.traits.at(-1) || null, generation: n.generation, at: Date.now() };
    return R(`👑🧬 *Bequest sealed for ${n.heir.name}:* talent *${j.talent.name}* (×${j.talent.mult}) passes WHOLE, ancestor's ${stat.toUpperCase()} settles +3 into the heir, ${n.heirTalent.trait ? `trait ${n.heirTalent.trait} carries` : 'no trait to carry'}.\nUnbequeathed talent passes thinned (×0.8 of its edge) — you chose better. Death claim: .reincarnate claim`,
      ['.pastlife', '.reincarnate']);
  }
  if (sub === 'remember' || sub === 'quest') {
    if (n.reincarnations < 1)
      return R('🕊️ No past life stirs — this is generation 1, lived forward. Die with an heir named and claim the line (.reincarnate), then memories become quests.');
    const stage = n.pastLife.stage;
    if (stage >= PAST_LIFE_QUESTS.length)
      return R(`🕊️✨ All ${PAST_LIFE_QUESTS.length} past-life memories of generation ${n.generation} recovered (${n.pastLife.fragments} fragments total). The next generation remembers deeper.`);
    const [title, desc, stat] = PAST_LIFE_QUESTS[stage];
    if (!spendEnergy(j, 20)) return R(`⚡ Need 20 energy to sit with the memory (have ${j.energy}).`);
    const need = 8 + stage * 4 + n.generation * 2;
    const mine = j.stats[stat] + Math.floor(n.enlightenment / 10);
    if (mine < need) {
      gainQi(ctx.u, 20);
      return R(`🕊️🌫️ *${title}* — the memory slips: ${stat.toUpperCase()} ${j.stats[stat]} + comprehension vs need ${need}. +20 qi for sitting with it. Grow the stat or comprehension (.enlighten), then .pastlife remember again. The dead are patient.`,
        ['.pastlife remember', '.enlighten']);
    }
    n.pastLife.stage++; n.pastLife.fragments++;
    const legacy = 3 + stage * 2;
    n.legacyPts += legacy; n.enlightenment = Math.min(100, n.enlightenment + 10);
    const got = capStat(j, stat, 2); gainQi(ctx.u, 60 + stage * 40);
    if (n.pastLife.stage >= PAST_LIFE_QUESTS.length && !n.titles.includes('Memory of Generations'))
      n.titles.push('Memory of Generations');
    return R(`🕊️✨ *PAST-LIFE MEMORY RECOVERED — ${title}* (${n.pastLife.stage}/${PAST_LIFE_QUESTS.length}, generation ${n.generation}). ${desc}\nLegacy points +${legacy} (${n.legacyPts}) · comprehension ${n.enlightenment}% · ${stat.toUpperCase()} +${got} (capped) · +${60 + stage * 40} qi.${n.pastLife.stage >= PAST_LIFE_QUESTS.length ? '\n👑 Title earned: *Memory of Generations*.' : `\nNext memory: ${PAST_LIFE_QUESTS[n.pastLife.stage][0]} — .pastlife remember`}`,
      ['.pastlife remember', '.pastlife', '.reincarnate spend wil']);
  }
  return R(`🕊️ *PAST LIFE / HEIR TALENT* — generation ${n.generation} · reincarnations ${n.reincarnations} · memories ${n.pastLife.stage}/${PAST_LIFE_QUESTS.length} this generation · fragments ${n.pastLife.fragments} · legacy points ${n.legacyPts}\n` +
    `Talent: ${j.talent ? `*${j.talent.name}* ×${j.talent.mult}${j.talent.inherited ? ' (inherited)' : ''}` : 'unawakened (.awaken)'} · heir: ${n.heir ? n.heir.name : 'unnamed (.reincarnate heir <name>)'} · bequest: ${n.heirTalent ? `${n.heirTalent.talent.name} whole + ${n.heirTalent.stat.toUpperCase()}` : 'none (talent would pass thinned)'}\n` +
    PAST_LIFE_QUESTS.map(([title, , stat], i) =>
      `${i < n.pastLife.stage ? '✅' : i === n.pastLife.stage ? '▫️' : '🔒'} ${title} (${stat.toUpperCase()})`).join('\n') +
    `\nRemember: .pastlife remember (reborn only) · bequeath talent whole: .pastlife bequeath · reincarnation: .reincarnate`,
    ['.pastlife remember', '.pastlife bequeath', '.reincarnate']);
}, ['memoryquest', 'heirtalent']);

// ── Wave 5: wars, enrage, decrees, mutations, poison, mythic, betrayal ─
// Native-sect wars + sealed-bid lots, guild-raid enrage/roles, mayor
// decrees/recall, tide-scar mutations, antidote resistance + poison
// weapons, pet gen4 mythic + stud market, pact betrayal + heart ransom,
// rival heirs + memory theft. All composed into wave 1–4 state: war
// control pays stipends/explore, decrees move service/stipend/salary/
// defense, mutations pay tide damage, resistance blunts antidote and
// poison, vendettas sharpen tree wars, rival heirs contest succession.
// VIP dormant, gear combat-only (wars/raids/theft grade the body).

// ── Native-sect wars + sealed-bid immortal lots ──────────────────────────
// Native sects (wave 4) now war for each other's ground: declare from
// beyond the gate, strike standing in the defender's region, shield it
// as a defender. Control pays: stipend +50%, explore +1 crystal. The
// sealed-bid tier hides every bid until the seller closes — no sniping,
// no increments, reserve or refunds.
export const nativeWarHp = sectId =>
  2500 + HIGHER_REGIONS[IMMORTAL_SECTS[sectId].region].danger * 150;
cmd('nativewar', 'Native-sect wars beyond the gate + sealed-bid immortal lots', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const mine = n.immortalSect.id;
  const warOf = sectId => Object.values(w.nativeWars)
    .find(x => x.attacker === sectId || x.defender === sectId);
  if (sub === 'declare') {
    const target = (ctx.args[1] || '').toLowerCase(), s = IMMORTAL_SECTS[target];
    if (!mine) return R('🌌 Native wars are native-sect business. Join beyond the gate: .immortalsect join <id> (standing in their region)');
    if (!s || target === mine)
      return R('Usage: .nativewar declare <' + Object.keys(IMMORTAL_SECTS).filter(x => x !== mine).join('|') + '>');
    if (!n.higherRegion) return R('🌌 Wars are declared beyond the gate. Cross: .higherworld travel ' + IMMORTAL_SECTS[mine].region);
    if (warOf(mine) || warOf(target))
      return R('⚔️ A native war already rages involving one of these sects. Strike/defend: .nativewar strike|defend');
    const key = pactKey(mine, target);
    if (Date.now() - (w.nativeWarAt[key] || 0) < DAY && w.nativeWarAt[key])
      return R('🌌 The higher world keeps one day of peace between native wars. Even immortals let the stairs cool.');
    const hp = nativeWarHp(target);
    w.nativeWars[key] = { attacker: mine, defender: target, hp, maxHp: hp, shield: 0,
      attackers: {}, defenders: {}, names: {}, startedBy: ctx.from, at: Date.now() };
    w.chronicle2.unshift(`🌌⚔️ ${IMMORTAL_SECTS[mine].name} declares native war on ${s.name}`);
    return R(`🌌⚔️ *NATIVE WAR DECLARED — ${IMMORTAL_SECTS[mine].name} marches on ${s.name}* (${HIGHER_REGIONS[s.region].name}, war HP ${hp}).\nAttackers travel there and strike: .higherworld travel ${s.region} → .nativewar strike · defenders shield home ground: .nativewar defend (shield ${Math.ceil(hp * 0.75)} repels). Control pays stipend +50% and explore crystals.`,
      ['.nativewar strike', '.nativewar defend', '.immortalsect']);
  }
  if (sub === 'strike' || sub === 'defend') {
    if (!mine) return R('🌌 Join a native sect first: .immortalsect');
    const war = warOf(mine);
    if (!war) return R('🌌 No native war involves your sect. Declare: .nativewar declare <sect>');
    const attacking = sub === 'strike';
    if (attacking && war.attacker !== mine)
      return R(`⚔️ Your sect defends this war — shield your ground: .nativewar defend`);
    if (!attacking && war.defender !== mine)
      return R(`🛡️ Your sect attacks this war — strike their ground: .nativewar strike`);
    const ground = IMMORTAL_SECTS[war.defender].region;
    if (n.higherRegion !== ground)
      return R(`🌌 This war is fought on ${HIGHER_REGIONS[ground].name}. Stand there: .higherworld travel ${ground} (demands ${REALMS[HIGHER_REGIONS[ground].realm]})`);
    if (!spendEnergy(j, 20)) return R(`⚡ Need 20 energy (have ${j.energy}).`);
    const power = bodyPower(ctx.u) + petServantPower(j) + n.immortalSect.rank * 60;
    n.immortalSect.merit += 8;
    war.names[ctx.from] = ctx.u.name;
    const settle = (won, text) => {
      for (const id of Object.keys(won ? war.attackers : war.defenders)) {
        const u = ctx.peace.db.users[id]; if (!u) continue;
        const un = ensureNovel(u);
        un.immortalSect.merit += 50; un.fame += 6;
      }
      w.nativeControl[ground] = won ? war.attacker : war.defender;
      w.nativeWarAt[pactKey(war.attacker, war.defender)] = Date.now();
      w.chronicle2.unshift(text);
      delete w.nativeWars[pactKey(war.attacker, war.defender)];
    };
    if (!attacking) {
      war.shield += power;
      war.defenders[ctx.from] = (war.defenders[ctx.from] || 0) + power;
      if (war.shield >= war.maxHp * 0.75) {
        settle(false, `🛡️ ${IMMORTAL_SECTS[war.defender].name} repelled the native war for ${HIGHER_REGIONS[ground].name}`);
        return R(`🛡️🏆 *NATIVE WAR REPELLED — ${IMMORTAL_SECTS[war.defender].name} holds ${HIGHER_REGIONS[ground].name}!* Shield ${war.shield} broke the assault. Defenders: native merit +50, fame +6. Control stays home: stipend +50%, explore +1 crystal there.`,
          ['.immortalsect stipend', '.higherworld explore']);
      }
      return R(`🛡️ You shield ${HIGHER_REGIONS[ground].name}: +${power} shield (${war.shield}/${Math.ceil(war.maxHp * 0.75)} to repel) · native merit +8.`, ['.nativewar defend', '.nativewar']);
    }
    const absorbed = Math.min(war.shield, power);
    war.shield -= absorbed; war.hp -= (power - absorbed);
    war.attackers[ctx.from] = (war.attackers[ctx.from] || 0) + power;
    if (war.hp > 0)
      return R(`⚔️ You strike the ${IMMORTAL_SECTS[war.defender].name} guard: ${power} power${absorbed ? ` (${absorbed} eaten by shield)` : ''} · war HP ${war.hp}/${war.maxHp} · shield ${war.shield} · native merit +8.`, ['.nativewar strike', '.nativewar']);
    settle(true, `🌌⚔️ ${IMMORTAL_SECTS[war.attacker].name} seized ${HIGHER_REGIONS[ground].name} from ${IMMORTAL_SECTS[war.defender].name}`);
    return R(`🌌🏆 *NATIVE GROUND SEIZED — ${IMMORTAL_SECTS[war.attacker].name} takes ${HIGHER_REGIONS[ground].name}!* Attackers: native merit +50, fame +6. Your sect controls the region: stipend +50% (.immortalsect stipend), explore +1 crystal (.higherworld explore).`,
      ['.immortalsect stipend', '.higherworld explore', '.nativewar']);
  }
  // Sealed-bid lots: bids escrowed and hidden; seller close reveals all.
  if (sub === 'sealed' || sub === 'consign' || sub === 'bid' || sub === 'close') {
    const action = sub === 'sealed' ? (ctx.args[1] || '').toLowerCase() : sub;
    const argAt = sub === 'sealed' ? 2 : 1;
    if (!n.higherRegion)
      return R('🌌🏛️ Sealed bids are opened beyond the ascension gate. Cross: .higherworld travel <region>, then .nativewar sealed');
    const stockOf = (jj, nn) => ({ crystals: nn.beastCrystals, cores: jj.cores, herbs: jj.mats.herbs, ore: jj.mats.ore });
    const move = (jj, nn, kind, delta) => {
      if (kind === 'crystals') nn.beastCrystals += delta;
      else if (kind === 'cores') jj.cores += delta;
      else jj.mats[kind] += delta;
    };
    if (action === 'consign') {
      const kind = (ctx.args[argAt] || '').toLowerCase();
      const qty = parseInt(ctx.args[argAt + 1]) || 0, reserve = parseInt(ctx.args[argAt + 2]) || 0;
      if (!(kind in stockOf(j, n)) || qty <= 0 || reserve < 50)
        return R('Usage: .nativewar sealed consign <crystals|cores|herbs|ore> <qty> <reserveStones≥50> — bids stay sealed until you close');
      if (stockOf(j, n)[kind] < qty) return R(`You hold ${stockOf(j, n)[kind]} ${kind}.`);
      move(j, n, kind, -qty);
      const lot = { id: w.seq++, kind, qty, reserve, seller: ctx.from,
        sellerName: ctx.u.name, bids: {}, region: n.higherRegion, at: Date.now() };
      w.sealedLots.push(lot);
      return R(`🌌🤐 Sealed lot #${lot.id} consigned in ${HIGHER_REGIONS[n.higherRegion].name}: ${qty} ${kind}, reserve ${reserve} stones. Bids are hidden — count only — until you close: .nativewar sealed close ${lot.id}. Bidders: .nativewar sealed bid ${lot.id} <stones>`,
        ['.nativewar sealed']);
    }
    if (action === 'bid') {
      const lot = w.sealedLots.find(x => x.id === parseInt(ctx.args[argAt]));
      const amount = parseInt(ctx.args[argAt + 1]) || 0;
      if (!lot || amount < 10) return R('Usage: .nativewar sealed bid <lot> <stones≥10> — your bid is sealed; nobody sees it but the gate');
      if (lot.seller === ctx.from) return R('No bidding on your own sealed lot. The natives see everything, even sealed.');
      const prev = lot.bids[ctx.from]?.amount || 0;
      if (j.stones + prev < amount) return R(`You hold ${j.stones} stones${prev ? ` (+${prev} already sealed)` : ''}; ${amount} escrows until close.`);
      j.stones += prev - amount;
      lot.bids[ctx.from] = { amount, name: ctx.u.name };
      return R(`🌌🤐 Sealed bid locked on lot #${lot.id} (${lot.qty} ${lot.kind}) — ${Object.keys(lot.bids).length} bid(s) sealed, amounts hidden. Seller closes to reveal: .nativewar sealed close ${lot.id}`,
        ['.nativewar sealed']);
    }
    if (action === 'close') {
      const lot = w.sealedLots.find(x => x.id === parseInt(ctx.args[argAt]));
      if (!lot || lot.seller !== ctx.from) return R('Only the seller opens a sealed lot.');
      w.sealedLots = w.sealedLots.filter(x => x !== lot);
      const bids = Object.entries(lot.bids)
        .map(([id, b]) => ({ id, ...b })).sort((a, b) => b.amount - a.amount);
      const reveal = bids.length
        ? bids.map(b => `${b.name} ${b.amount}`).join(' · ') : 'no bids';
      if (!bids.length || bids[0].amount < lot.reserve) {
        for (const b of bids) {
          const u = ctx.peace.db.users[b.id];
          if (u) ensureJ(u).stones += b.amount;
        }
        move(j, n, lot.kind, lot.qty);
        return R(`🌌🤐 Sealed lot #${lot.id} opened: ${reveal}. ${bids.length ? `Top bid under the ${lot.reserve}-stone reserve — every bid refunded` : 'No bids'}; ${lot.qty} ${lot.kind} returned. The gate keeps secrets and refunds.`,
          ['.nativewar sealed']);
      }
      const winner = bids[0];
      // Wave 6: closed sales stay on record for escrow disputes (.heirduel dispute).
      w.sealedClosed[lot.id] = { id: lot.id, kind: lot.kind, qty: lot.qty,
        amount: winner.amount, seller: lot.seller, sellerName: lot.sellerName,
        winner: winner.id, winnerName: winner.name, at: Date.now() };
      for (const b of bids.slice(1)) {
        const u = ctx.peace.db.users[b.id];
        if (u) ensureJ(u).stones += b.amount;
      }
      const fee = Math.round(winner.amount * 0.1), net = winner.amount - fee;
      j.stones += net; n.fame += 4;
      const buyer = ctx.peace.db.users[winner.id];
      if (buyer) move(ensureJ(buyer), ensureNovel(buyer), lot.kind, lot.qty);
      return R(`🌌🔨 *SEALED LOT SOLD* #${lot.id}: ${lot.qty} ${lot.kind} to ${winner.name} — bids revealed: ${reveal}. Winning ${winner.amount} stones · gate fee ${fee} burned · you net ${net} stones · fame +4. Losers refunded whole.`,
        ['.nativewar sealed', '.immortalsect market']);
    }
    return R(`🌌🤐 *SEALED-BID LOTS — ${HIGHER_REGIONS[n.higherRegion].name}* · stones only, bids hidden until close, reserve or refunds, 10% gate fee · you hold ${j.stones} stones\n` +
      (w.sealedLots.length
        ? w.sealedLots.map(l => `#${l.id} ${l.qty} ${l.kind} · reserve ${l.reserve} · ${Object.keys(l.bids).length} sealed bid(s) · seller ${l.sellerName}`).join('\n')
        : 'No sealed lots standing. Open auction lots live at .immortalsect market.') +
      `\nConsign: .nativewar sealed consign crystals 5 200 · bid: .nativewar sealed bid <lot> <stones> · close/reveal: .nativewar sealed close <lot>`,
      ['.nativewar sealed consign crystals 5 200', '.immortalsect market']);
  }
  const wars = Object.values(w.nativeWars);
  return R(`🌌⚔️ *NATIVE-SECT WARS* — yours: ${mine ? IMMORTAL_SECTS[mine].name : 'no native sect (.immortalsect)'} · you stand ${n.higherRegion ? HIGHER_REGIONS[n.higherRegion].name : 'in the lower world'}\n` +
    Object.entries(IMMORTAL_SECTS).map(([id, s]) =>
      `${s.icon} ${s.name} — ${HIGHER_REGIONS[s.region].name}${w.nativeControl[s.region] ? ` · controlled by ${IMMORTAL_SECTS[w.nativeControl[s.region]].name}` : ' · uncontrolled'}`).join('\n') + '\n' +
    (wars.length
      ? wars.map(x => `⚔️ ${IMMORTAL_SECTS[x.attacker].name} vs ${IMMORTAL_SECTS[x.defender].name} · HP ${x.hp}/${x.maxHp} · shield ${x.shield}`).join('\n')
      : 'No native wars raging. Ground is stipend and crystals — take it.') +
    `\nDeclare: .nativewar declare <sect> · strike/defend on defender ground · sealed-bid lots: .nativewar sealed`,
    ['.nativewar sealed', '.immortalsect', '.higherworld']);
}, ['sectwar', 'sealedbid']);

// ── Guild-raid roles + enrage ────────────────────────────────────────────
// Roles are taken inside the live raid (.guildraid strike composes them);
// enrage at 30% boss HP resists damage and mauls strikers unless a
// tactician's marks, a support's shield, or a vanguard answer it.
cmd('raidrole', 'Guild-raid party roles vs boss enrage: vanguard/support/tactician', ctx => {
  const n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const raid = w.guildRaid;
  if (!raid) return R('🏷️ No S-rank raid open. An S-tag leader opens one: .guildraid open — roles are taken inside the party.');
  raid.roles ??= {};
  if (RAID_ROLES[sub]) {
    if (raid.party[ctx.from] === undefined)
      return R('🏷️ Roles are for party members. A-tag or better: .guildraid join first.');
    raid.roles[ctx.from] = sub;
    const [icon, label, desc] = RAID_ROLES[sub];
    return R(`🏷️${icon} *${ctx.u.name} takes the ${label} role* in the S-rank party. ${desc}.\nBoss ${raid.hp}/${raid.maxHp} HP${raid.enraged ? ' · 🔥 ENRAGED' : ` · enrages at ${raidEnrageHp(raid.maxHp)} HP`} · marks ${raid.marks || 0} · shield ${raid.shield || 0}. Strike: .guildraid strike`,
      ['.guildraid strike', '.raidrole']);
  }
  return R(`🏷️🐉 *RAID ROLES / ENRAGE* — boss ${raid.hp}/${raid.maxHp} HP · pool ${fmt(raid.pool)} · ${raid.enraged ? '🔥 ENRAGED: damage resisted 20%, strikers mauled' : `enrages below ${raidEnrageHp(raid.maxHp)} HP (pool +25%)`} · marks ${raid.marks || 0}/5 · party shield ${raid.shield || 0}\n` +
    Object.entries(raid.party).map(([id]) =>
      `${raid.names[id]} — ${raid.roles[id] ? RAID_ROLES[raid.roles[id]][1] : 'no role'} · ${raid.party[id]} contribution`).join('\n') + '\n' +
    Object.entries(RAID_ROLES).map(([id, [icon, label, desc]]) =>
      `${icon} .raidrole ${id} — ${label}: ${desc}`).join('\n') +
    `\nYour tag: ${n.guildTag || 'unassessed'} · strike: .guildraid strike`,
    ['.raidrole vanguard', '.raidrole support', '.raidrole tactician']);
}, ['raidroles', 'enrage']);

// ── Mayor decrees + recall ───────────────────────────────────────────────
// A mayor governs by decree (one live, three days, composed into
// service/stipend/salary/defense) — and citizens answer by recall:
// resident signatures remove the mayor and clear the decree.
cmd('decree', 'Mayor decrees (festival/market/tax/wall-watch) + citizen recall', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region;
  const town = (w.mayors[region] ??= { mayor: null, mayorName: null, termAt: 0, election: null, salaryAt: 0 });
  const live = decreeActive(w, region);
  if (sub === 'issue') {
    const id = (ctx.args[1] || '').toLowerCase(), d = DECREES[id];
    if (town.mayor !== ctx.from && !regentGoverns(w, region, town, ctx.from))
      return R(`🏛️ Only the mayor of ${REGIONS[region].name} issues decrees${town.mayor ? ` (${town.mayorName})` : ' — and there is none. Stand: .mayor run'} — or the crisis regent (.mayortax regent). Citizens recall: .decree recall`);
    if (!d) return R('Usage: .decree issue <' + Object.keys(DECREES).join('|') + '>');
    if (live) return R(`🏛️ ${DECREES[live.id][1]} already governs ${REGIONS[region].name} until ${new Date(live.until).toDateString()}. Revoke first: .decree revoke`);
    if (n.citizen.pts < 20)
      return R(`Issuing a decree costs 20 citizen points of political capital (spendable ${n.citizen.pts}). Serve: .settlement serve`);
    n.citizen.pts -= 20;
    recordRegentAction(town, ctx.from, 'decree ' + id, 2000); // wave 10 regent audit
    w.decrees[region] = { id, by: ctx.from, byName: ctx.u.name, until: Date.now() + 3 * DAY };
    w.chronicle2.unshift(`🏛️ Mayor ${ctx.u.name} decreed ${d[1]} in ${REGIONS[region].name}`);
    return R(`🏛️📜 *${d[0]} ${d[1].toUpperCase()} — ${REGIONS[region].name}, three days.* ${d[2]}. Spent 20 citizen points.\nCitizens who hate it recall the mayor: .decree recall (${RECALL_THRESHOLD} resident signatures).`,
      ['.decree', '.settlement serve', '.settlement claim']);
  }
  if (sub === 'revoke') {
    if (town.mayor !== ctx.from) return R('🏛️ Only the mayor revokes a decree. Citizens recall: .decree recall');
    if (!live) return R(`🏛️ No decree governs ${REGIONS[region].name}. Issue: .decree issue <id>`);
    delete w.decrees[region];
    return R(`🏛️📜 ${DECREES[live.id][1]} revoked in ${REGIONS[region].name}. The town breathes at its own pace again.`, ['.decree']);
  }
  if (sub === 'recall') {
    if (!town.mayor) return R(`🏛️ No mayor governs ${REGIONS[region].name} — nobody to recall. Stand: .mayor run`);
    if (town.mayor === ctx.from)
      return R('🏛️ Mayors do not sign their own recall. Govern better, or revoke the decree: .decree revoke');
    if (citizenTier(n.citizen.lifetime) < 1)
      return R('Visitors do not recall mayors. Become a Resident first (20 lifetime citizen pts): .settlement serve');
    let petition = w.recalls[region];
    if (!petition || petition.against !== town.mayor)
      petition = w.recalls[region] = { against: town.mayor, againstName: town.mayorName, signatures: {}, at: Date.now() };
    if (petition.signatures[ctx.from])
      return R(`🗳️ You already signed the recall of ${town.mayorName} (${Object.keys(petition.signatures).length}/${RECALL_THRESHOLD} signatures).`);
    petition.signatures[ctx.from] = ctx.u.name;
    const count = Object.keys(petition.signatures).length;
    if (count < RECALL_THRESHOLD)
      return R(`🗳️📜 *Recall petition against Mayor ${town.mayorName} of ${REGIONS[region].name}: ${count}/${RECALL_THRESHOLD} resident signatures* (${Object.values(petition.signatures).join(' · ')}). One more resident ends the term: .decree recall`,
        ['.decree recall', '.decree']);
    const fallen = town.mayorName, fallenId = town.mayor;
    town.mayor = null; town.mayorName = null; town.termAt = 0; town.salaryAt = 0;
    town.consecutive = 0; town.lastMayor = null; // recall breaks the streak
    delete w.decrees[region]; delete w.recalls[region];
    const fu = ctx.peace.db.users[fallenId];
    if (fu) ensureNovel(fu).fame = Math.max(0, ensureNovel(fu).fame - 5);
    w.chronicle2.unshift(`🏛️ Mayor ${fallen} recalled by the citizens of ${REGIONS[region].name}`);
    return R(`🏛️🗳️ *MAYOR RECALLED — ${fallen} is removed from ${REGIONS[region].name}* (${count} resident signatures: ${Object.values(petition.signatures).join(' · ')}). Decree cleared, fame -5. The settlement chooses again: .mayor run`,
      ['.mayor run', '.settlement']);
  }
  return R(`🏛️📜 *DECREES / RECALL — ${REGIONS[region].name}* · mayor ${town.mayor ? `*${town.mayorName}*` : 'none (.mayor run)'} · you are ${CITIZEN_TIERS[citizenTier(n.citizen.lifetime)][0]}\n` +
    (live ? `${DECREES[live.id][0]} In force: *${DECREES[live.id][1]}* until ${new Date(live.until).toDateString()} — ${DECREES[live.id][2]}\n` : 'No decree in force.\n') +
    Object.entries(DECREES).map(([id, [icon, label, desc]]) =>
      `${icon} .decree issue ${id} — ${label}: ${desc}`).join('\n') +
    `\nMayor issues (20 citizen pts, 3 days, one live) · revoke: .decree revoke · citizens recall (${RECALL_THRESHOLD} resident signatures): .decree recall`,
    ['.decree issue festival', '.decree recall', '.mayor']);
}, ['decrees', 'recallmayor']);

// ── Tide-scar mutations ──────────────────────────────────────────────────
// Scarred land mutates its beasts; hunt them and the mutation takes in
// you — level capped by the scar, trait in the body, damage in that
// region's tides/boss waves. Purge it with herbs if it itches.
cmd('scarmutation', 'Tide-scar mutations: hunt mutated beasts, mutate, purge', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region, scar = tideScarLevel(w, region);
  const level = n.scarMutations[region] || 0;
  if (sub === 'hunt' || sub === 'embrace') {
    if (!scar)
      return R(`🌊 ${REGIONS[region].name} carries no tide scar — its beasts are ordinary and so are you. Scars come from repelled tides: .beasttide start → defend. Mutations: .scarmutation`);
    if (!spendEnergy(j, 20)) return R(`⚡ Need 20 energy (have ${j.energy}).`);
    const foe = 300 + scar * 220;
    const mine = Math.round((bodyPower(ctx.u) + petServantPower(j)) * (0.85 + ctx.peace.rng() * 0.3));
    if (mine <= foe) {
      j.injury = (j.injury || 0) + 1; n.impurity = Math.min(150, n.impurity + 10);
      return R(`🌊🧬 *MUTATED BEAST REJECTS YOU* — scar Lv${scar} foe ${foe} vs your body ${mine}. Injury +1, impurity +10 (scar-mud in the meridians). Gear does not mutate. Grow the body, or cleanse the scar: .tideboss cleanse`,
        ['.cultivate', '.tideboss cleanse']);
    }
    n.mutationHunts++;
    n.beastCrystals += scar;
    if (level >= scar) {
      gainQi(ctx.u, 40 * scar);
      return R(`🌊🧬 Mutated beast slain on scar Lv${scar} land: +${scar} beast crystals, +${40 * scar} qi. Your mutation already matches the scar (Lv${level} ${scarMutationFor(level)[1]}) — a deeper scar mutates deeper. Tide damage here +${level * 10}%.`,
        ['.beasttide', '.tideboss summon']);
    }
    const next = level + 1, [, trait, stat] = scarMutationFor(next);
    n.scarMutations[region] = next;
    if (!n.traits.includes(trait)) n.traits.push(trait);
    const got = capStat(j, stat, 2);
    n.fame += 3;
    return R(`🌊🧬 *SCAR MUTATION TAKES — ${trait} (Lv${next})!* The mutated beast's blood rewrites yours on ${REGIONS[region].name} scar Lv${scar} land: ${stat.toUpperCase()} +${got} (capped), +${scar} beast crystals, fame +3.\nTide/boss damage in this region +${next * 10}% (.beasttide defend · .tideboss strike). Deeper scar, deeper mutation. Purge: .scarmutation purge`,
      ['.beasttide defend', '.scarmutation']);
  }
  if (sub === 'purge') {
    if (!level) return R(`🧬 No mutation from ${REGIONS[region].name} in your blood. Hunt scarred beasts: .scarmutation hunt`);
    if (j.mats.herbs < 10 || j.stones < 20)
      return R(`Purging the Lv${level} mutation needs 10 herbs + 20 stones (have ${j.mats.herbs}/${j.stones}).`);
    j.mats.herbs -= 10; j.stones -= 20;
    n.scarMutations[region] = 0;
    n.traits = n.traits.filter(t => !SCAR_MUTATIONS.some(m => m[1] === t));
    n.impurity = Math.max(0, n.impurity - 20);
    return R(`🪷🧬 Mutation purged — ${REGIONS[region].name} leaves your blood (impurity -20 → ${n.impurity}). The scar remains; the beast in you does not. Hunt again any time: .scarmutation hunt`,
      ['.scarmutation', '.antidote']);
  }
  return R(`🌊🧬 *SCAR MUTATIONS* — mutation hunts ${n.mutationHunts} · impurity ${n.impurity}\n` +
    Object.entries(REGIONS).map(([id, r]) => {
      const s = tideScarLevel(w, id), m = n.scarMutations[id] || 0;
      return `${id === region ? '📍' : '▫️'} ${r.name}: scar Lv${s}${m ? ` · your mutation Lv${m} ${scarMutationFor(m)[1]} (tide damage +${m * 10}%)` : s ? ' · mutated beasts hunt here' : ''}`;
    }).join('\n') + '\n' +
    SCAR_MUTATIONS.map(([lv, trait, stat]) =>
      `Lv${lv} ${trait} (+${stat.toUpperCase()}, scar Lv${lv}+ land)`).join(' · ') +
    `\nHunt/embrace: .scarmutation hunt (20 energy, body vs scar foe) · purge: .scarmutation purge (10 herbs + 20 stones) · scars: .tideboss`,
    ['.scarmutation hunt', '.tideboss', '.beasttide']);
}, ['mutation', 'scarhunt']);

// ── Antidote resistance + poison weapons ─────────────────────────────────
// The body learns each antidote recipe (potency falls to a 40% floor —
// rotate recipes) and that learning blunts poison. Poison is crafted
// from herbs/crystals or extracted from your own impurity, coats a
// weapon for three strikes, and lands as impurity on the target —
// elders may not poison juniors (elder law holds).
cmd('poisoncraft', 'Antidote resistance + poison weapons: extract, brew, coat, strike', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'extract') {
    if (n.impurity < 20)
      return R(`🧪 Extracting poison needs 20 impurity in your own meridians (have ${n.impurity}). Cloudy pills fill you: .pillforge — or brew clean: .poisoncraft brew`);
    if (!spendEnergy(j, 10)) return R(`⚡ Need 10 energy (have ${j.energy}).`);
    n.impurity -= 20; n.poisonVials++; n.poisonCrafted++;
    return R(`🧪☠️ You sweat black impurity into a vial: impurity -20 → ${n.impurity}, poison vials ${n.poisonVials} (potency ${poisonPotencyFor(j, n)}). Your poison was always a weapon; now it has a cork. Coat: .poisoncraft coat`,
      ['.poisoncraft coat', '.pillpoison']);
  }
  if (sub === 'brew') {
    if (j.mats.herbs < 8 || n.beastCrystals < 1)
      return R(`Brewing poison needs 8 herbs + 1 beast crystal (have ${j.mats.herbs}/${n.beastCrystals}). Or extract your own impurity: .poisoncraft extract`);
    if (!spendEnergy(j, 12)) return R(`⚡ Need 12 energy (have ${j.energy}).`);
    j.mats.herbs -= 8; n.beastCrystals--; n.poisonVials++; n.poisonCrafted++;
    const a = attributes(ctx.u);
    if (a.int >= 15) n.poisonVials++; // a sharp mind stretches the batch
    return R(`🧪☠️ Poison brewed — vials ${n.poisonVials} (potency ${poisonPotencyFor(j, n)}${a.int >= 15 ? ', INT stretched the batch +1 vial' : ''}). Coat a weapon: .poisoncraft coat · antidote resistance blunts it on the target.`,
      ['.poisoncraft coat', '.antidote']);
  }
  if (sub === 'coat') {
    if (!j.weapon) return R('☠️ No weapon to coat. Forge one: .forge weapon — poison needs an edge.');
    if (n.poisonVials < 1) return R('☠️ No poison vials. Extract impurity or brew: .poisoncraft extract|brew');
    // Wave 10 booster variants (.patentterm): a coating carries a
    // named poison strain; variant boosters answer that strain.
    const strain = POISON_STRAINS[(ctx.args[1] || '').toLowerCase()]
      ? (ctx.args[1] || '').toLowerCase() : 'venom';
    n.poisonVials--;
    j.weapon.poison = { charges: 3, power: poisonPotencyFor(j, n), strain };
    return R(`☠️🗡️ *${j.weapon.name} coated* — ${POISON_STRAINS[strain][1]} poison potency ${j.weapon.poison.power}, 3 strikes. Strike a rival: .poisoncraft strike @user (elders may not poison juniors). Vials left ${n.poisonVials}.`,
      ['.poisoncraft strike', '.duel']);
  }
  if (sub === 'strike') {
    const target = ctx.mentions[0] ? ctx.peace.db.users[ctx.mentions[0]] : null;
    if (!target) return R('Usage: .poisoncraft strike @user — coated weapon required (.poisoncraft coat)');
    if (ctx.mentions[0] === ctx.from) return R('☠️ Poisoning yourself is just impurity with extra steps. Extract it instead: .poisoncraft extract');
    if (!j.weapon?.poison?.charges)
      return R('☠️ Your weapon carries no poison. Coat it: .poisoncraft coat (1 vial, 3 strikes)');
    const tj = ensureJ(target), tn = ensureNovel(target);
    if (j.realm - tj.realm >= 2)
      return R(`⚖️ Elder law: a ${REALMS[j.realm]} does not poison a ${REALMS[tj.realm]} junior. Scheme through proxies (.elderlaw) or pick a peer.`);
    if (!spendEnergy(j, 15)) return R(`⚡ Need 15 energy (have ${j.energy}).`);
    const resist = poisonResistanceFor(tn, j.weapon.poison.strain || 'venom');
    const applied = Math.round(j.weapon.poison.power * (1 - resist));
    j.weapon.poison.charges--;
    if (!j.weapon.poison.charges) delete j.weapon.poison;
    tn.impurity = Math.min(150, tn.impurity + applied);
    if (applied >= 40) tj.injury = (tj.injury || 0) + 1;
    j.chaos = (j.chaos || 0) + 1; j.rep = Math.max(0, j.rep - 1);
    n.poisonStrikes++;
    return R(`☠️🗡️ *POISON STRIKE on ${target.name}* — impurity +${applied} → ${tn.impurity} (${impurityBand(tn.impurity)})${resist ? ` (their antidote resistance/cleansing blunted ${Math.round(resist * 100)}%)` : ''}${applied >= 40 ? ', injury +1' : ''}. Your chaos +1, rep -1. Charges left ${j.weapon.poison?.charges || 0}. Their answer: .antidote use · .pillpoison detox`,
      ['.poisoncraft', '.antidote']);
  }
  const resistRows = Object.entries(ANTIDOTE_RECIPES).map(([id, r]) => {
    const uses = n.antidoteResistance[id] || 0;
    return `${r.name}: used ${uses}× · answers at ${Math.round(antidoteResistanceFactor(uses) * 100)}%`;
  }).join('\n');
  return R(`🧪☠️ *POISON / ANTIDOTE RESISTANCE* — impurity ${n.impurity} (${impurityBand(n.impurity)}) · vials ${n.poisonVials} · potency ${poisonPotencyFor(j, n)} · poison strikes ${n.poisonStrikes}\n` +
    `Weapon: ${j.weapon ? `${j.weapon.name}${j.weapon.poison ? ` ☠️ coated (${j.weapon.poison.power} potency, ${j.weapon.poison.charges} charges)` : ' (uncoated)'}` : 'none (.forge weapon)'}\n` +
    `Your resistance blunts poison on you by ${Math.round(poisonResistanceFor(n) * 100)}%.\n${resistRows}\n` +
    `Resistance falls to a 40% floor per recipe — rotate antidotes to stay potent.\nExtract (20 impurity → vial): .poisoncraft extract · brew (8 herbs + 1 crystal): .poisoncraft brew · coat: .poisoncraft coat · strike: .poisoncraft strike @user`,
    ['.poisoncraft extract', '.poisoncraft coat', '.antidote']);
}, ['poisonweapon', 'antidoteresist']);

// ── Pet gen4 mythic fusion + stud market ─────────────────────────────────
// Two gen3 apexes fuse into a gen4 mythic (both consumed, strongest
// child) — or a gen3 is listed at stud: it stays home, a buyer's gen3
// mates with it, and the gen4 child is weaker than fusion but both
// parents survive. Fusion for power, stud for bloodlines.
cmd('petmythic', 'Pet fourth-generation mythic fusion + stud market (gen3 at stud)', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'fuse') {
    const ready = n.offspring.filter(o => o.gen === 3);
    if (ready.length < 2)
      return R(`🐾👑 Mythic fusion needs TWO third-generation apex offspring — you have ${ready.length}. Fuse gen2 pairs first: .petfusion fuse <name> · or hire a stud: .petmythic stud`);
    if (n.beastCrystals < 15)
      return R(`Mythic fusion burns 15 beast crystals (have ${n.beastCrystals}). Hunt: .beastcrystal hunt · higher world: .higherworld explore`);
    const [a, b] = ready.slice(-2);
    const name = ctx.args.slice(1).join(' ') || 'Mythic';
    n.beastCrystals -= 15;
    n.offspring = n.offspring.filter(o => o !== a && o !== b);
    const form = gen4Form(a.lineage, b.lineage);
    const mythic = { name, form, gen: 4, lineage: `${a.lineage}+${b.lineage}`,
      parents: [a.name, b.name], power: mythicFusionPower(a.power, b.power),
      xp: 0, evolutions: 1, branch2: 'mythic' };
    n.offspring.push(mythic); syncOffspring(j, n);
    const got = capStat(j, 'wil', 2);
    n.fame += 10;
    return R(`🐾🌌 *FOURTH-GENERATION MYTHIC FUSION — ${name}, the ${form}!* ${a.name} and ${b.name} are one legend now: power ${mythic.power}, fighting beside you (no party slot). Your WIL +${got} (bond, capped), fame +10.\nList it at stud: .petmythic stud list <stones> · lineage: .petbreed`,
      ['.petmythic', '.petbreed']);
  }
  if (sub === 'stud' || sub === 'list' || sub === 'hire') {
    const action = sub === 'stud' ? (ctx.args[1] || '').toLowerCase() : sub;
    const argAt = sub === 'stud' ? 2 : 1;
    if (action === 'list') {
      const price = parseInt(ctx.args[argAt]) || 0;
      const idx = parseInt(ctx.args[argAt + 1]);
      const o = Number.isInteger(idx) && n.offspring[idx - 1] ? n.offspring[idx - 1]
        : n.offspring.filter(x => x.gen >= 3).at(-1);
      if (!o || o.gen < 3)
        return R('🐾 Only third-generation apex (or mythic) offspring stand at stud. Fuse: .petfusion fuse <name>');
      if (price < 100) return R('Usage: .petmythic stud list <stones≥100> [offspring#] — apex blood does not rent cheap');
      if (w.studLots.some(l => l.seller === ctx.from && l.stud.name === o.name))
        return R(`🐾 ${o.name} already stands at stud. Hire it out or close: .petmythic stud close <lot>`);
      const lot = { id: w.seq++, seller: ctx.from, sellerName: ctx.u.name, price,
        stud: { name: o.name, form: o.form, gen: o.gen, lineage: o.lineage, power: o.power },
        at: Date.now() };
      w.studLots.push(lot);
      return R(`🐾🏛️ Stud lot #${lot.id}: *${o.name}* (${o.form}, gen ${o.gen}, power ${o.power}, pedigree value ${pedigreeValue(o)}) stands at stud for ${price} stones — it stays at your side; buyers mate their gen3 with it. Hire: .petmythic stud hire ${lot.id}`,
        ['.petmythic stud']);
    }
    if (action === 'hire') {
      const lot = w.studLots.find(x => x.id === parseInt(ctx.args[argAt]));
      if (!lot) return R('Usage: .petmythic stud hire <lot> — see studs: .petmythic stud');
      if (lot.seller === ctx.from) return R('🐾 Your own stud needs no hiring — fuse your apexes: .petmythic fuse <name>, or close the lot: .petmythic stud close ' + lot.id);
      const mate = n.offspring.filter(o => o.gen === 3).at(-1);
      if (!mate)
        return R('🐾 Stud breeding needs your own third-generation apex to mate. Fuse gen2 pairs: .petfusion fuse <name>');
      if (j.stones < lot.price)
        return R(`Stud lot #${lot.id} costs ${lot.price} stones (you hold ${j.stones}). Explore: .higherworld explore`);
      j.stones -= lot.price;
      const seller = ctx.peace.db.users[lot.seller];
      if (seller) {
        ensureJ(seller).stones += Math.round(lot.price * 0.9);
        ensureNovel(seller).studAt = Date.now();
      }
      w.studLots = w.studLots.filter(x => x !== lot);
      const form = gen4Form(mate.lineage, lot.stud.lineage);
      const child = { name: `${mate.name}×${lot.stud.name}`, form, gen: 4,
        lineage: `${mate.lineage}+${lot.stud.lineage}`,
        parents: [mate.name, lot.stud.name],
        power: studChildPower(mate.power, lot.stud.power),
        xp: 0, evolutions: 0, branch2: 'mythic' };
      n.offspring.push(child); syncOffspring(j, n);
      n.fame += 5;
      return R(`🐾🌌 *STUD BREEDING — a fourth-generation mythic is born: ${child.name}, the ${form}!* Power ${child.power} (stud-bred: both parents survive, weaker than fusion's ${mythicFusionPower(mate.power, lot.stud.power)}). Paid ${lot.price} stones (seller nets ${Math.round(lot.price * 0.9)}), fame +5. It fights beside you now.`,
        ['.petbreed', '.petmythic']);
    }
    if (action === 'close') {
      const lot = w.studLots.find(x => x.id === parseInt(ctx.args[argAt]));
      if (!lot || lot.seller !== ctx.from) return R('Only the owner closes a stud lot.');
      w.studLots = w.studLots.filter(x => x !== lot);
      return R(`🐾 Stud lot #${lot.id} closed — ${lot.stud.name} rests.`);
    }
    return R(`🐾🏛️ *STUD MARKET* — gen3+ at stud, child gen4 mythic, 10% fee · you hold ${j.stones} stones\n` +
      (w.studLots.length
        ? w.studLots.map(l => `#${l.id} ${l.stud.name} — ${l.stud.form} · gen ${l.stud.gen} · power ${l.stud.power} · ${l.price} stones · owner ${l.sellerName}`).join('\n')
        : 'No studs standing. Apex owners list first and rent the bloodline.') +
      `\nList yours: .petmythic stud list <stones> · hire (your gen3 mates): .petmythic stud hire <lot> · close: .petmythic stud close <lot>\nSelling outright is the breeding market: .petfusion market`,
      ['.petmythic stud list 800', '.petfusion market']);
  }
  const gen3 = n.offspring.filter(o => o.gen === 3).length;
  return R(`🐾🌌 *MYTHIC FUSION / STUD MARKET* — beast crystals ${n.beastCrystals} · gen3 apex ${gen3} (fusion needs 2 + 15 crystals) · offspring ${n.offspring.length}\n` +
    (n.offspring.length
      ? n.offspring.map((o, i) => `${i + 1}. ${o.name} — ${o.form} · gen ${o.gen} · ${o.lineage} · power ${o.power}`).join('\n')
      : 'No offspring. The line starts at .petbreed breed <name>.') +
    `\nFuse mythic: .petmythic fuse <name> · stud market: .petmythic stud · apex fusion: .petfusion`,
    ['.petmythic fuse Mythic', '.petmythic stud', '.petfusion']);
}, ['mythicfusion', 'studmarket']);

// ── Pact betrayal + tree-heart ransom ────────────────────────────────────
// Pacts (wave 4) can be betrayed: seize the tribute, eat the rep/chaos,
// and hand the betrayed faction a vendetta (tree wars +15%, peace
// cooldown waived). A stolen tree-heart can be ransomed back to its
// planter — stones for roots, 10% burned to the roots.
cmd('betrayal', 'Pact betrayal (seize tribute, earn a vendetta) + tree-heart ransom', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const factionName = id => HIGHER_FACTIONS[id] ? HIGHER_FACTIONS[id][1] : id;
  if (sub === 'betray') {
    if (!n.higher.faction) return R('👑 Betrayal is higher-faction business. Pledge first: .higherfaction pledge <id>');
    const other = (ctx.args[1] || '').toLowerCase();
    const pact = pactActive(w, n.higher.faction, other);
    if (!pact)
      return R(`🤝 No live pact with ${other || 'that faction'} to betray. Pacts: .factionpact — betrayal needs trust first.`);
    const loot = pact.tribute > 0 ? pact.tribute : 100;
    delete w.pacts[pactKey(n.higher.faction, other)];
    j.stones += loot;
    j.rep = Math.max(0, j.rep - 5); j.chaos = (j.chaos || 0) + 3;
    n.higher.merit = Math.max(0, n.higher.merit - 30);
    n.fame += 4; n.pactBetrayals++;
    w.vendettas[`${other}->${n.higher.faction}`] =
      { until: Date.now() + 7 * DAY, by: ctx.from, byName: ctx.u.name };
    w.chronicle2.unshift(`🌑 ${ctx.u.name} betrayed the ${pact.type} between ${factionName(n.higher.faction)} and ${factionName(other)}`);
    return R(`🌑🤝 *PACT BETRAYED — ${factionName(n.higher.faction)} breaks its ${pact.type} with ${factionName(other)}!* Seized ${loot} stones of tribute, fame +4 (infamy travels), rep -5, chaos +3, faction merit -30.\n⚔️ ${factionName(other)} holds a *vendetta* for 7 days: their tree-war blows against you land +15% and the peace cooldown is waived (.factionwar). Betrayals: ${n.pactBetrayals}.`,
      ['.factionwar', '.factionpact']);
  }
  if (sub === 'ransom') {
    const action = (ctx.args[1] || '').toLowerCase();
    if (action === 'demand') {
      const stones = parseInt(ctx.args[2]) || 0;
      const holding = n.stolenHeart
        || (j.soulbound?.name === 'Stolen Spirit Tree Heart'
          ? { region: j.region, planter: null, planterName: 'its planter' } : null);
      if (!holding)
        return R('🌑💚 You hold no stolen tree-heart to ransom. Steal one: .factionpact steal (Lv3+ tree, rival faction)');
      if (stones < 50) return R('Usage: .betrayal ransom demand <stones≥50> — hearts are not ransomed cheap');
      w.heartRansoms[ctx.from] = { stones, region: holding.region,
        planter: holding.planter, planterName: holding.planterName,
        holderName: ctx.u.name, at: Date.now() };
      return R(`🌑💚 *HEART RANSOM DEMANDED — ${stones} stones* for the ${REGIONS[holding.region].name} tree-heart, payable by ${holding.planterName}. Planter pays: .betrayal ransom pay (10% burns to the roots). Release the demand: .betrayal ransom release`,
        ['.betrayal ransom pay', '.spirittree']);
    }
    if (action === 'pay') {
      const entry = Object.entries(w.heartRansoms)
        .find(([, r]) => r.planter === ctx.from)
        || (ctx.mentions[0] && w.heartRansoms[ctx.mentions[0]]
          ? [ctx.mentions[0], w.heartRansoms[ctx.mentions[0]]] : null);
      if (!entry)
        return R('🌑💚 No heart ransom waits on you. A thief demands first: .betrayal ransom demand <stones> (after .factionpact steal)');
      const [holderId, ransom] = entry;
      // Wave 6 heart insurance still standing covers part of the ransom.
      const pol = n.heartInsurance;
      const covered = pol && pol.region === ransom.region && pol.until > Date.now()
        ? Math.min(pol.cover, ransom.stones) : 0;
      if (j.stones < ransom.stones - covered)
        return R(`The ransom is ${ransom.stones} stones${covered ? ` (insurance covers ${covered})` : ''} (you hold ${j.stones}). Explore: .higherworld explore · or war for the tree: .factionwar declare`);
      j.stones -= ransom.stones - covered;
      if (covered) { n.heartInsurance = null; n.insurancePayouts++; } // wave 7 fraud evidence
      const net = Math.round(ransom.stones * 0.9);
      const holder = ctx.peace.db.users[holderId];
      if (holder) {
        ensureJ(holder).stones += net;
        const hn = ensureNovel(holder);
        hn.stolenHearts = Math.max(0, hn.stolenHearts - 1);
        hn.stolenHeart = null; hn.heartRansoms++;
        if (ensureJ(holder).soulbound?.name === 'Stolen Spirit Tree Heart')
          ensureJ(holder).soulbound = null;
      }
      const tree = w.trees[ransom.region];
      if (tree) { tree.artifactClaimed = false; tree.health = Math.min(100, tree.health + 10); }
      delete w.heartRansoms[holderId];
      n.fame += 2;
      w.chronicle2.unshift(`🌑💚 ${ctx.u.name} ransomed the ${REGIONS[ransom.region].name} tree-heart from ${ransom.holderName}`);
      return R(`🌑💚 *HEART RANSOMED — the ${REGIONS[ransom.region].name} tree-heart returns to its roots!* Paid ${ransom.stones} stones${covered ? ` (heart insurance covered ${covered})` : ''} (${ransom.holderName} nets ${net}, 10% burned to the roots), fame +2. Claim it as planter: .spirittree artifact`,
        ['.spirittree artifact', '.factionwar']);
    }
    if (action === 'release') {
      if (!w.heartRansoms[ctx.from]) return R('🌑 No ransom demand of yours stands.');
      delete w.heartRansoms[ctx.from];
      return R('🌑💚 Ransom demand released. The stolen heart stays soulbound to you — for now.');
    }
    return R('Usage: .betrayal ransom demand <stones> · .betrayal ransom pay · .betrayal ransom release');
  }
  const pacts = Object.values(w.pacts).filter(p => p.until > Date.now());
  const vendettas = Object.entries(w.vendettas).filter(([, v]) => v.until > Date.now());
  const ransoms = Object.values(w.heartRansoms);
  return R(`🌑 *PACT BETRAYAL / HEART RANSOM* — yours: ${n.higher.faction ? factionName(n.higher.faction) : 'unpledged (.higherfaction)'} · betrayals ${n.pactBetrayals} · stolen hearts ${n.stolenHearts}\n` +
    (pacts.length
      ? pacts.map(p => `${p.type === 'alliance' ? '⚔️' : '🕊️'} ${factionName(p.a)} ⚭ ${factionName(p.b)} — ${p.type}${p.tribute ? ` · tribute ${p.tribute} stones to seize` : ''}`).join('\n')
      : 'No live pacts. Trust first, betrayal second: .factionpact') + '\n' +
    (vendettas.length
      ? vendettas.map(([k]) => { const [a, b] = k.split('->');
          return `⚔️ Vendetta: ${factionName(a)} → ${factionName(b)} (tree wars +15%, cooldown waived)`; }).join('\n') + '\n'
      : '') +
    (ransoms.length
      ? ransoms.map(r => `💚 Ransom: ${r.holderName} holds the ${REGIONS[r.region].name} heart for ${r.stones} stones (planter ${r.planterName})`).join('\n') + '\n'
      : '') +
    `Betray: .betrayal betray <faction> · ransom a stolen heart: .betrayal ransom demand <stones> · planter pays: .betrayal ransom pay`,
    ['.factionpact', '.factionwar']);
}, ['pactbetrayal', 'heartransom']);

// ── Rival heirs + memory theft ───────────────────────────────────────────
// Succession is contested: name a rival heir and defeat them in life,
// or they halve the legacy and thin the talent at reincarnation
// (.reincarnate claim composes it) — and a beaten rival steals your
// memories. Memories can also be stolen outright from the reborn:
// will/perception/comprehension guard them, never gear.
cmd('rivalheir', 'Rival heirs contest succession + memory theft from the reborn', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'name' || sub === 'raise') {
    const name = ctx.args.slice(1).join(' ');
    if (!n.heir)
      return R('👑 Name your heir first — a rival contests a succession that exists: .reincarnate heir <name> (Foundation+)');
    if (!name) return R('Usage: .rivalheir name <rival name>');
    n.rivalHeir = { name, defeated: false, wins: 0, at: Date.now() };
    return R(`👑⚔️ *Rival heir raised: ${name}* contests ${n.heir.name}'s succession (rival power ${rivalHeirPower(n)} — it grows on your fame and legacy).\nDefeat them in life: .rivalheir challenge — or at reincarnation they halve the legacy and thin the talent. A rival who beats you steals memories.`,
      ['.rivalheir challenge', '.reincarnate']);
  }
  if (sub === 'challenge' || sub === 'duel') {
    const rival = n.rivalHeir;
    if (!rival) return R('👑 No rival heir contests your line. Raise one: .rivalheir name <name> (heir named first)');
    if (rival.defeated)
      return R(`👑 ${rival.name} already submitted — succession is proven (+5 legacy at reincarnation). A new generation raises a new rival.`);
    if (!spendEnergy(j, 25)) return R(`⚡ Need 25 energy (have ${j.energy}).`);
    const foe = rivalHeirPower(n);
    const mine = Math.round((bodyPower(ctx.u) + petServantPower(j)
      + n.pastLife.fragments * 40 + n.legacyPts * 5) * (0.9 + ctx.peace.rng() * 0.2));
    if (mine <= foe) {
      rival.wins++;
      j.injury = (j.injury || 0) + 1;
      let stolen = '';
      if (n.pastLife.stage > 0) {
        n.pastLife.stage--; n.pastLife.fragments = Math.max(0, n.pastLife.fragments - 1);
        n.memoriesStolen++;
        stolen = ` They steal a past-life memory as they leave (stage → ${n.pastLife.stage}).`;
      }
      const docked = Math.min(n.legacyPts, 3); n.legacyPts -= docked;
      return R(`👑💀 *RIVAL HEIR PREVAILS — ${rival.name}* (${foe}) throws your body (${mine}) back. Injury +1, legacy -${docked}.${stolen} They grow stronger (+100 power per win). Grow, remember (.pastlife remember), challenge again.`,
        ['.rivalheir challenge', '.pastlife remember', '.cultivate']);
    }
    rival.defeated = true;
    n.legacyPts += 8; n.fame += 6;
    if (!n.titles.includes('Succession Proven')) n.titles.push('Succession Proven');
    return R(`👑🏆 *RIVAL HEIR DEFEATED — ${rival.name} kneels to ${n.heir?.name || 'the heir'}!* Your body ${mine} vs rival ${foe}. Legacy +8 (${n.legacyPts}), fame +6, title *Succession Proven*, +5 legacy at reincarnation. The line passes uncontested.`,
      ['.reincarnate', '.pastlife']);
  }
  if (sub === 'steal') {
    const target = ctx.mentions[0] ? ctx.peace.db.users[ctx.mentions[0]] : null;
    if (!target) return R('Usage: .rivalheir steal @user — steal a past-life memory from the reborn');
    if (ctx.mentions[0] === ctx.from) return R('🕊️ Your own memories are already yours. Remember them: .pastlife remember');
    const tj = ensureJ(target), tn = ensureNovel(target);
    if (tn.reincarnations < 1 || tn.pastLife.fragments < 1)
      return R(`🕊️ ${target.name} carries no past-life fragments to steal (generation ${tn.generation}). Memories are stolen from the reborn who remembered: .pastlife`);
    if (j.realm - tj.realm >= 2)
      return R(`⚖️ Elder law: a ${REALMS[j.realm]} does not strip a ${REALMS[tj.realm]} junior's memories. Pick a peer.`);
    if (Date.now() - n.memoryTheftAt < DAY && n.memoryTheftAt)
      return R('🌑 The dead remember your last theft. One memory theft per day, thief.');
    if (!spendEnergy(j, 25)) return R(`⚡ Need 25 energy (have ${j.energy}).`);
    n.memoryTheftAt = Date.now();
    const guard = memoryGuard(tj, tn);
    const mine = Math.round(memoryGuard(j, n) * (0.85 + ctx.peace.rng() * 0.3));
    if (mine <= guard) {
      j.injury = (j.injury || 0) + 1; j.rep = Math.max(0, j.rep - 3);
      return R(`🕊️💀 *MEMORY THEFT FAILED* — ${target.name}'s guard (${guard}: will/perception/comprehension/fragments) throws your mind (${mine}) out. Injury +1, rep -3. Gear does not pick memories. Grow WIL/PER: .enlighten · .pastlife remember`,
        ['.enlighten', '.pastlife remember']);
    }
    tn.pastLife.fragments--; tn.pastLife.stage = Math.max(0, tn.pastLife.stage - 1);
    tn.memoriesStolen++;
    const docked = Math.min(tn.legacyPts, 3); tn.legacyPts -= docked;
    n.pastLife.fragments++; n.legacyPts += 5; n.memoryThefts++;
    n.enlightenment = Math.min(100, n.enlightenment + 5);
    n.fame += 4;
    return R(`🕊️🌑 *MEMORY STOLEN from ${target.name}* — your mind ${mine} vs guard ${guard}. A past-life fragment is yours (fragments ${n.pastLife.fragments}), legacy +5 (${n.legacyPts}), comprehension ${n.enlightenment}%, fame +4. They lose the fragment, a memory stage, and ${docked} legacy. The dead notice.`,
      ['.pastlife', '.rivalheir']);
  }
  const rival = n.rivalHeir;
  return R(`👑⚔️ *RIVAL HEIR / MEMORY THEFT* — generation ${n.generation} · heir ${n.heir ? `*${n.heir.name}*` : 'unnamed (.reincarnate heir <name>)'} · legacy ${n.legacyPts} · fragments ${n.pastLife.fragments} · memories stolen by you ${n.memoryThefts}, from you ${n.memoriesStolen}\n` +
    (rival
      ? `Rival: *${rival.name}* — ${rival.defeated ? 'defeated, succession proven (+5 legacy at reincarnation)' : `power ${rivalHeirPower(n)}, wins ${rival.wins} — undefeated rivals halve legacy and thin talent at reincarnation`}\n`
      : 'No rival heir. Raise one to prove the succession — or live uncontested and unproven.\n') +
    `Name rival: .rivalheir name <name> · challenge: .rivalheir challenge (body + fragments + legacy vs rival power) · steal a memory: .rivalheir steal @reborn (will/perception/comprehension guard)`,
    ['.rivalheir challenge', '.pastlife remember', '.reincarnate']);
}, ['rival', 'memorysteal']);


// ── Wave 6: heirs, hard raids, treasury, mutation pets, immunity ───────
// Native-sect heir duels + sealed-lot escrow disputes, raid hard-mode
// affixes + role synergies, decree treasury + mayor term limits /
// impeachment trials, mutation breeding into pets, poison antidote-
// crafting duels + immunity quests, gen5 primordial + stud pedigree
// value, vendetta bounty boards + heart insurance, rival-heir factions
// + memory markets. All composed into wave 1–5 state: disputes rule on
// sealed sales, affixes/synergies move .guildraid strike, tax decrees
// feed the treasury, mutations ride offspring power, immunity blunts
// poison, pedigree prices studs, insurance pays on heart theft/ransom,
// heir factions stand behind .reincarnate claim.
// VIP dormant, gear combat-only (duels/raids/bounties grade the body),
// body levels.

// ── Native-sect heir duels + sealed-lot escrow disputes ──────────────────
// Sect-heir aspirants duel for native merit (and escrowed stakes); a
// sealed-lot sale either party calls crooked is disputed with a 10%
// bond, answered by the other party, and ruled by heir power.
cmd('heirduel', 'Native-sect heir duels + sealed-lot escrow disputes', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'challenge') {
    const target = ctx.mentions[0] ? ctx.peace.db.users[ctx.mentions[0]] : null;
    if (!target) return R('Usage: .heirduel challenge @user [stakeStones] — native-sect heirs duel for merit');
    if (ctx.mentions[0] === ctx.from) return R('🌌 Dueling your own shadow teaches nothing. Challenge a rival heir.');
    if (!n.immortalSect.id)
      return R('🌌 Heir duels are native-sect business. Join beyond the gate: .immortalsect join <id>');
    const tj = ensureJ(target), tn = ensureNovel(target);
    if (!tn.immortalSect.id)
      return R(`🌌 ${target.name} holds no native sect — no heir claim to duel. They join beyond the gate: .immortalsect`);
    if (j.realm - tj.realm >= 2 || tj.realm - j.realm >= 2)
      return R(`⚖️ Elder law: heir duels are peer duels (${REALMS[j.realm]} vs ${REALMS[tj.realm]} is not).`);
    const stake = Math.max(0, parseInt(ctx.args.find(a => /^\d+$/.test(a))) || 0);
    if (j.stones < stake) return R(`Stake is ${stake} stones (you hold ${j.stones}).`);
    if (Object.values(w.heirDuels).some(d => d.challenger === ctx.from || d.target === ctx.from))
      return R('🌌 A heir duel already waits on you. Accept/decline it first: .heirduel');
    j.stones -= stake;
    const id = w.seq++;
    w.heirDuels[id] = { id, challenger: ctx.from, challengerName: ctx.u.name,
      target: ctx.mentions[0], targetName: target.name, stake, at: Date.now() };
    return R(`🌌⚔️ *HEIR DUEL CHALLENGED — ${ctx.u.name}* (${IMMORTAL_SECTS[n.immortalSect.id].name}, ${IMMORTAL_RANKS[n.immortalSect.rank]}, heir power ${heirDuelPower(ctx.u, n)}) calls out *${target.name}* (${IMMORTAL_SECTS[tn.immortalSect.id].name}, heir power ${heirDuelPower(target, tn)})${stake ? ` for ${stake} escrowed stones` : ''}.\n${target.name} answers: .heirduel accept ${id} (matches the stake) or .heirduel decline ${id}. Body + native rank/merit decide — gear stays home.`,
      ['.heirduel accept ' + id, '.heirduel decline ' + id]);
  }
  if (sub === 'accept' || sub === 'decline') {
    const duel = w.heirDuels[parseInt(ctx.args[1])]
      || Object.values(w.heirDuels).find(d => d.target === ctx.from);
    if (!duel || duel.target !== ctx.from)
      return R('🌌 No heir duel waits on you. Challenge one: .heirduel challenge @user');
    delete w.heirDuels[duel.id];
    const challenger = ctx.peace.db.users[duel.challenger];
    if (sub === 'decline') {
      if (challenger) ensureJ(challenger).stones += duel.stake;
      n.immortalSect.merit = Math.max(0, n.immortalSect.merit - 5);
      return R(`🌌 ${ctx.u.name} declines the heir duel — native merit -5, stake refunded to ${duel.challengerName}. The sects remember who blinked.`);
    }
    if (!n.immortalSect.id) return R('🌌 Join a native sect before accepting a heir duel: .immortalsect');
    if (j.stones < duel.stake) return R(`Matching the stake needs ${duel.stake} stones (you hold ${j.stones}).`);
    if (!spendEnergy(j, 20)) return R(`⚡ Need 20 energy (have ${j.energy}).`);
    j.stones -= duel.stake;
    const cn = challenger ? ensureNovel(challenger) : n;
    const mine = Math.round(heirDuelPower(ctx.u, n) * (0.9 + ctx.peace.rng() * 0.2));
    const theirs = Math.round((challenger ? heirDuelPower(challenger, cn) : 0)
      * (0.9 + ctx.peace.rng() * 0.2));
    const iWin = mine > theirs;
    const winner = iWin ? ctx.u : challenger, loser = iWin ? challenger : ctx.u;
    const wn = ensureNovel(winner), ln = ensureNovel(loser);
    wn.heirDuels++; ln.heirDuels++; wn.heirDuelWins++;
    // Wave 8 sect-heir martial decree (.sectregalia decree martial).
    const martial = sectDecreeActive(w, wn.immortalSect.id)?.id === 'martial';
    wn.immortalSect.merit += martial ? 45 : 30; wn.fame += 6;
    ln.immortalSect.merit = Math.max(0, ln.immortalSect.merit - 10);
    ensureJ(winner).stones += duel.stake * 2;
    if (loser === ctx.u) j.injury = (j.injury || 0) + 1;
    w.chronicle2.unshift(`🌌⚔️ ${winner.name} won the heir duel against ${loser.name}`);
    return R(`🌌🏆 *HEIR DUEL ${iWin ? 'WON' : 'LOST'} — ${winner.name} stands heir-proven* (heir power ${iWin ? mine : theirs} vs ${iWin ? theirs : mine}). Winner: native merit +30, fame +6${duel.stake ? `, takes ${duel.stake * 2} escrowed stones` : ''}. Loser: merit -10${iWin ? '' : ', injury +1'}. Sect Heir is rank 5 — merit is the road: .immortalsect tribute`,
      ['.immortalsect', '.heirduel']);
  }
  if (sub === 'dispute') {
    const lot = w.sealedClosed[parseInt(ctx.args[1])];
    if (!lot)
      return R('Usage: .heirduel dispute <sealedLot#> — only a closed sealed sale can be disputed (.nativewar sealed)');
    if (lot.seller !== ctx.from && lot.winner !== ctx.from)
      return R(`🌌🤐 Sealed lot #${lot.id} was ${lot.sellerName} → ${lot.winnerName}. Only a party disputes its escrow.`);
    if (w.escrowCases[lot.id])
      return R(`🌌🤐 Lot #${lot.id} is already under dispute. The other party answers: .heirduel answer ${lot.id}`);
    const bond = escrowBond(lot.amount);
    if (j.stones < bond)
      return R(`Disputing lot #${lot.id} (${lot.amount} stones) bonds ${bond} stones (you hold ${j.stones}).`);
    j.stones -= bond; n.escrowDisputes++;
    const other = lot.seller === ctx.from ? lot.winner : lot.seller;
    const otherName = lot.seller === ctx.from ? lot.winnerName : lot.sellerName;
    w.escrowCases[lot.id] = { lot: lot.id, disputant: ctx.from,
      disputantName: ctx.u.name, other, otherName, bond, answered: false, at: Date.now() };
    return R(`🌌🤐⚖️ *ESCROW DISPUTE OPENED on sealed lot #${lot.id}* (${lot.qty} ${lot.kind}, ${lot.amount} stones, ${lot.sellerName} → ${lot.winnerName}). Bond ${bond} stones escrowed.\n${otherName} answers: .heirduel answer ${lot.id} — then either party calls the ruling: .heirduel rule ${lot.id} (heir power decides; loser pays the bond).`,
      ['.heirduel answer ' + lot.id, '.nativewar sealed']);
  }
  if (sub === 'answer') {
    const c = w.escrowCases[parseInt(ctx.args[1])];
    if (!c || c.other !== ctx.from)
      return R('🌌🤐 No escrow dispute waits on your answer. Dispute a closed sale: .heirduel dispute <lot>');
    c.answered = true;
    return R(`🌌🤐⚖️ ${ctx.u.name} answers the dispute on lot #${c.lot}. Either party now calls the ruling: .heirduel rule ${c.lot} — heir power (body + native rank/merit) decides, loser pays the ${c.bond}-stone bond.`,
      ['.heirduel rule ' + c.lot]);
  }
  if (sub === 'rule') {
    const c = w.escrowCases[parseInt(ctx.args[1])];
    if (!c || (c.disputant !== ctx.from && c.other !== ctx.from))
      return R('🌌🤐 No escrow case of yours to rule on. Open one: .heirduel dispute <lot>');
    if (!c.answered)
      return R(`🌌🤐 ${c.otherName} has not answered yet. A ruling needs both parties: .heirduel answer ${c.lot}`);
    delete w.escrowCases[c.lot];
    const disputant = ctx.peace.db.users[c.disputant];
    const other = ctx.peace.db.users[c.other];
    const dPower = Math.round(heirDuelPower(disputant, ensureNovel(disputant))
      * (0.9 + ctx.peace.rng() * 0.2));
    const oPower = Math.round(heirDuelPower(other, ensureNovel(other))
      * (0.9 + ctx.peace.rng() * 0.2));
    const disputantWins = dPower > oPower;
    const winner = disputantWins ? disputant : other;
    const loser = disputantWins ? other : disputant;
    // Bond returns to the disputant if they win; the loser pays an equal
    // compensation. If the disputant loses, the bond itself is the payment.
    if (disputantWins) {
      const pay = Math.min(ensureJ(loser).stones, c.bond);
      ensureJ(loser).stones -= pay;
      ensureJ(winner).stones += c.bond + pay;
    } else {
      ensureJ(winner).stones += c.bond;
    }
    ensureNovel(winner).fame += 4;
    if (ensureNovel(winner).immortalSect.id) ensureNovel(winner).immortalSect.merit += 15;
    w.chronicle2.unshift(`🌌⚖️ Escrow dispute on sealed lot #${c.lot} ruled for ${winner.name}`);
    return R(`🌌⚖️🏆 *ESCROW RULED — ${winner.name} wins lot #${c.lot}* (heir power ${disputantWins ? dPower : oPower} vs ${disputantWins ? oPower : dPower}). ${disputantWins ? `Bond ${c.bond} returned + ${c.bond} compensation from ${loser.name}` : `Bond ${c.bond} forfeited to ${winner.name}`}, fame +4${ensureNovel(winner).immortalSect.id ? ', native merit +15' : ''}. The gate keeps secrets; heir power keeps escrow honest.`,
      ['.nativewar sealed', '.heirduel']);
  }
  const duels = Object.values(w.heirDuels);
  const cases = Object.values(w.escrowCases);
  return R(`🌌⚔️ *HEIR DUELS / ESCROW DISPUTES* — yours: ${n.immortalSect.id ? `${IMMORTAL_SECTS[n.immortalSect.id].name} · ${IMMORTAL_RANKS[n.immortalSect.rank]} · heir power ${heirDuelPower(ctx.u, n)}` : 'no native sect (.immortalsect)'} · duels ${n.heirDuels} (won ${n.heirDuelWins}) · disputes ${n.escrowDisputes}\n` +
    (duels.length ? duels.map(d => `⚔️ #${d.id} ${d.challengerName} → ${d.targetName}${d.stake ? ` · stake ${d.stake}` : ''}`).join('\n') + '\n' : '') +
    (cases.length ? cases.map(c => `⚖️ Lot #${c.lot}: ${c.disputantName} vs ${c.otherName} · bond ${c.bond} · ${c.answered ? 'answered — rule it' : 'awaiting answer'}`).join('\n') + '\n' : '') +
    `Challenge: .heirduel challenge @user [stake] · accept/decline: .heirduel accept <id>\nDispute a closed sealed sale: .heirduel dispute <lot> (10% bond) · answer: .heirduel answer <lot> · rule: .heirduel rule <lot>`,
    ['.immortalsect', '.nativewar sealed']);
}, ['sectheir', 'escrowdispute']);

// ── Raid hard-mode affixes + role synergies ──────────────────────────────
// The raid leader hardens the drowned general with affixes before the
// first strike: pool and HP grow per affix, each affix bites a role,
// and composed role synergies (.guildraid strike) answer them.
cmd('raidhard', 'Guild-raid hard-mode affixes + role synergies', ctx => {
  const n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const raid = w.guildRaid;
  if (sub === 'set' || sub === 'affix') {
    if (!raid) return R('🏷️ No S-rank raid open. An S-tag leader opens one: .guildraid open — hard mode is set inside it.');
    if (raid.leader !== ctx.from)
      return R(`🏷️ Only the raid leader (${raid.leaderName}) sets hard-mode affixes. Take a role instead: .raidrole`);
    if (raid.hard?.affixes?.length)
      return R(`🏷️ Hard mode already set (${raid.hard.affixes.join(', ')}). Affixes lock once chosen — clear it or fall: .guildraid strike`);
    if ((raid.strikes || 0) > 0)
      return R('🏷️ Affixes are chosen before the first strike. The general does not renegotiate mid-fight.');
    const picked = [...new Set((ctx.args[1] || '').toLowerCase().split(/[,\s]+/)
      .filter(a => RAID_AFFIXES[a]))];
    if (!picked.length)
      return R('Usage: .raidhard set <' + Object.keys(RAID_AFFIXES).join('|') + '>[,more] — each affix: boss HP +10%, pool +25%, hard clear pays extra');
    raid.hard = { affixes: picked, by: ctx.from, at: Date.now() };
    const hpGain = Math.round(raid.maxHp * 0.1 * picked.length);
    raid.hp += hpGain; raid.maxHp += hpGain;
    raid.pool = Math.round(raid.pool * (1 + 0.25 * picked.length));
    w.chronicle2.unshift(`🏷️🔥 Hard-mode raid: ${picked.join(', ')}`);
    return R(`🏷️🔥 *HARD MODE SET — ${picked.map(a => `${RAID_AFFIXES[a][0]} ${RAID_AFFIXES[a][1]}`).join(' · ')}*\nBoss HP ${raid.hp}/${raid.maxHp} (+${hpGain}), pool ${fmt(raid.pool)}. ${picked.map(a => RAID_AFFIXES[a][2]).join('; ')}.\nRoles answer affixes and synergize: .raidrole vanguard|support|tactician — trinity +10%, bulwark shield +25%, spearhead +10%. Hard clear: extra merit/fame/crystals per affix.`,
      ['.raidrole vanguard', '.guildraid strike', '.raidhard']);
  }
  if (!raid)
    return R(`🏷️🔥 *RAID HARD MODE* — no raid open (S-tag leader: .guildraid open). Your hard clears: ${n.raidHardClears}\n` +
      Object.entries(RAID_AFFIXES).map(([id, [icon, label, desc]]) =>
        `${icon} ${id} — ${label}: ${desc}`).join('\n') +
      `\nLeader sets before first strike: .raidhard set armored,thorns (HP +10% and pool +25% per affix) · synergies: trinity (all roles) +10% damage, bulwark (vanguard+support) shield +25%, spearhead (vanguard+tactician) +10%.`,
      ['.guildraid open', '.raidrole']);
  const synergies = raidSynergies(raid.roles);
  return R(`🏷️🔥 *RAID HARD MODE* — boss ${raid.hp}/${raid.maxHp} HP · pool ${fmt(raid.pool)} · ${raid.enraged ? '🔥 ENRAGED' : `enrages at ${raidEnrageThreshold(raid)} HP`}\n` +
    `Affixes: ${raid.hard?.affixes?.length ? raid.hard.affixes.map(a => `${RAID_AFFIXES[a][0]} ${RAID_AFFIXES[a][1]} (${RAID_AFFIXES[a][2]})`).join('\n') : 'none — leader sets: .raidhard set armored,thorns'}\n` +
    `Party: ${Object.entries(raid.party).map(([id]) => `${raid.names[id]} (${raid.roles?.[id] || 'no role'})`).join(' · ')}\n` +
    `Synergies live: ${synergies.length ? synergies.map(([, label]) => label).join(' · ') : 'none yet — compose vanguard+support+tactician (.raidrole)'}\nYour hard clears: ${n.raidHardClears} · strike: .guildraid strike`,
    ['.raidrole vanguard', '.guildraid strike']);
}, ['hardraid', 'affixes']);

// ── Decree treasury + mayor term limits / impeachment trials ─────────────
// Tax decrees feed a per-region treasury (.settlement claim); citizens
// deposit, the mayor spends it on buildings, anyone audits. No third
// consecutive term (.mayor composes), and impeachment is a trial —
// charge, defense, citizen verdict — distinct from recall.
cmd('mayorlaw', 'Decree treasury + mayor term limits and impeachment trials', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region;
  const town = (w.mayors[region] ??= { mayor: null, mayorName: null, termAt: 0, election: null, salaryAt: 0 });
  const treasury = (w.treasuries[region] ??= { balance: 0, ledger: [] });
  const tier = citizenTier(n.citizen.lifetime);
  const ledger = line => { treasury.ledger.unshift(line); treasury.ledger = treasury.ledger.slice(0, 8); };
  if (sub === 'treasury' || sub === 'deposit' || sub === 'spend') {
    const action = sub === 'treasury' ? (ctx.args[1] || '').toLowerCase() : sub;
    const argAt = sub === 'treasury' ? 2 : 1;
    if (action === 'deposit') {
      const amount = parseInt(ctx.args[argAt]) || 0;
      if (amount < 1000) return R('Usage: .mayorlaw treasury deposit <cash≥1000> — citizens fund the town');
      if (ctx.u.wallet < amount) return R(`Deposit is ${fmt(amount)} (wallet ${fmt(ctx.u.wallet)}).`);
      ctx.u.wallet -= amount; treasury.balance += amount;
      ledger(`💰 ${ctx.u.name} deposited ${fmt(amount)}`);
      if (amount >= 50000) n.fame += 2;
      return R(`🏛️💰 Deposited ${fmt(amount)} into the ${REGIONS[region].name} decree treasury (balance ${fmt(treasury.balance)})${amount >= 50000 ? ' · fame +2, the town notices' : ''}. Tax decrees feed it too (.settlement claim). Mayor spends it on buildings: .mayorlaw treasury spend <building>`,
        ['.mayorlaw treasury', '.decree']);
    }
    if (action === 'spend') {
      const id = (ctx.args[argAt] || '').toLowerCase(), b = BUILDINGS[id];
      if (town.mayor !== ctx.from)
        return R(`🏛️ Only the mayor spends the decree treasury${town.mayor ? ` (${town.mayorName})` : ''}. Citizens deposit and audit: .mayorlaw treasury`);
      if (!b) return R('Usage: .mayorlaw treasury spend <' + Object.keys(BUILDINGS).join('|') + '> — treasury pays, citizens keep their points');
      const level = w.buildings[region]?.[id] || 0;
      if (!level) return R(`${b[0]} No ${b[1]} stands in ${REGIONS[region].name}. Build: .settlementbuild build ${id}`);
      const condition = buildingCondition(w, region, id);
      if (condition >= 100) return R(`${b[0]} *${b[1]}* Lv${level} is sound (condition 100) — treasury gold stays banked.`);
      const cost = (100 - condition) * 1000;
      if (treasury.balance < cost)
        return R(`Restoring ${b[1]} (condition ${condition}) costs ${fmt(cost)} from the treasury (balance ${fmt(treasury.balance)}). Tax decree + deposits fill it: .decree issue tax · .mayorlaw treasury deposit <cash>`);
      treasury.balance -= cost;
      (w.buildingHealth[region] ??= {})[id] = 100;
      ledger(`🔧 Mayor ${ctx.u.name} restored ${b[1]} for ${fmt(cost)}`);
      n.fame += 2;
      return R(`🏛️🔧 *${b[0]} ${b[1]} Lv${level} restored from the decree treasury* — condition ${condition} → 100, spent ${fmt(cost)} (balance ${fmt(treasury.balance)}), fame +2. Citizens kept their points; the tax decree paid.`,
        ['.mayorlaw treasury', '.settlementbuild']);
    }
    return R(`🏛️💰 *DECREE TREASURY — ${REGIONS[region].name}* · balance *${fmt(treasury.balance)}* · mayor ${town.mayor ? `*${town.mayorName}* (term ${town.consecutive || 1}/${MAYOR_TERM_LIMIT} consecutive, ends ${new Date(town.termAt + 7 * DAY).toDateString()})` : 'none'}\n` +
      (treasury.ledger.length ? treasury.ledger.join('\n') + '\n' : 'No ledger yet. A tax decree feeds it 5% of every stipend claim.\n') +
      `Deposit: .mayorlaw treasury deposit <cash> · mayor spends on repairs: .mayorlaw treasury spend <building> · audit is this page, always public.`,
      ['.mayorlaw treasury deposit 50000', '.decree', '.mayor']);
  }
  if (sub === 'impeach' || sub === 'charge') {
    if (!town.mayor) return R(`🏛️ No mayor governs ${REGIONS[region].name} — nobody to impeach. Stand: .mayor run`);
    if (town.mayor === ctx.from) return R('🏛️ Mayors do not impeach themselves. Govern, or face recall: .decree recall');
    if (tier < 1) return R('Visitors do not bring charges. Become a Resident first: .settlement serve');
    if (w.impeachments[region])
      return R(`🏛️⚖️ A trial already stands against Mayor ${town.mayorName}. Vote: .mayorlaw vote guilty|innocent`);
    if (n.citizen.pts < 20)
      return R(`Bringing charges bonds 20 citizen points (spendable ${n.citizen.pts}) — acquittal forfeits them to the treasury. Serve: .settlement serve`);
    n.citizen.pts -= 20;
    w.impeachments[region] = { against: town.mayor, againstName: town.mayorName,
      charger: ctx.from, chargerName: ctx.u.name, bond: 20,
      defense: null, votes: {}, at: Date.now() };
    w.chronicle2.unshift(`🏛️⚖️ ${ctx.u.name} impeached Mayor ${town.mayorName} of ${REGIONS[region].name}`);
    return R(`🏛️⚖️ *IMPEACHMENT CHARGES — Mayor ${town.mayorName} of ${REGIONS[region].name} stands trial* (brought by ${ctx.u.name}, 20 citizen pts bonded).\nMayor defends: .mayorlaw defend · residents verdict: .mayorlaw vote guilty|innocent (${IMPEACH_THRESHOLD} guilty removes + fines; ${IMPEACH_THRESHOLD} innocent acquits and the bond feeds the treasury). Recall is the shortcut; this is the trial.`,
      ['.mayorlaw defend', '.mayorlaw vote guilty']);
  }
  if (sub === 'defend') {
    const trial = w.impeachments[region];
    if (!trial) return R(`🏛️ No impeachment trial stands in ${REGIONS[region].name}.`);
    if (town.mayor !== ctx.from) return R(`🏛️ Only Mayor ${trial.againstName} defends at this trial. Residents vote: .mayorlaw vote guilty|innocent`);
    if (trial.defense !== null) return R('🏛️⚖️ Your defense already stands before the town. Let them vote: .mayorlaw vote guilty|innocent');
    // Defense weight: fame + lifetime citizenship the mayor banked.
    trial.defense = Math.floor(n.fame / 5) + Math.floor(n.citizen.lifetime / 50);
    return R(`🏛️⚖️ Mayor ${ctx.u.name} defends before ${REGIONS[region].name}: defense weight ${trial.defense} (fame + lifetime citizenship) — it cancels that many guilty votes. Residents verdict: .mayorlaw vote guilty|innocent`,
      ['.mayorlaw vote guilty', '.mayorlaw']);
  }
  if (sub === 'vote') {
    const trial = w.impeachments[region];
    if (!trial) return R(`🏛️ No impeachment trial stands in ${REGIONS[region].name}. Bring charges: .mayorlaw impeach`);
    if (town.mayor === ctx.from) return R('🏛️ The accused does not vote at their own trial. Defend: .mayorlaw defend');
    if (tier < 1) return R('Visitors do not sit on juries. Become a Resident first: .settlement serve');
    const verdict = (ctx.args[1] || '').toLowerCase();
    if (!['guilty', 'innocent'].includes(verdict))
      return R('Usage: .mayorlaw vote guilty|innocent');
    trial.votes[ctx.from] = verdict;
    const guilty = Object.values(trial.votes).filter(v => v === 'guilty').length;
    const innocent = Object.values(trial.votes).filter(v => v === 'innocent').length;
    const effective = guilty - (trial.defense || 0);
    if (effective >= IMPEACH_THRESHOLD) {
      const fallen = town.mayorName, fallenId = town.mayor;
      town.mayor = null; town.mayorName = null; town.termAt = 0; town.salaryAt = 0;
      town.consecutive = 0; town.lastMayor = null;
      delete w.decrees[region]; delete w.impeachments[region]; delete w.recalls[region];
      const fu = ctx.peace.db.users[fallenId];
      let fine = 0;
      if (fu) {
        fine = Math.min(fu.wallet, 50000);
        fu.wallet -= fine; treasury.balance += fine;
        ledger(`⚖️ Impeachment fine ${fmt(fine)} from ${fallen}`);
        const fn = ensureNovel(fu);
        fn.fame = Math.max(0, fn.fame - 10);
      }
      const charger = ctx.peace.db.users[trial.charger];
      if (charger) ensureNovel(charger).citizen.pts += trial.bond; // bond returned on conviction
      w.chronicle2.unshift(`🏛️⚖️ Mayor ${fallen} impeached and removed in ${REGIONS[region].name}`);
      return R(`🏛️⚖️🏆 *MAYOR IMPEACHED — ${fallen} is removed from ${REGIONS[region].name}* (${guilty} guilty vs ${innocent} innocent${trial.defense ? `, defense ${trial.defense} overcome` : ''}). Fine ${fmt(fine)} to the decree treasury, fame -10, decree cleared, charger bond returned. The settlement chooses again: .mayor run`,
        ['.mayor run', '.mayorlaw treasury']);
    }
    if (innocent >= IMPEACH_THRESHOLD) {
      delete w.impeachments[region];
      treasury.balance += trial.bond * 1000;
      ledger(`⚖️ Acquittal bond from ${trial.chargerName} (${fmt(trial.bond * 1000)})`);
      return R(`🏛️⚖️ *MAYOR ACQUITTED — ${trial.againstName} keeps ${REGIONS[region].name}* (${innocent} innocent vs ${guilty} guilty). The charger's bond feeds the treasury (${fmt(trial.bond * 1000)}). Govern on, mayor — the town is watching: .decree`,
        ['.mayor', '.mayorlaw treasury']);
    }
    return R(`🗳️⚖️ Verdict recorded (${verdict}) at the trial of Mayor ${trial.againstName}: ${guilty} guilty${trial.defense ? ` (defense ${trial.defense} cancels)` : ''} · ${innocent} innocent — ${IMPEACH_THRESHOLD} either way decides. Residents: .mayorlaw vote guilty|innocent`,
      ['.mayorlaw vote guilty', '.mayorlaw vote innocent']);
  }
  const trial = w.impeachments[region];
  return R(`🏛️⚖️ *MAYOR LAW — ${REGIONS[region].name}* · mayor ${town.mayor ? `*${town.mayorName}* · consecutive term ${town.consecutive || 1}/${MAYOR_TERM_LIMIT} (no third term) · total terms ${town.terms?.[town.mayor] || 1}` : 'none (.mayor run)'} · decree treasury ${fmt(treasury.balance)}\n` +
    (trial ? `⚖️ Trial standing: ${trial.chargerName} charged Mayor ${trial.againstName} · defense ${trial.defense === null ? 'not yet heard (.mayorlaw defend)' : trial.defense} · votes ${Object.values(trial.votes).filter(v => v === 'guilty').length} guilty / ${Object.values(trial.votes).filter(v => v === 'innocent').length} innocent\n` : '') +
    `Treasury: .mayorlaw treasury (deposit/spend/audit; tax decrees feed it) · impeach: .mayorlaw impeach (20 citizen pts bond) · defend: .mayorlaw defend · verdict: .mayorlaw vote guilty|innocent\nRecall is signatures (.decree recall); impeachment is a trial with a fine.`,
    ['.mayorlaw treasury', '.mayorlaw impeach', '.mayor']);
}, ['treasury', 'impeachment']);

// ── Mutation breeding into pets ──────────────────────────────────────────
// A scar mutation in your blood (.scarmutation) can be bred into an
// offspring — power and pedigree rise — and two mutated offspring
// breed a child that inherits the mutation deeper.
cmd('mutbreed', 'Mutation breeding into pets: imbue offspring, breed mutated lines', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  const myLevel = Math.max(0, ...Object.values(n.scarMutations || {}));
  const myRegion = Object.entries(n.scarMutations || {})
    .find(([, lv]) => lv === myLevel)?.[0];
  if (sub === 'imbue' || sub === 'infuse') {
    if (!myLevel)
      return R('🌊🧬 No scar mutation in your blood to breed into a pet. Hunt mutated beasts on scarred land first: .scarmutation hunt');
    const o = n.offspring[parseInt(ctx.args[1]) - 1] || n.offspring.at(-1);
    if (!o) return R('🐾 No offspring to imbue. Breed: .petbreed breed <name>');
    if ((o.mutation?.level || 0) >= myLevel)
      return R(`🧬 ${o.name} already carries a Lv${o.mutation.level} mutation — your Lv${myLevel} blood teaches it nothing deeper. Deepen yours: .scarmutation hunt`);
    if (n.beastCrystals < 3)
      return R(`Imbuing a mutation burns 3 beast crystals (have ${n.beastCrystals}). Hunt: .beastcrystal hunt`);
    n.beastCrystals -= 3;
    const gain = mutationPetPower(myLevel) - mutationPetPower(o.mutation?.level || 0);
    o.mutation = { level: myLevel, trait: scarMutationFor(myLevel)[1], region: myRegion, depth: 1 };
    o.power += gain;
    syncOffspring(j, n);
    n.mutatedPets++; n.fame += 3;
    return R(`🌊🧬🐾 *MUTATION BRED INTO ${o.name}* — ${o.mutation.trait} (Lv${myLevel}, from ${REGIONS[myRegion].name} scar blood) rewrites the ${o.form}: power +${gain} → ${o.power}, pedigree value ${pedigreeValue(o)}, fame +3.\nIt fights mutated beside you (tide damage composes). Breed two mutated offspring: .mutbreed breed <name> · purge yours: .scarmutation purge (the pet keeps its own)`,
      ['.mutbreed breed Scarling', '.petbreed', '.scarmutation']);
  }
  if (sub === 'breed') {
    const mutated = n.offspring.filter(o => (o.mutation?.level || 0) > 0 && o.gen <= 3);
    if (mutated.length < 2)
      return R(`🧬🐾 Mutation breeding needs TWO mutated offspring (gen ≤3) — you have ${mutated.length}. Imbue more: .mutbreed imbue [offspring#] (your mutation Lv${myLevel})`);
    if (Date.now() - n.mutBreedAt < 6 * 3600e3 && n.mutBreedAt)
      return R('🧬 The mutated line needs rest after the last breeding. Six hours, breeder.');
    if (n.beastCrystals < 5)
      return R(`Mutation breeding burns 5 beast crystals (have ${n.beastCrystals}).`);
    const [a, b] = mutated.slice(-2);
    const name = ctx.args.slice(1).join(' ') || 'Scarling';
    n.beastCrystals -= 5; n.mutBreedAt = Date.now();
    const level = Math.min(5, Math.min(a.mutation.level, b.mutation.level) + 1);
    const child = { name, form: `${scarMutationFor(level)[1].replace(' Physique', '')} ${gen2Form('swift', 'arcane')}`,
      gen: Math.max(a.gen, b.gen) + 1, lineage: `${a.lineage}+${b.lineage}`,
      parents: [a.name, b.name],
      power: Math.round((a.power + b.power) / 2 * 0.7) + 60 + mutationPetPower(level),
      xp: 0, evolutions: 0, branch2: null,
      mutation: { level, trait: scarMutationFor(level)[1], region: a.mutation.region,
        depth: Math.max(a.mutation.depth || 1, b.mutation.depth || 1) + 1 } };
    n.offspring.push(child); syncOffspring(j, n);
    n.mutatedPets++; n.fame += 5;
    return R(`🌊🧬🥚 *MUTATED LINE BORN — ${name}, a ${child.form}!* Gen ${child.gen}, mutation Lv${level} ${child.mutation.trait} inherited deeper than either parent (${a.name} Lv${a.mutation.level} × ${b.name} Lv${b.mutation.level}), power ${child.power}, pedigree ${pedigreeValue(child)}, fame +5.\nBoth parents survive and fight on. The scar is a bloodline now.`,
      ['.petbreed', '.mutbreed']);
  }
  if (sub === 'purge') {
    const o = n.offspring[parseInt(ctx.args[1]) - 1]
      || n.offspring.filter(x => x.mutation).at(-1);
    if (!o?.mutation) return R('🧬 No mutated offspring to purge. Imbue: .mutbreed imbue');
    if (j.mats.herbs < 10) return R(`Purging ${o.name}'s mutation needs 10 herbs (have ${j.mats.herbs}).`);
    j.mats.herbs -= 10;
    o.power -= mutationPetPower(o.mutation.level);
    const trait = o.mutation.trait;
    delete o.mutation;
    syncOffspring(j, n);
    return R(`🪷🧬 ${o.name}'s ${trait} purged — power ${o.power}. The beast is ordinary again; the scar land is not: .scarmutation hunt`);
  }
  return R(`🌊🧬🐾 *MUTATION BREEDING* — your mutation ${myLevel ? `Lv${myLevel} ${scarMutationFor(myLevel)[1]} (${REGIONS[myRegion].name})` : 'none (.scarmutation hunt)'} · mutated pets bred ${n.mutatedPets} · beast crystals ${n.beastCrystals}\n` +
    (n.offspring.length
      ? n.offspring.map((o, i) => `${i + 1}. ${o.name} — ${o.form} · gen ${o.gen} · power ${o.power}${o.mutation ? ` · 🧬 Lv${o.mutation.level} ${o.mutation.trait}` : ''} · pedigree ${pedigreeValue(o)}`).join('\n')
      : 'No offspring. The line starts at .petbreed breed <name>.') +
    `\nImbue your mutation into an offspring (3 crystals): .mutbreed imbue [offspring#] · breed two mutated (5 crystals, child inherits deeper): .mutbreed breed <name> · purge a pet: .mutbreed purge`,
    ['.mutbreed imbue', '.scarmutation', '.petbreed']);
}, ['mutatedpets', 'scarbreed']);

// ── Poison antidote-crafting duels + immunity quests ─────────────────────
// Alchemists duel at the furnace: both brew, quality (mind, never gear)
// decides, winner carries the dose and cleanses. Immunity quests turn
// poison experience into standing resistance (.poisoncraft composes).
cmd('antiduel', 'Antidote-crafting duels + poison immunity quests', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const duelScore = (u, nn, recipe) => {
    const a = attributes(u);
    return Math.round(40 + a.int * 0.8 + a.wil * 0.5
      + nn.cleansing.uses * 2 + (nn.immunity?.level || 0) * 5
      + recipe.cleanse / 10 + (ctx.peace.rng() - 0.5) * 20);
  };
  if (sub === 'challenge') {
    const target = ctx.mentions[0] ? ctx.peace.db.users[ctx.mentions[0]] : null;
    if (!target) return R('Usage: .antiduel challenge @user [cleardew|meridian|saint] — furnace vs furnace');
    if (ctx.mentions[0] === ctx.from) return R('🧪 Dueling your own furnace proves nothing. Challenge an alchemist.');
    const recipeId = (ctx.args.find(a => ANTIDOTE_RECIPES[a.toLowerCase()]) || 'cleardew').toLowerCase();
    const r = ANTIDOTE_RECIPES[recipeId];
    if (j.mats.herbs < r.herbs)
      return R(`*${r.name}* duel needs ${r.herbs} herbs from each brewer (you hold ${j.mats.herbs}).`);
    w.antidoteDuels ??= {};
    if (Object.values(w.antidoteDuels).some(d => d.challenger === ctx.from || d.target === ctx.from))
      return R('🧪 An antidote duel already waits on you. Accept/decline: .antiduel');
    const id = w.seq++;
    w.antidoteDuels[id] = { id, challenger: ctx.from, challengerName: ctx.u.name,
      target: ctx.mentions[0], targetName: target.name, recipe: recipeId, at: Date.now() };
    return R(`🧪⚔️ *ANTIDOTE DUEL CHALLENGED — ${ctx.u.name}* calls *${target.name}* to the furnace over *${r.name}* (${r.herbs} herbs each, quality is mind — INT/WIL/cleansings/immunity, never gear).\n${target.name} answers: .antiduel accept ${id} or .antiduel decline ${id}. Winner carries the dose, cleanses impurity, takes the fame.`,
      ['.antiduel accept ' + id, '.antiduel decline ' + id]);
  }
  if (sub === 'accept' || sub === 'decline') {
    w.antidoteDuels ??= {};
    const duel = w.antidoteDuels[parseInt(ctx.args[1])]
      || Object.values(w.antidoteDuels).find(d => d.target === ctx.from);
    if (!duel || duel.target !== ctx.from)
      return R('🧪 No antidote duel waits on you. Challenge one: .antiduel challenge @user');
    delete w.antidoteDuels[duel.id];
    if (sub === 'decline')
      return R(`🧪 ${ctx.u.name} declines the furnace duel with ${duel.challengerName}. The herbs stay unburned; the reputation simmers.`);
    const r = ANTIDOTE_RECIPES[duel.recipe];
    const challenger = ctx.peace.db.users[duel.challenger];
    if (!challenger) return R('🧪 The challenger has vanished from the world. Duel void.');
    const cj = ensureJ(challenger), cn = ensureNovel(challenger);
    if (j.mats.herbs < r.herbs || cj.mats.herbs < r.herbs)
      return R(`Both brewers need ${r.herbs} herbs for *${r.name}* (you ${j.mats.herbs}, ${duel.challengerName} ${cj.mats.herbs}).`);
    if (!spendEnergy(j, 12)) return R(`⚡ Need 12 energy at the furnace (have ${j.energy}).`);
    j.mats.herbs -= r.herbs; cj.mats.herbs -= r.herbs;
    const mine = duelScore(ctx.u, n, r), theirs = duelScore(challenger, cn, r);
    const iWin = mine > theirs;
    const winner = iWin ? ctx.u : challenger, loser = iWin ? challenger : ctx.u;
    const wn = ensureNovel(winner), ln = ensureNovel(loser);
    wn.antidoteDuels++; ln.antidoteDuels++; wn.antidoteDuelWins++;
    wn.fame += 5;
    const quality = Math.max(30, Math.min(100, iWin ? mine : theirs));
    wn.antidotes.push({ id: duel.recipe, quality });
    const cleansed = Math.min(wn.impurity, Math.round(antidotePotency(r, quality) / 2));
    wn.impurity -= cleansed;
    ln.impurity = Math.max(0, ln.impurity - 5);
    const cleansingNote = noteCleansing(wn);
    return R(`🧪🏆 *ANTIDOTE DUEL ${iWin ? 'WON' : 'LOST'} — ${winner.name}'s ${r.name} outbrews ${loser.name}'s* (quality score ${iWin ? mine : theirs} vs ${iWin ? theirs : mine}). Winner carries the dose (${quality}% quality), impurity -${cleansed} → ${wn.impurity}, fame +5. Loser cleanses 5 from the fumes.${cleansingNote}\nUse it: .antidote use · immunity quest: .antiduel immunity`,
      ['.antidote use', '.antiduel immunity']);
  }
  if (sub === 'immunity' || sub === 'quest') {
    const action = (ctx.args[1] || '').toLowerCase();
    const imm = n.immunity;
    if (action === 'advance' || action === 'attempt') {
      if (imm.level >= 3)
        return R(`🛡️🧪 Poison immunity complete (Lv3, -${Math.round(immunityBonus(n) * 100)}% poison on you). The body refuses what once ruled it.`);
      const stage = imm.stage;
      const checks = [
        n.impurity >= 20 || n.poisonVials >= 1,
        n.cleansing.uses >= 1 || Object.values(n.antidoteResistance).some(v => v > 0),
        n.impurity <= 10,
      ];
      if (!checks[stage])
        return R(`🛡️🧪 Immunity quest Lv${imm.level + 1}, stage ${stage + 1}/3 — *${IMMUNITY_QUESTS[stage][0]}*: ${IMMUNITY_QUESTS[stage][1]}. (impurity ${n.impurity}, vials ${n.poisonVials}, cleansings ${n.cleansing.uses}) Advance when true: .antiduel immunity advance`);
      imm.stage++;
      if (imm.stage < 3)
        return R(`🛡️🧪 *${IMMUNITY_QUESTS[stage][0]}* complete. Next: *${IMMUNITY_QUESTS[imm.stage][0]}* — ${IMMUNITY_QUESTS[imm.stage][1]}. Advance: .antiduel immunity advance`,
          ['.antiduel immunity advance', '.antidote']);
      imm.level++; imm.stage = 0;
      const trait = `Poison-Immune Physique Lv${imm.level}`;
      n.traits = n.traits.filter(t => !t.startsWith('Poison-Immune Physique'));
      n.traits.push(trait);
      n.fame += 5;
      return R(`🛡️🧪🏆 *IMMUNITY EARNED — ${trait}!* Poison weapons on you now blunted ${Math.round(poisonResistanceFor(n) * 100)}% total (immunity -${Math.round(immunityBonus(n) * 100)}%), fame +5.${imm.level < 3 ? ' The quest deepens: .antiduel immunity advance' : ' Immunity complete.'}`,
        ['.poisoncraft', '.antiduel']);
    }
    return R(`🛡️🧪 *POISON IMMUNITY* — level ${imm.level}/3 (poison on you -${Math.round(immunityBonus(n) * 100)}% from immunity, ${Math.round(poisonResistanceFor(n) * 100)}% total) · impurity ${n.impurity} · vials ${n.poisonVials} · cleansings ${n.cleansing.uses}\n` +
      IMMUNITY_QUESTS.map(([label, desc], i) =>
        `${i < imm.stage ? '✅' : i === imm.stage ? '▶️' : '▫️'} ${label} — ${desc}`).join('\n') +
      `\nAdvance when the stage is true: .antiduel immunity advance · duel at the furnace: .antiduel challenge @user`,
      ['.antiduel immunity advance', '.poisoncraft']);
  }
  w.antidoteDuels ??= {};
  const duels = Object.values(w.antidoteDuels);
  return R(`🧪⚔️ *ANTIDOTE DUELS / IMMUNITY* — duels ${n.antidoteDuels} (won ${n.antidoteDuelWins}) · immunity Lv${n.immunity.level}/3 · impurity ${n.impurity} (${impurityBand(n.impurity)}) · carried antidotes ${n.antidotes.length}\n` +
    (duels.length ? duels.map(d => `🧪 #${d.id} ${d.challengerName} → ${d.targetName} (${ANTIDOTE_RECIPES[d.recipe].name})`).join('\n') + '\n' : '') +
    `Challenge: .antiduel challenge @user [recipe] (herbs each, mind decides) · accept: .antiduel accept <id>\nImmunity quest: .antiduel immunity (taste → answer → empty; resistance composes into .poisoncraft)`,
    ['.antiduel immunity', '.antidote', '.poisoncraft']);
}, ['furnaceduel', 'immunityquest']);

// ── Pet gen5 primordial + stud pedigree value ────────────────────────────
// Two gen4 mythics fuse into a gen5 primordial (both consumed); gen4/5
// blood stands at stud priced by pedigree value — generation, power,
// distinct parents, lineage breadth, mutation — never below the floor.
cmd('petprimordial', 'Pet fifth-generation primordial fusion + pedigree-priced studs', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'fuse') {
    const ready = n.offspring.filter(o => o.gen === 4);
    if (ready.length < 2)
      return R(`🐾🌌 Primordial fusion needs TWO fourth-generation mythic offspring — you have ${ready.length}. Fuse gen3 apexes first: .petmythic fuse <name> · or hire a primordial stud: .petprimordial stud`);
    if (n.beastCrystals < 25)
      return R(`Primordial fusion burns 25 beast crystals (have ${n.beastCrystals}). Higher world: .higherworld explore`);
    const [a, b] = ready.slice(-2);
    const name = ctx.args.slice(1).join(' ') || 'Primordial';
    n.beastCrystals -= 25;
    n.offspring = n.offspring.filter(o => o !== a && o !== b);
    const form = gen5Form(a.lineage, b.lineage);
    const primordial = { name, form, gen: 5, lineage: `${a.lineage}+${b.lineage}`,
      parents: [a.name, b.name], power: primordialFusionPower(a.power, b.power),
      xp: 0, evolutions: 1, branch2: 'primordial',
      ...(a.mutation || b.mutation
        ? { mutation: (a.mutation?.level || 0) >= (b.mutation?.level || 0) ? a.mutation : b.mutation }
        : {}) };
    n.offspring.push(primordial); syncOffspring(j, n);
    n.primordials++;
    const got = capStat(j, 'wil', 3);
    n.fame += 15;
    return R(`🐾🌌👑 *FIFTH-GENERATION PRIMORDIAL FUSION — ${name}, the ${form}!* ${a.name} and ${b.name} return to the origin: power ${primordial.power}, pedigree value ${pedigreeValue(primordial)}, fighting beside you. Your WIL +${got} (bond, capped), fame +15.\nStand it at stud by pedigree: .petprimordial stud list <stones> (floor ${pedigreeStudFloor(primordial)}) · appraise: .petprimordial pedigree`,
      ['.petprimordial pedigree', '.petprimordial stud']);
  }
  if (sub === 'pedigree' || sub === 'appraise') {
    const o = n.offspring[parseInt(ctx.args[1]) - 1] || n.offspring.at(-1);
    if (!o) return R('🐾 No offspring to appraise. The line starts at .petbreed breed <name>.');
    return R(`🐾📜 *PEDIGREE — ${o.name}, the ${o.form}* · gen ${o.gen} · power ${o.power}\nParents: ${(o.parents || []).join(' × ') || 'unknown'} · lineage ${o.lineage}${o.mutation ? ` · 🧬 Lv${o.mutation.level} ${o.mutation.trait}` : ''}\nPedigree value *${pedigreeValue(o)}* (power × generation, distinct parents, lineage breadth${o.mutation ? ', mutation' : ''}) · stud floor ${pedigreeStudFloor(o)} stones.\nList at stud: ${o.gen >= 4 ? '.petprimordial stud list <stones>' : o.gen === 3 ? '.petmythic stud list <stones>' : 'gen3+ stands at stud (.petfusion fuse)'} · sell outright: .petfusion market`,
      ['.petprimordial stud', '.petbreed']);
  }
  if (sub === 'stud' || sub === 'list' || sub === 'hire') {
    const action = sub === 'stud' ? (ctx.args[1] || '').toLowerCase() : sub;
    const argAt = sub === 'stud' ? 2 : 1;
    if (action === 'list') {
      const price = parseInt(ctx.args[argAt]) || 0;
      const idx = parseInt(ctx.args[argAt + 1]);
      const o = Number.isInteger(idx) && n.offspring[idx - 1] ? n.offspring[idx - 1]
        : n.offspring.filter(x => x.gen >= 4).at(-1);
      if (!o || o.gen < 4)
        return R('🐾 Only gen4 mythic / gen5 primordial blood stands at primordial stud. Fuse: .petmythic fuse <name>');
      const floor = pedigreeStudFloor(o);
      if (price < floor)
        return R(`🐾 Pedigree prices this blood: ${o.name} is worth ${pedigreeValue(o)}, stud floor ${floor} stones (you asked ${price}). Origin blood does not rent under its pedigree.`);
      if (w.primordialStuds.some(l => l.seller === ctx.from && l.stud.name === o.name))
        return R(`🐾 ${o.name} already stands at primordial stud. Close: .petprimordial stud close <lot>`);
      const lot = { id: w.seq++, seller: ctx.from, sellerName: ctx.u.name, price,
        stud: { name: o.name, form: o.form, gen: o.gen, lineage: o.lineage,
          power: o.power, parents: o.parents, mutation: o.mutation || null,
          pedigree: pedigreeValue(o) },
        at: Date.now() };
      w.primordialStuds.push(lot);
      return R(`🐾🌌 Primordial stud lot #${lot.id}: *${o.name}* (${o.form}, gen ${o.gen}, power ${o.power}, pedigree ${lot.stud.pedigree}) stands at stud for ${price} stones — it stays at your side; buyers mate their gen4 with it. Hire: .petprimordial stud hire ${lot.id}`,
        ['.petprimordial stud']);
    }
    if (action === 'hire') {
      const lot = w.primordialStuds.find(x => x.id === parseInt(ctx.args[argAt]));
      if (!lot) return R('Usage: .petprimordial stud hire <lot> — see studs: .petprimordial stud');
      if (lot.seller === ctx.from)
        return R('🐾 Your own primordial needs no hiring — fuse your mythics: .petprimordial fuse <name>, or close: .petprimordial stud close ' + lot.id);
      const mate = n.offspring.filter(o => o.gen === 4).at(-1);
      if (!mate)
        return R('🐾 Primordial stud breeding needs your own gen4 mythic to mate. Fuse gen3 apexes: .petmythic fuse <name>');
      if (j.stones < lot.price)
        return R(`Primordial stud #${lot.id} costs ${lot.price} stones (pedigree ${lot.stud.pedigree}; you hold ${j.stones}).`);
      j.stones -= lot.price;
      const seller = ctx.peace.db.users[lot.seller];
      if (seller) {
        ensureJ(seller).stones += Math.round(lot.price * 0.9);
        ensureNovel(seller).studAt = Date.now();
      }
      w.primordialStuds = w.primordialStuds.filter(x => x !== lot);
      const child = { name: `${mate.name}×${lot.stud.name}`,
        form: gen5Form(mate.lineage, lot.stud.lineage), gen: 5,
        lineage: `${mate.lineage}+${lot.stud.lineage}`,
        parents: [mate.name, lot.stud.name],
        power: primordialStudPower(mate.power, lot.stud.power),
        xp: 0, evolutions: 0, branch2: 'primordial',
        ...(mate.mutation || lot.stud.mutation
          ? { mutation: mate.mutation || lot.stud.mutation } : {}) };
      n.offspring.push(child); syncOffspring(j, n);
      n.primordials++; n.fame += 8;
      return R(`🐾🌌👑 *PRIMORDIAL STUD BREEDING — a fifth-generation primordial is born: ${child.name}, the ${child.form}!* Power ${child.power} (stud-bred: parents survive, weaker than fusion's ${primordialFusionPower(mate.power, lot.stud.power)}), pedigree ${pedigreeValue(child)}. Paid ${lot.price} stones (seller nets ${Math.round(lot.price * 0.9)}), fame +8.`,
        ['.petprimordial pedigree', '.petbreed']);
    }
    if (action === 'close') {
      const lot = w.primordialStuds.find(x => x.id === parseInt(ctx.args[argAt]));
      if (!lot || lot.seller !== ctx.from) return R('Only the owner closes a primordial stud lot.');
      w.primordialStuds = w.primordialStuds.filter(x => x !== lot);
      return R(`🐾 Primordial stud lot #${lot.id} closed — ${lot.stud.name} rests at the origin.`);
    }
    return R(`🐾🌌 *PRIMORDIAL STUD MARKET* — gen4/5 blood, pedigree-priced, child gen5, 10% fee · you hold ${j.stones} stones\n` +
      (w.primordialStuds.length
        ? w.primordialStuds.map(l => `#${l.id} ${l.stud.name} — ${l.stud.form} · gen ${l.stud.gen} · power ${l.stud.power} · pedigree ${l.stud.pedigree} · ${l.price} stones · owner ${l.sellerName}`).join('\n')
        : 'No primordial studs standing. Origin blood lists first and rents the dawn.') +
      `\nList yours (floor = pedigree/5): .petprimordial stud list <stones> · hire (your gen4 mates): .petprimordial stud hire <lot> · appraise: .petprimordial pedigree`,
      ['.petprimordial pedigree', '.petmythic stud']);
  }
  const gen4 = n.offspring.filter(o => o.gen === 4).length;
  return R(`🐾🌌👑 *PRIMORDIAL FUSION / PEDIGREE STUDS* — beast crystals ${n.beastCrystals} · gen4 mythic ${gen4} (fusion needs 2 + 25 crystals) · primordials bred ${n.primordials}\n` +
    (n.offspring.length
      ? n.offspring.map((o, i) => `${i + 1}. ${o.name} — ${o.form} · gen ${o.gen} · power ${o.power} · pedigree ${pedigreeValue(o)}`).join('\n')
      : 'No offspring. The line starts at .petbreed breed <name>.') +
    `\nFuse primordial: .petprimordial fuse <name> · pedigree: .petprimordial pedigree [offspring#] · studs: .petprimordial stud`,
    ['.petprimordial fuse Origin', '.petprimordial stud', '.petmythic']);
}, ['primordialfusion', 'pedigree']);

// ── Vendetta bounty boards + heart insurance ─────────────────────────────
// Vendettas (.betrayal) get a price: post escrowed stones on a head,
// hunters claim by body duel. Planters insure the tree-heart — theft
// pays out, ransom is covered (.factionpact steal / .betrayal ransom).
cmd('vendettaboard', 'Vendetta bounty boards + tree-heart insurance', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'post') {
    const target = ctx.mentions[0] ? ctx.peace.db.users[ctx.mentions[0]] : null;
    if (!target) return R('Usage: .vendettaboard post @user <stones≥100> — escrow a bounty on their head');
    if (ctx.mentions[0] === ctx.from) return R('🌑 Bounties on your own head are just savings with drama. Name a rival.');
    const stones = parseInt(ctx.args.find(a => /^\d+$/.test(a))) || 0;
    if (stones < 100) return R('Usage: .vendettaboard post @user <stones≥100>');
    if (j.stones < stones) return R(`Bounty escrows ${stones} stones (you hold ${j.stones}).`);
    const tn = ensureNovel(target);
    const vendetta = n.higher.faction && tn.higher.faction
      && vendettaActive(w, n.higher.faction, tn.higher.faction);
    j.stones -= stones; n.bountiesPosted++;
    const bounty = { id: w.seq++, poster: ctx.from, posterName: ctx.u.name,
      target: ctx.mentions[0], targetName: target.name, stones,
      vendetta: !!vendetta, at: Date.now() };
    w.bounties.push(bounty);
    return R(`🌑🎯 *BOUNTY POSTED #${bounty.id} — ${stones} stones on ${target.name}'s head* (escrowed by ${ctx.u.name}${vendetta ? ', vendetta-backed: your faction already wars theirs' : ''}).\nHunters claim by body duel: .vendettaboard claim ${bounty.id} (elder law holds, gear stays home, 10% board fee). Poster cancels: .vendettaboard cancel ${bounty.id}`,
      ['.vendettaboard claim ' + bounty.id, '.vendettaboard']);
  }
  if (sub === 'claim') {
    const bounty = w.bounties.find(x => x.id === parseInt(ctx.args[1]));
    if (!bounty) return R('Usage: .vendettaboard claim <bounty#> — board: .vendettaboard');
    if (bounty.poster === ctx.from) return R('🌑 You posted this bounty. Cancel it or let a hunter earn it: .vendettaboard cancel ' + bounty.id);
    if (bounty.target === ctx.from) return R('🌑 Claiming your own bounty is fraud the board can smell. Outlive it instead.');
    const target = ctx.peace.db.users[bounty.target];
    if (!target) return R('🌑 The marked head has left the world. Bounty void — poster reclaims: .vendettaboard cancel ' + bounty.id);
    const tj = ensureJ(target);
    if (j.realm - tj.realm >= 2)
      return R(`⚖️ Elder law: a ${REALMS[j.realm]} does not hunt a ${REALMS[tj.realm]} junior for bounty. Pick a peer's head.`);
    if (!spendEnergy(j, 25)) return R(`⚡ Need 25 energy (have ${j.energy}).`);
    const mine = Math.round((bodyPower(ctx.u) + petServantPower(j)) * (0.9 + ctx.peace.rng() * 0.2));
    const theirs = Math.round((bodyPower(target) + petServantPower(tj)) * (0.9 + ctx.peace.rng() * 0.2));
    if (mine <= theirs) {
      j.injury = (j.injury || 0) + 1;
      // Wave 8 bounty insurance bond (.hunterrank bond): a failed hunt
      // forfeits half the bond to the marked head.
      let bondNote = '';
      if (bounty.bondHunter === ctx.from && bounty.bond) {
        const forfeit = Math.ceil(bounty.bond / 2);
        tj.stones += forfeit;
        // Wave 9 bond underwriting (.hunterhall underwrite): the
        // underwriter's cover pays the forfeit; the hunter's bond
        // returns whole.
        if (bounty.underwriter || bounty.poolUnderwriter) {
          // Wave 10 underwriting pools (.hallpool): pool cover pays the
          // forfeit exactly like a named underwriter's escrow.
          // Wave 11 pool reinsurance (.halltier): the reinsured slice
          // of the cover is the reinsurer's loss, already escrowed.
          if (bounty.poolReinsured) {
            bondNote += ` Reinsurance absorbs ${bounty.poolReinsured} of the cover (.halltier).`;
            const pool = w.underwritingPool;
            if (pool?.reinsurance) {
              const reinsurer = ctx.peace.db.users[pool.reinsurance.by];
              const unused = Math.max(0,
                pool.reinsurance.cover - bounty.poolReinsured);
              if (reinsurer && unused) ensureJ(reinsurer).stones += unused;
              pool.reinsurance = null;
            }
          }
          j.stones += bounty.bond;
          bondNote += ` Insurance bond: ${bounty.poolUnderwriter ? 'the underwriting pool' : `underwriter ${bounty.underwriterName}`} covers the ${forfeit}-stone forfeit to ${bounty.targetName}; your ${bounty.bond}-stone bond returns whole (.hunterhall).`;
          delete bounty.underwriter; delete bounty.underwriterName; delete bounty.underwriteCover;
          delete bounty.poolUnderwriter; delete bounty.poolCover; delete bounty.poolReinsured;
        } else {
          bondNote = ` Insurance bond: ${forfeit} of your ${bounty.bond}-stone bond forfeits to ${bounty.targetName}, the rest returns.`;
          j.stones += bounty.bond - forfeit;
        }
        delete bounty.bond; delete bounty.bondHunter;
      }
      return R(`🌑💀 *BOUNTY HUNT FAILED — ${bounty.targetName}* (${theirs}) throws your body (${mine}) off. Injury +1; the ${bounty.stones}-stone bounty still stands.${bondNote} Grow, or hunt a softer head: .vendettaboard`,
        ['.vendettaboard', '.cultivate']);
    }
    w.bounties = w.bounties.filter(x => x !== bounty);
    // Wave 7 hunter guild contracts (.hunterguild): a contracted hunter
    // keeps 95% and banks guild standing; the board keeps the rest.
    // Wave 8: promoted guild ranks keep more (.hunterrank promote),
    // and a posted insurance bond returns with its bonus.
    const contracted = bounty.contractHunter === ctx.from;
    const hallLevel = w.hunterHall?.level || 0; // wave 9 guild hall
    const payout = Math.round(bounty.stones
      * (contracted ? hunterPayoutRate(n.hunterRankTier || 0, hallLevel) : 0.9));
    let bondReturn = 0;
    if (bounty.bondHunter === ctx.from && bounty.bond) {
      bondReturn = bounty.bond + bountyBondBonus(bounty.bond);
      // Wave 10 hall upgrades (.hallpool): the infirmary fattens it.
      // Wave 11 upgrade tiers (.halltier): tier 2 fattens it twice.
      bondReturn += hallUpgradeBondBonus(bounty.bond)
        * hallUpgradeTier(w.hunterHall, 'infirmary');
      // Wave 13 capstone synergies (.capstonesynergy): two tier-3
      // facilities singing together fatten the bond return further.
      bondReturn += capstoneSynergyBonus(w.hunterHall, bounty.bond);
    }
    // Wave 9 bond underwriting: success returns the cover + fee.
    let underwriteNote = '';
    if (bounty.underwriter && bounty.bond) {
      const fee = underwritingFee(bounty.bond);
      const uw = ctx.peace.db.users[bounty.underwriter];
      if (uw) {
        ensureJ(uw).stones += bounty.underwriteCover + fee;
        ensureNovel(uw).underwritingFees += fee;
      }
      underwriteNote = ` Underwriter ${bounty.underwriterName} takes cover back + ${fee} fee (.hunterhall).`;
    }
    // Wave 10 underwriting pools (.hallpool): pool cover returns with
    // its fee (doubled under a guild vault upgrade).
    if (bounty.poolUnderwriter && bounty.bond) {
      // Wave 11 vault tiers (.halltier): fee multiplier 1 + tier.
      const fee = underwritingFee(bounty.bond)
        * (1 + hallUpgradeTier(w.hunterHall, 'vault'));
      const pool = (w.underwritingPool ??= { balance: 0, contributors: {} });
      pool.balance += (bounty.poolCover || 0) + fee;
      // Wave 11 pool reinsurance (.halltier): the reinsurer's slice
      // of the cover returns to them on success; the pool keeps the fee.
      if (bounty.poolReinsured && pool.reinsurance) {
        const back = Math.min(pool.balance, bounty.poolReinsured);
        pool.balance -= back;
        const reinsurer = ctx.peace.db.users[pool.reinsurance.by];
        const unused = Math.max(0,
          pool.reinsurance.cover - bounty.poolReinsured);
        if (reinsurer) ensureJ(reinsurer).stones += back + unused;
        underwriteNote += ` Reinsurer ${pool.reinsurance.name} takes ${back + unused} cover back (.halltier).`;
        pool.reinsurance = null;
      }
      underwriteNote += ` The underwriting pool takes cover back + ${fee} fee (pool ${pool.balance} — .hallpool).`;
    }
    j.stones += payout + bondReturn; n.bountiesClaimed++; n.fame += 6;
    if (contracted) {
      // Wave 10 hall upgrades (.hallpool): training yard banks more.
      // Wave 11 tiers (.halltier): +5 standing per tier.
      const standing = 10 + 5 * hallUpgradeTier(w.hunterHall, 'trainingyard');
      n.hunterPts += standing; w.hunterGuild.pts += standing; w.hunterGuild.contractsDone++;
    }
    tj.injury = (tj.injury || 0) + 1;
    j.chaos = (j.chaos || 0) + 1;
    w.chronicle2.unshift(`🌑🎯 ${ctx.u.name} claimed the bounty on ${bounty.targetName}`);
    return R(`🌑🎯🏆 *BOUNTY CLAIMED — ${bounty.targetName} falls* (your body ${mine} vs ${theirs}). Payout ${payout} stones (${contracted ? `${Math.round((1 - hunterPayoutRate(n.hunterRankTier || 0, hallLevel)) * 100)}% guild fee${hallLevel ? `, guild hall Lv${hallLevel} — .hunterhall` : ''}, hunter standing +10` : '10% board fee'})${bondReturn ? ` + insurance bond returned ${bondReturn} (bond + 10% bonus — .hunterrank)` : ''}${underwriteNote}, fame +6, chaos +1; they take injury +1. ${bounty.posterName}'s vendetta is paid in full.`,
      ['.vendettaboard', '.betrayal']);
  }
  if (sub === 'cancel') {
    const bounty = w.bounties.find(x => x.id === parseInt(ctx.args[1]));
    if (!bounty || bounty.poster !== ctx.from)
      return R('🌑 Only the poster cancels a bounty. Board: .vendettaboard');
    w.bounties = w.bounties.filter(x => x !== bounty);
    const refund = Math.round(bounty.stones * 0.95);
    j.stones += refund;
    return R(`🌑 Bounty #${bounty.id} on ${bounty.targetName} cancelled — ${refund} stones refunded (5% board fee). The head rests, for now.`);
  }
  if (sub === 'insure') {
    const cover = parseInt(ctx.args[1]) || 0;
    const treeEntry = Object.entries(w.trees).find(([, t]) => t.owner === ctx.from);
    if (!treeEntry)
      return R('🌳💚 Heart insurance covers a spirit tree YOU planted. Plant one: .spirittree plant — then insure its heart before a rival steals it (.factionpact steal).');
    if (cover < 100 || cover > 2000)
      return R('Usage: .vendettaboard insure <coverStones 100–2000> — premium 10%, 7 days, pays on theft or covers ransom');
    const premium = heartInsurancePremium(cover);
    if (j.stones < premium)
      return R(`Premium is ${premium} stones for ${cover} cover (you hold ${j.stones}).`);
    const [region] = treeEntry;
    j.stones -= premium;
    n.heartInsurance = { region, cover, premium, until: Date.now() + 7 * DAY };
    return R(`🌳🛡️ *HEART INSURED — ${REGIONS[region].name} tree-heart covered for ${cover} stones* (premium ${premium}, 7 days). If a rival steals it, the policy pays you ${cover} toward the ransom; if a ransom is demanded while it stands, it covers that much of the price. Sleep, planter.`,
      ['.spirittree', '.betrayal']);
  }
  const pol = n.heartInsurance;
  return R(`🌑🎯 *VENDETTA BOUNTY BOARD* — posted by you ${n.bountiesPosted} · claimed ${n.bountiesClaimed} · you hold ${j.stones} stones\n` +
    (w.bounties.length
      ? w.bounties.map(b => `#${b.id} ${b.stones} stones on *${b.targetName}* · posted by ${b.posterName}${b.vendetta ? ' · ⚔️ vendetta-backed' : ''}`).join('\n')
      : 'No bounties standing. Vendettas without prices are just feelings: .betrayal') + '\n' +
    `Heart insurance: ${pol && pol.until > Date.now() ? `${REGIONS[pol.region].name} covered ${pol.cover} stones until ${new Date(pol.until).toDateString()}` : 'none — planters insure: .vendettaboard insure <cover>'}\n` +
    `Post: .vendettaboard post @user <stones> · claim by body duel: .vendettaboard claim <#> · cancel: .vendettaboard cancel <#>`,
    ['.vendettaboard insure 500', '.betrayal', '.factionwar']);
}, ['bountyboard', 'heartinsurance']);

// ── Rival-heir factions + memory markets ─────────────────────────────────
// Succession camps bank contribution behind true/rival heirs (standing
// behind .reincarnate claim), and past-life fragments trade on an
// escrowed memory market — memories have a price, theft has a rival.
cmd('heirfaction', 'Rival-heir factions + past-life memory markets', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'join') {
    const id = (ctx.args[1] || '').toLowerCase();
    if (!HEIR_FACTIONS[id])
      return R('Usage: .heirfaction join <true|rival> — true-heir court needs a named heir, rival court a raised rival');
    if (id === 'true' && !n.heir)
      return R('👑 The True-Heir Court stands behind a named heir. Name yours: .reincarnate heir <name> (Foundation+)');
    if (id === 'rival' && !n.rivalHeir)
      return R('🌑 The Rival-Heir Court needs a contest. Raise a rival: .rivalheir name <name> (heir named first)');
    if (n.heirFaction === id)
      return R(`${HEIR_FACTIONS[id][0]} Already of the ${HEIR_FACTIONS[id][1]} (your contribution ${n.heirFactionPts}). Contribute: .heirfaction contribute <legacy>`);
    n.heirFaction = id;
    return R(`${HEIR_FACTIONS[id][0]}✨ *Joined the ${HEIR_FACTIONS[id][1]}* — ${HEIR_FACTIONS[id][2]}.\nContribute legacy to the camp: .heirfaction contribute <pts> · skirmish the other court: .heirfaction skirmish · standing behind your succession pays +3 legacy at .reincarnate claim.`,
      ['.heirfaction contribute 5', '.heirfaction skirmish']);
  }
  if (sub === 'contribute') {
    if (!n.heirFaction) return R('👑 Join a succession camp first: .heirfaction join true|rival');
    const pts = parseInt(ctx.args[1]) || 0;
    if (pts < 1 || n.legacyPts < pts)
      return R(`Usage: .heirfaction contribute <legacyPts> (you hold ${n.legacyPts})`);
    n.legacyPts -= pts; n.heirFactionPts += pts;
    w.heirFactions[n.heirFaction].pts += pts;
    n.fame += Math.floor(pts / 5);
    return R(`${HEIR_FACTIONS[n.heirFaction][0]} Contributed ${pts} legacy to the ${HEIR_FACTIONS[n.heirFaction][1]} (camp ${w.heirFactions[n.heirFaction].pts} vs ${w.heirFactions[n.heirFaction === 'true' ? 'rival' : 'true'].pts}, yours ${n.heirFactionPts}). Skirmish: .heirfaction skirmish`,
      ['.heirfaction skirmish', '.heirfaction']);
  }
  if (sub === 'skirmish') {
    if (!n.heirFaction) return R('👑 Join a succession camp first: .heirfaction join true|rival');
    if (!spendEnergy(j, 20)) return R(`⚡ Need 20 energy (have ${j.energy}).`);
    const other = n.heirFaction === 'true' ? 'rival' : 'true';
    const mine = Math.round((bodyPower(ctx.u) / 10 + n.heirFactionPts * 5
      + w.heirFactions[n.heirFaction].pts) * (0.9 + ctx.peace.rng() * 0.2));
    const theirs = Math.round((100 + w.heirFactions[other].pts) * (0.9 + ctx.peace.rng() * 0.2));
    if (mine <= theirs) {
      j.injury = (j.injury || 0) + 1;
      w.heirFactions[other].wins++;
      return R(`${HEIR_FACTIONS[other][0]}💀 *${HEIR_FACTIONS[other][1]} wins the skirmish* (${theirs} vs your ${mine}). Injury +1. Bank contribution and body, then come back: .heirfaction contribute <legacy>`,
        ['.heirfaction contribute 5', '.cultivate']);
    }
    w.heirFactions[n.heirFaction].wins++;
    n.legacyPts += 3; n.fame += 4; n.heirFactionPts += 2;
    w.heirFactions[n.heirFaction].pts += 2;
    return R(`${HEIR_FACTIONS[n.heirFaction][0]}🏆 *${HEIR_FACTIONS[n.heirFaction][1]} wins the succession skirmish* (your ${mine} vs ${theirs}). Legacy +3 (${n.legacyPts}), fame +4, camp standing +2. The line remembers who fought for it.`,
      ['.heirfaction', '.reincarnate']);
  }
  if (sub === 'memory' || sub === 'list' || sub === 'buy') {
    const action = sub === 'memory' ? (ctx.args[1] || '').toLowerCase() : sub;
    const argAt = sub === 'memory' ? 2 : 1;
    if (action === 'list' || action === 'sell') {
      const price = parseInt(ctx.args[argAt]) || 0;
      if (n.pastLife.fragments < 1)
        return R('🕊️ No past-life fragments to sell. Remember: .pastlife remember — or steal: .rivalheir steal @reborn');
      if (price < 50) return R('Usage: .heirfaction memory list <stones≥50> — one fragment, escrowed by the market');
      n.pastLife.fragments--;
      const lot = { id: w.seq++, seller: ctx.from, sellerName: ctx.u.name,
        price, gen: n.generation, at: Date.now() };
      w.memoryLots.push(lot);
      return R(`🕊️🏛️ Memory lot #${lot.id}: a generation-${lot.gen} past-life fragment listed for ${price} stones (escrowed; your fragments ${n.pastLife.fragments}). Buyers: .heirfaction memory buy ${lot.id} · reclaim: .heirfaction memory cancel ${lot.id}`,
        ['.heirfaction memory']);
    }
    if (action === 'buy') {
      const lot = w.memoryLots.find(x => x.id === parseInt(ctx.args[argAt]));
      if (!lot) return R('Usage: .heirfaction memory buy <lot> — market: .heirfaction memory');
      if (lot.seller === ctx.from)
        return R('🕊️ Your own memory needs no buying back — reclaim it: .heirfaction memory cancel ' + lot.id);
      if (j.stones < lot.price)
        return R(`Memory lot #${lot.id} costs ${lot.price} stones (you hold ${j.stones}).`);
      // Wave 7 memory forgeries (.heirwar forge): a strong memory guard
      // smells the fake before stones move; a weak one buys the lie.
      if (lot.forged && memoryGuard(j, n) > lot.quality) {
        w.memoryLots = w.memoryLots.filter(x => x !== lot);
        const forger = ctx.peace.db.users[lot.seller];
        if (forger) ensureNovel(forger).fame = Math.max(0, ensureNovel(forger).fame - 10);
        n.fame += 3;
        return R(`🕊️🔍 *MEMORY FORGERY EXPOSED — lot #${lot.id} was ${lot.sellerName}'s fake* (your guard ${memoryGuard(j, n)} vs forgery quality ${lot.quality}). No stones move, their fame -10, yours +3. The market remembers: .heirwar`,
          ['.heirfaction memory', '.pastlife remember']);
      }
      j.stones -= lot.price;
      w.memoryLots = w.memoryLots.filter(x => x !== lot);
      const seller = ctx.peace.db.users[lot.seller];
      if (seller) {
        ensureJ(seller).stones += Math.round(lot.price * 0.9);
        ensureNovel(seller).memorySales++;
      }
      n.pastLife.fragments++;
      // Wave 8 authentication guilds (.heirpact authenticate): a stamped
      // fragment pays fuller legacy than an unexamined one.
      const legacyGain = lot.forged ? 1 : lot.authenticated ? 3 : 2;
      n.legacyPts += legacyGain;
      n.enlightenment = Math.min(100, n.enlightenment + (lot.forged ? 1 : 3));
      return R(`🕊️🏛️ *MEMORY BOUGHT — ${lot.sellerName}'s fragment is yours* (fragments ${n.pastLife.fragments}), legacy +${legacyGain} (${n.legacyPts})${lot.authenticated ? ` (✅ authenticated by ${lot.authenticatedBy} — .heirpact)` : ''}, comprehension ${n.enlightenment}%. Paid ${lot.price} stones (seller nets ${Math.round(lot.price * 0.9)}). Theft is free and risky; the market is neither: .pastlife remember`,
        ['.pastlife remember', '.heirfaction memory']);
    }
    if (action === 'cancel') {
      const lot = w.memoryLots.find(x => x.id === parseInt(ctx.args[argAt]));
      if (!lot || lot.seller !== ctx.from) return R('🕊️ Only the seller reclaims a memory lot.');
      w.memoryLots = w.memoryLots.filter(x => x !== lot);
      n.pastLife.fragments++;
      return R(`🕊️ Memory lot #${lot.id} reclaimed — the fragment returns to you (${n.pastLife.fragments}). Some pasts are not for sale after all.`);
    }
    return R(`🕊️🏛️ *MEMORY MARKET* — fragments trade for stones, escrowed, 10% fee · your fragments ${n.pastLife.fragments} · stones ${j.stones}\n` +
      (w.memoryLots.length
        ? w.memoryLots.map(l => `#${l.id} generation-${l.gen} fragment · ${l.price} stones · seller ${l.sellerName}`).join('\n')
        : 'No memories listed. The reborn are holding their pasts tight.') +
      `\nSell a fragment: .heirfaction memory list <stones> · buy: .heirfaction memory buy <lot> · reclaim: .heirfaction memory cancel <lot>\nStealing is the other market: .rivalheir steal @reborn`,
      ['.heirfaction memory list 200', '.pastlife']);
  }
  return R(`👑🌑 *RIVAL-HEIR FACTIONS / MEMORY MARKET* — camp ${n.heirFaction ? `${HEIR_FACTIONS[n.heirFaction][0]} ${HEIR_FACTIONS[n.heirFaction][1]} (your contribution ${n.heirFactionPts})` : 'none'} · heir ${n.heir ? `*${n.heir.name}*` : 'unnamed'} · rival ${n.rivalHeir ? `*${n.rivalHeir.name}*${n.rivalHeir.defeated ? ' (defeated)' : ''}` : 'none'} · legacy ${n.legacyPts} · fragments ${n.pastLife.fragments}\n` +
    Object.entries(HEIR_FACTIONS).map(([id, [icon, label, desc]]) =>
      `${icon} ${label}: camp ${w.heirFactions[id].pts} pts · ${w.heirFactions[id].wins} skirmish wins — ${desc}`).join('\n') +
    `\nJoin: .heirfaction join true|rival · contribute: .heirfaction contribute <legacy> · skirmish: .heirfaction skirmish\nMemory market: .heirfaction memory (fragments for stones, escrowed) · succession: .reincarnate · rival: .rivalheir`,
    ['.heirfaction join true', '.heirfaction memory', '.rivalheir']);
}, ['successionfaction', 'memorymarket']);


// ── Wave 7: tournaments, drafting, budgets, lineages, patents ───────────
// Heir-duel tournaments + sect-heir coronation + escrow arbitration
// panels, raid affix drafting/curses + synergy ultimates, treasury
// budgets/audits + mayor succession crises, mutation lineages into
// mounts/servants, poison-crafting duels + antidote patents, gen6
// origin beasts + pedigree auctions, bounty hunter guilds + insurance
// fraud investigations, heir-faction wars + memory forgeries. All
// composed into wave 1–6 state: panels rule wave-6 escrow cases,
// drafted affixes/curses/ultimates move .guildraid strike, budgets
// reserve the decree treasury, mounts/servants ride the servant list,
// patents tax .antidote brew, contracts pay through .vendettaboard
// claim, forgeries break on the memory market's guard.
// VIP dormant, gear combat-only (tournaments/raids/wars grade the
// body), body levels.

// ── Heir-duel tournaments + coronation + escrow arbitration panels ───────
cmd('heirtourney', 'Heir-duel tournaments, sect-heir coronation + escrow arbitration panels', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'open' || sub === 'host') {
    if (!n.immortalSect.id)
      return R('🌌 Tournaments are native-sect business. Join beyond the gate: .immortalsect join <id>');
    const entry = Math.max(0, parseInt(ctx.args[1]) || 0);
    if (j.stones < entry) return R(`Entry escrows ${entry} stones (you hold ${j.stones}).`);
    if (Object.values(w.tourneys).some(t => t.host === ctx.from && t.status === 'open'))
      return R('🌌🏆 You already host an open tournament. Entrants gather, then: .heirtourney start <id>');
    j.stones -= entry;
    const id = w.seq++;
    w.tourneys[id] = { id, host: ctx.from, hostName: ctx.u.name, entry,
      sect: n.immortalSect.id, status: 'open',
      entrants: { [ctx.from]: ctx.u.name }, at: Date.now() };
    return R(`🌌🏆 *HEIR-DUEL TOURNAMENT #${id} OPEN — ${ctx.u.name}* (${IMMORTAL_SECTS[n.immortalSect.id].name}) hosts${entry ? `, entry ${entry} escrowed stones` : ', honour only'}. Native-sect heirs enter: .heirtourney enter ${id} · host starts the bracket: .heirtourney start ${id} (seeded by heir power, body + rank/merit, gear stays home). Champion takes 90% of the pool and a coronation road: .heirtourney crown`,
      ['.heirtourney enter ' + id, '.heirduel']);
  }
  if (sub === 'enter' || sub === 'join') {
    const t = w.tourneys[parseInt(ctx.args[1])]
      || Object.values(w.tourneys).find(x => x.status === 'open');
    if (!t || t.status !== 'open')
      return R('🌌🏆 No open heir tournament. A native-sect heir hosts: .heirtourney open [entryStones]');
    if (!n.immortalSect.id)
      return R('🌌 Only native-sect heirs enter. Join beyond the gate: .immortalsect join <id>');
    if (t.entrants[ctx.from]) return R(`🌌🏆 Already entered in tournament #${t.id} (${Object.keys(t.entrants).length} heirs). Host starts: .heirtourney start ${t.id}`);
    if (j.stones < t.entry) return R(`Entry escrows ${t.entry} stones (you hold ${j.stones}).`);
    j.stones -= t.entry; t.entrants[ctx.from] = ctx.u.name;
    return R(`🌌🏆 ${ctx.u.name} (${IMMORTAL_SECTS[n.immortalSect.id].name}, heir power ${heirDuelPower(ctx.u, n)}) enters tournament #${t.id} — ${Object.keys(t.entrants).length} heirs, pool ${t.entry * Object.keys(t.entrants).length} stones. Host starts: .heirtourney start ${t.id}`,
      ['.heirtourney start ' + t.id]);
  }
  if (sub === 'start') {
    const t = w.tourneys[parseInt(ctx.args[1])]
      || Object.values(w.tourneys).find(x => x.host === ctx.from && x.status === 'open');
    if (!t || t.status !== 'open') return R('🌌🏆 No open tournament of yours to start. Host: .heirtourney open [entry]');
    if (t.host !== ctx.from) return R(`🌌🏆 Only host ${t.hostName} starts tournament #${t.id}.`);
    const ids = Object.keys(t.entrants).filter(id => ctx.peace.db.users[id]);
    if (ids.length < 2) return R(`🌌🏆 A bracket needs two heirs (have ${ids.length}). Rivals enter: .heirtourney enter ${t.id}`);
    // Seeded single-elimination: strongest heir power seeds first,
    // odd fields give the top seed a bye; every bout grades the body.
    let alive = ids.map(id => ({ id, name: t.entrants[id],
      power: heirDuelPower(ctx.peace.db.users[id], ensureNovel(ctx.peace.db.users[id])) }))
      .sort((a, b) => b.power - a.power);
    const rounds = [];
    while (alive.length > 1) {
      const next = [], lines = [];
      for (let i = 0; i < alive.length; i += 2) {
        const a = alive[i], b = alive[i + 1];
        if (!b) { next.push(a); lines.push(`${a.name} bye`); continue; }
        const aScore = Math.round(a.power * (0.9 + ctx.peace.rng() * 0.2));
        const bScore = Math.round(b.power * (0.9 + ctx.peace.rng() * 0.2));
        const winner = aScore >= bScore ? a : b, loser = winner === a ? b : a;
        const wn = ensureNovel(ctx.peace.db.users[winner.id]);
        const ln = ensureNovel(ctx.peace.db.users[loser.id]);
        wn.heirDuels++; ln.heirDuels++; wn.heirDuelWins++;
        wn.immortalSect.merit += 15;
        ln.immortalSect.merit = Math.max(0, ln.immortalSect.merit - 5);
        next.push(winner);
        lines.push(`${winner.name} def. ${loser.name} (${Math.max(aScore, bScore)} vs ${Math.min(aScore, bScore)})`);
      }
      rounds.push(lines.join(' · '));
      alive = next;
    }
    const champ = alive[0], champUser = ctx.peace.db.users[champ.id];
    const cn = ensureNovel(champUser);
    const prize = tourneyPrize(t.entry, ids.length);
    ensureJ(champUser).stones += prize;
    cn.tourneyWins++; cn.immortalSect.merit += 60; cn.fame += 12;
    t.status = 'done'; t.champion = champ.id; t.championName = champ.name;
    w.chronicle2.unshift(`🌌🏆 ${champ.name} won heir tournament #${t.id}`);
    return R(`🌌🏆👑 *HEIR TOURNAMENT #${t.id} — CHAMPION ${champ.name}!*\n${rounds.join('\n')}\nPrize ${prize} stones (90% pool, 10% sect tithe), native merit +60, fame +12. ${cn.immortalSect.rank >= 3 ? 'A Native Elder with a crown in reach: .heirtourney crown' : 'Coronation needs Native Elder rank (merit 540) + this win: .immortalsect tribute'}`,
      ['.heirtourney crown', '.immortalsect']);
  }
  if (sub === 'crown' || sub === 'coronation') {
    if (!n.immortalSect.id) return R('🌌 Coronation is native-sect business: .immortalsect join <id>');
    if (n.crownedHeir && n.immortalSect.rank >= 4)
      return R(`🌌👑 Already crowned *Sect Heir of the ${IMMORTAL_SECTS[n.immortalSect.id].name}*. The stipend already pays the crown: .immortalsect stipend`);
    if (n.tourneyWins < 1)
      return R('🌌👑 The crown is won, not claimed: win a heir-duel tournament first (.heirtourney open [entry]).');
    if (n.immortalSect.rank < 3)
      return R(`🌌👑 Coronation crowns a Native Elder (rank 3, merit 540) — you are ${IMMORTAL_RANKS[n.immortalSect.rank]} (merit ${n.immortalSect.merit}). Tribute: .immortalsect tribute stones <qty>`);
    n.immortalSect.rank = 4; n.crownedHeir = true; n.fame += 15;
    const got = capStat(j, IMMORTAL_SECTS[n.immortalSect.id].stat, 3);
    w.chronicle2.unshift(`🌌👑 ${ctx.u.name} crowned Sect Heir of the ${IMMORTAL_SECTS[n.immortalSect.id].name}`);
    return R(`🌌👑✨ *SECT-HEIR CORONATION — ${ctx.u.name}, Sect Heir of the ${IMMORTAL_SECTS[n.immortalSect.id].name}!* Tournament-proven, elder-ranked, crowned before the gate. Fame +15, ${IMMORTAL_SECTS[n.immortalSect.id].stat.toUpperCase()} +${got} (vessel-capped); the native stipend now pays Sect-Heir rate: .immortalsect stipend`,
      ['.immortalsect stipend', '.heirduel']);
  }
  if (sub === 'panel' || sub === 'arbitrate' || sub === 'vote') {
    const action = sub === 'panel' ? (ctx.args[1] || '').toLowerCase() : sub;
    const argAt = sub === 'panel' ? 2 : 1;
    const lotId = parseInt(ctx.args[argAt]);
    const c = w.escrowCases[lotId];
    if (!c)
      return R('Usage: .heirtourney panel seat <sealedLot#> · .heirtourney panel vote <lot> disputant|other — panels rule answered escrow disputes (.heirduel dispute)');
    if (c.disputant === ctx.from || c.other === ctx.from)
      return R('🌌⚖️ Parties do not sit on their own arbitration panel. Seat three neutrals: .heirtourney panel seat ' + lotId);
    if (!c.answered)
      return R(`🌌⚖️ ${c.otherName} has not answered lot #${lotId} yet — a panel rules only answered cases (.heirduel answer ${lotId}).`);
    c.panel ??= { votes: {} };
    if (action === 'seat' || action === 'join') {
      if (!n.immortalSect.id && citizenTier(n.citizen.lifetime) < 1)
        return R('🌌⚖️ Panelists are native-sect heirs or Resident+ citizens. Join a sect (.immortalsect) or settle (.settlement serve).');
      if (c.panel.votes[ctx.from] !== undefined)
        return R(`🌌⚖️ Already seated on lot #${lotId}'s panel. Vote: .heirtourney panel vote ${lotId} disputant|other`);
      if (Object.keys(c.panel.votes).length >= ARBITRATION_PANEL)
        return R(`🌌⚖️ Lot #${lotId}'s panel is full (${ARBITRATION_PANEL} seats). Their votes rule it.`);
      c.panel.votes[ctx.from] = null;
      return R(`🌌⚖️ ${ctx.u.name} takes a seat on the arbitration panel for lot #${lotId} (${c.disputantName} vs ${c.otherName}, bond ${c.bond}) — ${Object.keys(c.panel.votes).length}/${ARBITRATION_PANEL} seated. Vote: .heirtourney panel vote ${lotId} disputant|other`,
        ['.heirtourney panel vote ' + lotId + ' disputant']);
    }
    if (action === 'vote' || sub === 'vote') {
      const side = (ctx.args[argAt + 1] || ctx.args[2] || '').toLowerCase();
      if (!(ctx.from in c.panel.votes))
        return R(`🌌⚖️ Seat yourself first: .heirtourney panel seat ${lotId}`);
      if (!['disputant', 'other'].includes(side))
        return R(`Usage: .heirtourney panel vote ${lotId} disputant|other (${c.disputantName} disputed, ${c.otherName} answered)`);
      // Wave 10 precedent citations (.heirinherit): a panelist may
      // cite overturned precedent law in their vote; the ruling is
      // then precedent-backed and appeals bond dearer (.sectregalia).
      const citing = (ctx.args[argAt + 2] || '').toLowerCase() === 'cite';
      // Wave 11 citation chains (.precedentchain): only live (not
      // overruled) overturned law is citable, and citing it extends
      // its chain into this ruling.
      const cited = citing ? citablePrecedent(w.precedents) : null;
      if (citing && !cited)
        return R('👑⚖️📜 No overturned precedent stands to cite. Appeal outcomes become law first: .heirset precedent');
      c.panel.votes[ctx.from] = side;
      c.panel.citations ??= {};
      if (citing && !c.panel.citations[ctx.from]) {
        c.panel.citations[ctx.from] = 1; n.precedentCitations++;
        cited.citations = (cited.citations || 0) + 1;
        c.panel.citationChain = Math.max(c.panel.citationChain || 0,
          (cited.chain || 0) + 1);
      }
      const votes = Object.values(c.panel.votes).filter(Boolean);
      if (votes.length < ARBITRATION_PANEL)
        return R(`🗳️⚖️ Panel vote recorded (${side}${citing ? ', citing precedent law 📜' : ''}) on lot #${lotId}: ${votes.length}/${ARBITRATION_PANEL} votes in. The panel rules at ${ARBITRATION_PANEL}.`,
          ['.heirtourney panel seat ' + lotId]);
      const disputantWins = votes.filter(v => v === 'disputant').length > ARBITRATION_PANEL / 2;
      delete w.escrowCases[lotId];
      // Wave 8 arbitration appeals (.sectregalia appeal): the ruling is
      // recorded so the loser can appeal it before fresh neutrals.
      w.arbitrationRulings[lotId] = { lot: lotId, disputant: c.disputant,
        disputantName: c.disputantName, other: c.other, otherName: c.otherName,
        bond: c.bond, winner: disputantWins ? c.disputant : c.other,
        winnerName: disputantWins ? c.disputantName : c.otherName,
        loser: disputantWins ? c.other : c.disputant,
        loserName: disputantWins ? c.otherName : c.disputantName,
        citations: Object.keys(c.panel.citations || {}).length,
        citationChain: c.panel.citationChain || 0, // wave 11 chains
        // wave 12 dissent opinions (.precedentdissent): minority
        // panelists may file a dissent against this ruling.
        votes: { ...c.panel.votes },
        dissenters: Object.entries(c.panel.votes)
          .filter(([, side]) => side && side !== (disputantWins ? 'disputant' : 'other'))
          .map(([id]) => id),
        at: Date.now() };
      const disputant = ctx.peace.db.users[c.disputant];
      const other = ctx.peace.db.users[c.other];
      const winner = disputantWins ? disputant : other;
      const loser = disputantWins ? other : disputant;
      if (disputantWins) {
        const pay = Math.min(ensureJ(loser).stones, c.bond);
        ensureJ(loser).stones -= pay;
        ensureJ(winner).stones += c.bond + pay;
      } else {
        ensureJ(winner).stones += c.bond;
      }
      ensureNovel(winner).fame += 4;
      for (const id of Object.keys(c.panel.votes)) {
        const pu = ctx.peace.db.users[id];
        if (pu) { const pn = ensureNovel(pu); pn.arbitrations++; pn.fame += 2; }
      }
      w.chronicle2.unshift(`🌌⚖️ Arbitration panel ruled lot #${lotId} for ${winner.name}`);
      return R(`🌌⚖️🏆 *ARBITRATION PANEL RULES — ${winner.name} wins lot #${lotId}* (${votes.filter(v => v === 'disputant').length} for disputant ${c.disputantName}, ${votes.filter(v => v === 'other').length} for ${c.otherName}). ${disputantWins ? `Bond ${c.bond} returned + ${c.bond} compensation` : `Bond ${c.bond} forfeited`}, fame +4; panelists fame +2. Three neutrals, one verdict — no heir power needed.`,
        ['.nativewar sealed', '.heirtourney']);
    }
    return R(`Usage: .heirtourney panel seat ${lotId} · .heirtourney panel vote ${lotId} disputant|other`);
  }
  const open = Object.values(w.tourneys).filter(t => t.status === 'open');
  const cases = Object.values(w.escrowCases);
  return R(`🌌🏆 *HEIR TOURNAMENTS / CORONATION / ARBITRATION* — yours: ${n.immortalSect.id ? `${IMMORTAL_SECTS[n.immortalSect.id].name} · ${IMMORTAL_RANKS[n.immortalSect.rank]}${n.crownedHeir ? ' 👑 crowned' : ''} · heir power ${heirDuelPower(ctx.u, n)}` : 'no native sect (.immortalsect)'} · tournament wins ${n.tourneyWins} · panels sat ${n.arbitrations}\n` +
    (open.length ? open.map(t => `🏆 #${t.id} hosted by ${t.hostName} · entry ${t.entry} · ${Object.keys(t.entrants).length} heirs — enter: .heirtourney enter ${t.id}`).join('\n') + '\n' : '') +
    (cases.length ? cases.map(c => `⚖️ Lot #${c.lot}: ${c.disputantName} vs ${c.otherName} · bond ${c.bond} · ${c.answered ? `panel ${Object.keys(c.panel?.votes || {}).length}/${ARBITRATION_PANEL} seated` : 'awaiting answer'}`).join('\n') + '\n' : '') +
    `Host: .heirtourney open [entryStones] · enter: .heirtourney enter <id> · start: .heirtourney start <id> · crown (tournament win + Native Elder): .heirtourney crown\nArbitration panel over an answered escrow dispute: .heirtourney panel seat <lot> · vote: .heirtourney panel vote <lot> disputant|other`,
    ['.heirtourney open 100', '.heirduel', '.immortalsect']);
}, ['tournament', 'coronation', 'arbitration']);

// ── Raid affix drafting/curses + synergy ultimates ───────────────────────
cmd('raiddraft', 'Raid affix drafting, curses + synergy ultimates', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const raid = w.guildRaid;
  if (sub === 'ultimate' || sub === 'ult') {
    if (!raid) return R('🏷️🌟 No raid open to ultimate. S-tag leader: .guildraid open');
    if (raid.party[ctx.from] === undefined) return R('🏷️🌟 You are not in this party. A-tag or better: .guildraid join');
    const synergies = raidSynergies(raid.roles || {});
    if (!synergies.length)
      return R('🏷️🌟 Ultimates are synergy made weapon — compose roles first (vanguard+support+tactician): .raidrole');
    if ((raid.ultCharge || 0) < ULTIMATE_CHARGE)
      return R(`🏷️🌟 Synergy ultimate charging: ${raid.ultCharge || 0}/${ULTIMATE_CHARGE}. Every synergy strike charges it (.guildraid strike).`);
    // Wave 8 ban-phase ultimates (.raidbanphase ban): a banned kind
    // cannot answer the charge; the next live synergy ultimate does.
    const banned = raid.bannedUltimates || [];
    const liveSynergies = synergies.map(([id]) => id)
      .filter(id => !Object.entries(RAID_ULTIMATES)
        .some(([ultId, [, , syn]]) => syn === id && banned.includes(ultId)));
    if (!liveSynergies.length)
      return R(`🏷️🌟🚫 Every synergy ultimate your party composes is banned (${banned.join(', ')} — .raidbanphase). Compose a different synergy (.raidrole) or strike plain: .guildraid strike`);
    if (!spendEnergy(j, 15)) return R(`⚡ Need 15 energy (have ${j.energy}).`);
    const party = Object.keys(raid.party).length;
    // Wave 11 fusion ultimates (.curseveto): a fused curse is spent
    // whole into the ultimate for +25% — its bite then ends.
    const fused = !raid.curseBroken && raid.draft?.fusedCurse
      ? raid.draft.fusedCurse : null;
    let raw = fused
      ? fusionUltimateDamage(ultimateDamage(party, raid.ultCharge))
      : ultimateDamage(party, raid.ultCharge);
    // Wave 12 ultimate combos (.curseoverride): a primed second
    // synergy kind rides the ultimate for +15%, stacking with fusion.
    const combo = raid.ultimateCombo
      && liveSynergies.includes(raid.ultimateCombo.synergy)
      ? raid.ultimateCombo : null;
    if (combo) raw = comboUltimateDamage(raw);
    // Wave 13 triple combos (.counterveto): a third primed synergy
    // kind rides behind the combo for +10% more.
    const triple = combo && raid.tripleCombo
      && liveSynergies.includes(raid.tripleCombo.synergy)
      ? raid.tripleCombo : null;
    if (triple) raw = tripleUltimateDamage(raw);
    // Wave 14 quadruple combos (.counteroverride): a fourth primed
    // synergy kind rides behind the triple for +5% more.
    const quadruple = triple && raid.quadrupleCombo
      && liveSynergies.includes(raid.quadrupleCombo.synergy)
      ? raid.quadrupleCombo : null;
    if (quadruple) raw = quadrupleUltimateDamage(raw);
    // Wave 15 combo chains (.overridelock): a chained ultimate
    // carries +3% a link from the combo ultimates before it.
    const chain = raid.comboChain || 0;
    if (chain) raw = comboChainDamage(raw, chain);
    const damage = Math.min(raw, Math.max(0, raid.hp - 1)); // the heart blow stays a strike's
    raid.hp -= damage; raid.party[ctx.from] += damage;
    raid.ultCharge = 0; n.raidUltimates++;
    if (fused) { raid.draft.fusedCurse = null; n.fusionUltimates++; }
    if (combo) { raid.ultimateCombo = null; n.ultimateCombos++; }
    if (triple) { raid.tripleCombo = null; n.tripleCombos++; }
    if (quadruple) { raid.quadrupleCombo = null; n.quadrupleCombos++; }
    // Wave 15: a combo ultimate extends the chain; a plain one ends it.
    if (combo || triple || quadruple) {
      raid.comboChain = chain + 1; n.comboChains++;
    } else raid.comboChain = 0;
    const kind = liveSynergies.includes('trinity') ? 'Trinity Nova'
      : liveSynergies.includes('spearhead') ? 'Spearhead Piercing' : 'Bulwark Slam';
    w.chronicle2.unshift(`🏷️🌟 ${ctx.u.name} unleashed ${kind} in the S-rank raid`);
    return R(`🏷️🌟💥 *${fused && quadruple ? 'FUSION QUADRUPLE COMBO ULTIMATE' : quadruple ? 'QUADRUPLE COMBO ULTIMATE' : fused && combo && triple ? 'FUSION TRIPLE COMBO ULTIMATE' : fused && combo ? 'FUSION COMBO ULTIMATE' : fused ? 'FUSION ULTIMATE' : combo && triple ? 'TRIPLE COMBO ULTIMATE' : combo ? 'COMBO ULTIMATE' : 'SYNERGY ULTIMATE'} — ${kind}!* ${ctx.u.name} spends the party's charge${fused ? ` and the fused ${RAID_CURSES[fused][1]} whole (+25%, its bite ends — .curseveto)` : ''}${combo ? ` with the primed ${combo.label} combo riding it (+15% — .curseoverride)` : ''}${triple ? ` and the ${triple.label} triple behind it (+10% — .counterveto)` : ''}${quadruple ? ` and the ${quadruple.label} quadruple closing it (+5% — .counteroverride)` : ''}${chain ? ` with a ${chain}-link combo chain behind it (+${Math.min(15, chain * 3)}% — .overridelock)` : ''}: *${damage} damage* (boss ${raid.hp}/${raid.maxHp} HP${raid.hp === 1 ? ' — reeling at 1 HP, the heart blow is a strike away: .guildraid strike' : ''}). Ultimates unleashed by you: ${n.raidUltimates}. Charge it again with synergy strikes.`,
      ['.guildraid strike', '.raiddraft']);
  }
  if (!raid)
    return R(`🏷️🃏 *RAID AFFIX DRAFTING* — no raid open (S-tag leader: .guildraid open). Your ultimates: ${n.raidUltimates}\nDraft inside a raid before the first strike: leader opens, party picks/bans affixes, leader seals a curse. Curses:\n` +
      Object.entries(RAID_CURSES).map(([id, [icon, label, desc]]) => `${icon} ${id} — ${label}: ${desc}`).join('\n') +
      `\nSynergy strikes charge the ultimate (${ULTIMATE_CHARGE} to unleash): .raiddraft ultimate · plain hard mode stays: .raidhard set`,
      ['.guildraid open', '.raidhard']);
  if (sub === 'open' || sub === 'start') {
    if (raid.leader !== ctx.from)
      return R(`🏷️🃏 Only the raid leader (${raid.leaderName}) opens the affix draft.`);
    if (raid.hard?.affixes?.length || raid.draft?.sealed)
      return R(`🏷️🃏 Hard mode already sealed (${(raid.hard?.affixes || []).join(', ')}${raid.draft?.curse ? ' + ' + raid.draft.curse + ' curse' : ''}). Clear it: .guildraid strike`);
    if ((raid.strikes || 0) > 0)
      return R('🏷️🃏 Drafting happens before the first strike. The general does not renegotiate mid-fight.');
    if (raid.draft) return R(`🏷️🃏 Draft already open: offer ${raid.draft.offer.join(', ')} · picks ${raid.draft.picks.join(', ') || 'none'} · bans ${raid.draft.bans.join(', ') || 'none'}. ${raid.draft.stage === 'curse' ? 'Seal a curse: .raiddraft curse <id>' : 'Pick/ban: .raiddraft pick|ban <affix>'}`);
    const keys = Object.keys(RAID_AFFIXES);
    const start = (w.raidsCleared || 0) % keys.length;
    const offer = [0, 1, 2].map(i => keys[(start + i) % keys.length]);
    raid.draft = { offer, picks: [], bans: [], curse: null, stage: 'pick1', sealed: false };
    return R(`🏷️🃏 *AFFIX DRAFT OPEN — offer: ${offer.map(a => `${RAID_AFFIXES[a][0]} ${a}`).join(' · ')}*\nLeader picks one: .raiddraft pick <affix> · then a party member bans one: .raiddraft ban <affix> · leader picks the last, then seals a curse (${Object.keys(RAID_CURSES).join('|')}). Drafted affixes scale HP/pool like .raidhard; the curse adds pool +25% and bites every strike.`,
      ['.raiddraft pick ' + offer[0], '.raidrole vanguard']);
  }
  if (sub === 'pick' || sub === 'ban') {
    const d = raid.draft;
    if (!d || d.sealed) return R('🏷️🃏 No open draft. Leader opens: .raiddraft open (before first strike)');
    const affix = (ctx.args[1] || '').toLowerCase();
    if (!d.offer.includes(affix) || d.picks.includes(affix) || d.bans.includes(affix))
      return R(`🏷️🃏 Draft from the offer (${d.offer.join(', ')}); picks ${d.picks.join(', ') || 'none'}, bans ${d.bans.join(', ') || 'none'}.`);
    if (sub === 'pick') {
      if (raid.leader !== ctx.from) return R(`🏷️🃏 Only the leader (${raid.leaderName}) picks affixes. Party bans: .raiddraft ban <affix>`);
      if (d.stage === 'ban') return R('🏷️🃏 A ban comes next — a party member bans one offer: .raiddraft ban <affix>');
      if (d.stage === 'curse') return R('🏷️🃏 Both affixes drafted. Seal the curse: .raiddraft curse <' + Object.keys(RAID_CURSES).join('|') + '>');
      d.picks.push(affix);
      d.stage = d.picks.length === 1 ? 'ban' : 'curse';
      return R(`🏷️🃏 Picked ${RAID_AFFIXES[affix][0]} *${affix}* (${d.picks.join(', ')}). ${d.stage === 'ban' ? 'A party member bans one remaining offer: .raiddraft ban <affix>' : 'Seal a curse: .raiddraft curse <' + Object.keys(RAID_CURSES).join('|') + '>'}`,
        [d.stage === 'ban' ? '.raiddraft ban ' + d.offer.find(a => !d.picks.includes(a)) : '.raiddraft curse bloodmoon']);
    }
    // ban
    if (d.stage !== 'ban') return R(`🏷️🃏 Bans land between picks (stage: ${d.stage}). ${d.stage === 'pick1' ? 'Leader picks first: .raiddraft pick <affix>' : 'Seal the curse: .raiddraft curse <id>'}`);
    if (raid.party[ctx.from] === undefined) return R('🏷️🃏 Only party members ban. Join: .guildraid join');
    if (raid.leader === ctx.from && Object.keys(raid.party).length > 1)
      return R('🏷️🃏 The leader picked; a party member bans. Drafting is a party craft.');
    d.bans.push(affix);
    d.stage = 'pick2';
    const left = d.offer.filter(a => !d.picks.includes(a) && !d.bans.includes(a));
    return R(`🏷️🃏 Banned ${RAID_AFFIXES[affix][0]} *${affix}* by ${ctx.u.name}. Leader picks the last (${left.join(', ')}): .raiddraft pick ${left[0]}`,
      ['.raiddraft pick ' + left[0]]);
  }
  if (sub === 'curse') {
    const d = raid.draft;
    if (!d || d.sealed) return R('🏷️🃏 No open draft to curse. Leader opens: .raiddraft open');
    if (raid.leader !== ctx.from) return R(`🏷️🃏 Only the leader (${raid.leaderName}) seals the curse.`);
    if (d.stage !== 'curse')
      return R(`🏷️🃏 Draft both affixes first (picks ${d.picks.join(', ') || 'none'}, stage ${d.stage}).`);
    const curse = (ctx.args[1] || '').toLowerCase();
    if (!RAID_CURSES[curse])
      return R('Usage: .raiddraft curse <' + Object.keys(RAID_CURSES).join('|') + '>\n' +
        Object.entries(RAID_CURSES).map(([id, [icon, label, desc]]) => `${icon} ${id} — ${label}: ${desc}`).join('\n'));
    // Wave 9 ban-phase curse drafting (.cursephase ban): a banned curse
    // cannot be sealed.
    if ((raid.bannedCurses || []).includes(curse))
      return R(`🏷️🌕🚫 The ${RAID_CURSES[curse][1]} was banned in the curse ban phase (.cursephase). Seal another: ${Object.keys(RAID_CURSES).filter(c => !(raid.bannedCurses || []).includes(c)).join('|')}`);
    // Wave 11 pick-phase vetoes (.curseveto): a vetoed curse cannot seal.
    if ((raid.vetoedCurses || []).includes(curse))
      return R(`🏷️🌕🛑 The ${RAID_CURSES[curse][1]} was vetoed in the pick phase (.curseveto). Seal another: ${Object.keys(RAID_CURSES).filter(c => !(raid.vetoedCurses || []).includes(c) && !(raid.bannedCurses || []).includes(c)).join('|')}`);
    // Wave 10 curse pick-phase (.cursefusion pick): standing party
    // picks bind the seal, and a picked curse pays pool +10% more.
    const cursePicks = [...new Set(Object.values(raid.cursePicks || {}))];
    if (cursePicks.length && !cursePicks.includes(curse))
      return R(`🏷️🌕🗳️ The party picked ${cursePicks.map(c => RAID_CURSES[c][1]).join(' / ')} in the curse pick phase (.cursefusion) — the seal honours the pick: .raiddraft curse ${cursePicks[0]}`);
    d.curse = curse; d.sealed = true; d.stage = 'sealed';
    raid.hard = { affixes: [...d.picks], by: ctx.from, at: Date.now(), drafted: true };
    const hpGain = Math.round(raid.maxHp * 0.1 * d.picks.length);
    raid.hp += hpGain; raid.maxHp += hpGain;
    raid.pool = Math.round(raid.pool * (1 + 0.25 * d.picks.length + 0.25
      + (cursePicks.includes(curse) ? 0.1 : 0)));
    w.chronicle2.unshift(`🏷️🃏 Drafted raid: ${d.picks.join(', ')} + ${curse} curse`);
    return R(`🏷️🃏🌕 *DRAFT SEALED — affixes ${d.picks.map(a => `${RAID_AFFIXES[a][0]} ${a}`).join(' · ')} (banned ${d.bans.join(', ') || 'none'}) + ${RAID_CURSES[curse][0]} ${RAID_CURSES[curse][1]}*\nBoss HP ${raid.hp}/${raid.maxHp} (+${hpGain}), pool ${fmt(raid.pool)}. ${RAID_CURSES[curse][2]}.\nCompose roles, charge the synergy ultimate (${ULTIMATE_CHARGE}), strike: .raidrole · .guildraid strike · .raiddraft ultimate`,
      ['.raidrole vanguard', '.guildraid strike', '.raiddraft']);
  }
  const synergies = raidSynergies(raid.roles || {});
  return R(`🏷️🃏 *RAID DRAFT / CURSES / ULTIMATES* — boss ${raid.hp}/${raid.maxHp} HP · pool ${fmt(raid.pool)} · ultimate charge ${raid.ultCharge || 0}/${ULTIMATE_CHARGE}${(raid.ultCharge || 0) >= ULTIMATE_CHARGE ? ' 🌟 READY: .raiddraft ultimate' : ''}\n` +
    (raid.draft
      ? `Draft: offer ${raid.draft.offer.join(', ')} · picks ${raid.draft.picks.join(', ') || 'none'} · bans ${raid.draft.bans.join(', ') || 'none'} · curse ${raid.draft.curse || 'unsealed'} · stage ${raid.draft.stage}\n`
      : raid.hard?.affixes?.length
        ? `Hard mode set without a draft (${raid.hard.affixes.join(', ')}): .raidhard\n`
        : 'No draft open. Leader (before first strike): .raiddraft open\n') +
    `Synergies live: ${synergies.length ? synergies.map(([, label]) => label).join(' · ') : 'none — compose vanguard+support+tactician (.raidrole)'}\nCurses: ${Object.entries(RAID_CURSES).map(([id, [icon, label]]) => `${icon} ${id} ${label}`).join(' · ')}\nYour ultimates: ${n.raidUltimates} · strike: .guildraid strike`,
    ['.raiddraft open', '.guildraid strike', '.raidhard']);
}, ['affixdraft', 'raidcurse', 'synergyultimate']);

// ── Treasury budgets/audits + mayor succession crises ─────────────────────
cmd('mayorbudget', 'Treasury budgets, audits + mayor succession crises', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region;
  const town = (w.mayors[region] ??= { mayor: null, mayorName: null, termAt: 0, election: null, salaryAt: 0 });
  const treasury = (w.treasuries[region] ??= { balance: 0, ledger: [] });
  const budget = (w.budgets[region] ??= { envelopes: {}, auditAt: 0 });
  const tier = citizenTier(n.citizen.lifetime);
  const ledger = line => { treasury.ledger.unshift(line); treasury.ledger = treasury.ledger.slice(0, 8); };
  if (sub === 'set' || sub === 'allocate') {
    const id = (ctx.args[1] || '').toLowerCase(), b = BUILDINGS[id];
    const amount = parseInt(ctx.args[2]) || 0;
    if (town.mayor !== ctx.from && !regentGoverns(w, region, town, ctx.from))
      return R(`🏛️ Only the mayor sets treasury budgets${town.mayor ? ` (${town.mayorName})` : ''} — or the crisis regent while a succession crisis stands (.mayortax regent). Citizens audit: .mayorbudget audit`);
    if (!b || amount < 1000)
      return R('Usage: .mayorbudget set <' + Object.keys(BUILDINGS).join('|') + '> <cash≥1000> — reserves treasury cash into that building\'s envelope');
    if (treasury.balance < amount)
      return R(`Treasury balance ${fmt(treasury.balance)} cannot reserve ${fmt(amount)}. Tax decrees + deposits fill it: .mayorlaw treasury`);
    treasury.balance -= amount;
    recordRegentAction(town, ctx.from, 'budget ' + id, amount); // wave 10
    budget.envelopes[id] = (budget.envelopes[id] || 0) + amount;
    ledger(`📋 Budget: ${fmt(amount)} reserved for ${b[1]} by Mayor ${ctx.u.name}`);
    return R(`🏛️📋 *BUDGET SET — ${fmt(amount)} reserved for ${b[0]} ${b[1]}* in ${REGIONS[region].name} (envelope ${fmt(budget.envelopes[id])}, treasury free ${fmt(treasury.balance)}). Spend it on repairs: .mayorbudget spend ${id} · citizens audit idle envelopes: .mayorbudget audit`,
      ['.mayorbudget spend ' + id, '.mayorbudget']);
  }
  if (sub === 'spend') {
    const id = (ctx.args[1] || '').toLowerCase(), b = BUILDINGS[id];
    if (town.mayor !== ctx.from && !regentGoverns(w, region, town, ctx.from))
      return R(`🏛️ Only the mayor spends budget envelopes${town.mayor ? ` (${town.mayorName})` : ''} — or the crisis regent (.mayortax regent).`);
    if (!b) return R('Usage: .mayorbudget spend <' + Object.keys(BUILDINGS).join('|') + '>');
    const level = w.buildings[region]?.[id] || 0;
    if (!level) return R(`${b[0]} No ${b[1]} stands in ${REGIONS[region].name}. Build: .settlementbuild build ${id}`);
    const condition = buildingCondition(w, region, id);
    if (condition >= 100) return R(`${b[0]} *${b[1]}* Lv${level} is sound (condition 100) — the envelope stays reserved.`);
    const cost = (100 - condition) * 1000;
    const envelope = budget.envelopes[id] || 0;
    if (envelope < cost)
      return R(`Restoring ${b[1]} (condition ${condition}) costs ${fmt(cost)}; its budget envelope holds ${fmt(envelope)}. Reserve more: .mayorbudget set ${id} <cash> (treasury free ${fmt(treasury.balance)})`);
    budget.envelopes[id] -= cost;
    recordRegentAction(town, ctx.from, 'spend ' + id, cost); // wave 10
    (w.buildingHealth[region] ??= {})[id] = 100;
    ledger(`🔧 Budget spent: ${b[1]} restored for ${fmt(cost)}`);
    n.fame += 2;
    return R(`🏛️📋🔧 *${b[0]} ${b[1]} Lv${level} restored from its budget envelope* — condition ${condition} → 100, spent ${fmt(cost)} (envelope left ${fmt(budget.envelopes[id])}), fame +2. Budgeted gold, spent as budgeted.`,
      ['.mayorbudget', '.mayorlaw treasury']);
  }
  if (sub === 'audit') {
    if (tier < 1) return R('Visitors do not audit the town. Become a Resident first: .settlement serve');
    if (Date.now() - budget.auditAt < DAY && budget.auditAt)
      return R('🏛️🔍 The treasury was audited today. Audits are daily, not hourly.');
    budget.auditAt = Date.now(); n.budgetAudits++;
    const idle = Object.entries(budget.envelopes)
      .filter(([id, amount]) => budgetIdle(amount, buildingCondition(w, region, id))
        && (w.buildings[region]?.[id] || 0) > 0);
    if (!idle.length) {
      n.citizen.pts += 5; n.citizen.lifetime += 5;
      return R(`🏛️🔍✅ *AUDIT CLEAN — ${REGIONS[region].name} treasury ${fmt(treasury.balance)}, envelopes ${Object.entries(budget.envelopes).map(([id, a]) => `${id} ${fmt(a)}`).join(' · ') || 'none'}.* No idle gold stands over broken buildings. Auditor citizen pts +5. The books balance; govern on.`,
        ['.mayorbudget', '.mayorlaw treasury']);
    }
    let refunded = 0;
    for (const [id, amount] of idle) {
      refunded += amount; treasury.balance += amount; budget.envelopes[id] = 0;
    }
    ledger(`🔍 Audit refunded ${fmt(refunded)} idle budget to the treasury`);
    const mayorUser = town.mayor ? ctx.peace.db.users[town.mayor] : null;
    if (mayorUser) ensureNovel(mayorUser).fame = Math.max(0, ensureNovel(mayorUser).fame - 5);
    n.citizen.pts += 10; n.citizen.lifetime += 10; n.fame += 3;
    w.chronicle2.unshift(`🏛️🔍 Audit caught idle budget in ${REGIONS[region].name}`);
    return R(`🏛️🔍⚠️ *AUDIT FINDING — idle budget over broken buildings in ${REGIONS[region].name}: ${idle.map(([id, a]) => `${BUILDINGS[id][1]} envelope ${fmt(a)} at condition ${buildingCondition(w, region, id)}`).join(' · ')}.* ${fmt(refunded)} refunded to the treasury (balance ${fmt(treasury.balance)})${town.mayor ? `, Mayor ${town.mayorName} fame -5` : ''}. Auditor citizen pts +10, fame +3. Reserve it and SPEND it, mayor: .mayorbudget set <building> <cash>`,
      ['.mayorbudget', '.mayorlaw impeach']);
  }
  if (sub === 'crisis' || sub === 'claim' || sub === 'support' || sub === 'resolve') {
    const action = sub === 'crisis' ? (ctx.args[1] || 'open').toLowerCase() : sub;
    const termExpired = !town.mayor || Date.now() - town.termAt >= 7 * DAY;
    if (action === 'open' || action === 'declare') {
      if (!termExpired)
        return R(`🏛️ Mayor ${town.mayorName} still governs ${REGIONS[region].name} (term ends ${new Date(town.termAt + 7 * DAY).toDateString()}). No succession crisis — recall (.decree recall) or impeach (.mayorlaw impeach) is the road.`);
      if (w.successionCrises[region])
        return R(`🏛️👑 A succession crisis already stands in ${REGIONS[region].name}. Claim: .mayorbudget claim · support: .mayorbudget support @claimant · resolve: .mayorbudget resolve`);
      w.successionCrises[region] = { claimants: {}, openedBy: ctx.from, at: Date.now() };
      w.chronicle2.unshift(`🏛️👑 Succession crisis in ${REGIONS[region].name}`);
      return R(`🏛️👑⚡ *MAYOR SUCCESSION CRISIS — ${REGIONS[region].name} has no governing mayor* (treasury ${fmt(treasury.balance)} waiting on a hand). Residents claim the seat: .mayorbudget claim · citizens support: .mayorbudget support @claimant · anyone resolves: .mayorbudget resolve. Elections are orderly (.mayor run); crises are fast.`,
        ['.mayorbudget claim', '.mayor run']);
    }
    const crisis = w.successionCrises[region];
    if (!crisis)
      return R(`🏛️ No succession crisis in ${REGIONS[region].name}. ${termExpired ? 'Open one: .mayorbudget crisis' : `Mayor ${town.mayorName} governs.`}`);
    if (action === 'claim') {
      if (tier < 1) return R('Visitors do not claim mayoral seats. Become a Resident first: .settlement serve');
      if (town.lastMayor === ctx.from && (town.consecutive || 0) >= MAYOR_TERM_LIMIT)
        return R(`🏛️ Term limit: you served ${MAYOR_TERM_LIMIT} consecutive terms in ${REGIONS[region].name} — even a crisis does not crown a third (.mayorlaw).`);
      if (crisis.claimants[ctx.from])
        return R(`🏛️👑 Already claiming the seat (${Object.keys(crisis.claimants[ctx.from].support).length} supporters). Citizens support: .mayorbudget support @${ctx.u.name}`);
      crisis.claimants[ctx.from] = { name: ctx.u.name, support: {}, lifetime: n.citizen.lifetime, at: Date.now() };
      return R(`🏛️👑 *${ctx.u.name} claims the mayoral seat of ${REGIONS[region].name}* (${CITIZEN_TIERS[tier][0]}, ${n.citizen.lifetime} lifetime citizen pts). Citizens support: .mayorbudget support @${ctx.u.name} · resolve: .mayorbudget resolve`,
        ['.mayorbudget support', '.mayorbudget resolve']);
    }
    if (action === 'support') {
      if (tier < 1) return R('Visitors do not settle successions. Become a Resident first: .settlement serve');
      const target = ctx.mentions[0];
      const claimant = target ? crisis.claimants[target] : null;
      if (!claimant)
        return R(`Usage: .mayorbudget support @claimant — claiming: ${Object.values(crisis.claimants).map(c => c.name).join(' · ') || 'nobody yet (.mayorbudget claim)'}`);
      for (const c of Object.values(crisis.claimants)) delete c.support[ctx.from];
      claimant.support[ctx.from] = 1;
      return R(`🗳️👑 Support pledged to *${claimant.name}* for ${REGIONS[region].name} (${Object.keys(claimant.support).length} supporters). Resolve the crisis: .mayorbudget resolve`,
        ['.mayorbudget resolve']);
    }
    if (action === 'resolve') {
      const rows = Object.entries(crisis.claimants)
        .map(([id, c]) => ({ id, name: c.name, support: Object.keys(c.support).length, lifetime: c.lifetime, at: c.at }))
        .sort((a, b) => b.support - a.support || b.lifetime - a.lifetime || a.at - b.at);
      if (!rows.length) return R('🏛️👑 No claimant stands in the crisis. Claim first: .mayorbudget claim');
      const winner = rows[0];
      if (town.lastMayor === winner.id && (town.consecutive || 0) >= MAYOR_TERM_LIMIT) {
        delete w.successionCrises[region];
        return R(`🏛️ Term limit bars ${winner.name} from a third consecutive term in ${REGIONS[region].name}. The crisis reopens for another hand: .mayorbudget crisis`);
      }
      town.consecutive = town.lastMayor === winner.id ? (town.consecutive || 0) + 1 : 1;
      town.lastMayor = winner.id;
      town.terms ??= {}; town.terms[winner.id] = (town.terms[winner.id] || 0) + 1;
      town.mayor = winner.id; town.mayorName = winner.name; town.termAt = Date.now(); town.salaryAt = 0;
      town.election = null;
      delete w.successionCrises[region]; delete w.decrees[region];
      const wu = ctx.peace.db.users[winner.id];
      if (wu) { const wn = ensureNovel(wu); wn.fame += 8; wn.successionCrises++; }
      ledger(`👑 ${winner.name} took the seat in a succession crisis`);
      w.chronicle2.unshift(`🏛️👑 ${winner.name} resolved the ${REGIONS[region].name} succession crisis`);
      return R(`🏛️👑🏆 *SUCCESSION RESOLVED — ${winner.name} governs ${REGIONS[region].name}* (${winner.support} supporters; ${rows.map(r => `${r.name} ${r.support}`).join(' · ')}). Term 7 days, fame +8, treasury ${fmt(treasury.balance)} in their hand. Budget it: .mayorbudget set <building> <cash> · decree: .decree issue <id>`,
        ['.mayorbudget', '.decree', '.mayor']);
    }
    return R('Usage: .mayorbudget crisis · claim · support @claimant · resolve');
  }
  const crisis = w.successionCrises[region];
  return R(`🏛️📋 *TREASURY BUDGETS / AUDITS / SUCCESSION — ${REGIONS[region].name}* · mayor ${town.mayor ? `*${town.mayorName}* (term ${town.consecutive || 1}/${MAYOR_TERM_LIMIT})` : 'none'} · treasury free ${fmt(treasury.balance)} · your audits ${n.budgetAudits}\n` +
    `Envelopes: ${Object.entries(BUILDINGS).map(([id, [icon, label]]) => `${icon} ${label} ${fmt(budget.envelopes[id] || 0)} (condition ${buildingCondition(w, region, id)})`).join(' · ')}\n` +
    (crisis ? `👑⚡ Succession crisis standing: ${Object.values(crisis.claimants).map(c => `${c.name} (${Object.keys(c.support).length} supporters)`).join(' · ') || 'no claimants yet'} — claim/support/resolve: .mayorbudget claim\n` : '') +
    `Mayor reserves: .mayorbudget set <building> <cash> · spends on repairs: .mayorbudget spend <building> · citizens audit idle gold (daily): .mayorbudget audit\nNo mayor / term expired: .mayorbudget crisis → claim → support @claimant → resolve`,
    ['.mayorbudget audit', '.mayorlaw treasury', '.mayor']);
}, ['budgetaudit', 'successioncrisis']);

// ── Mutation lineages into mounts/servants ───────────────────────────────
cmd('mutlineage', 'Mutation lineages: mutated beasts take mount/servant form, deep lines ascend', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  const pick = () => n.offspring[parseInt(ctx.args[1]) - 1]
    || n.offspring.filter(o => o.mutation).at(-1);
  if (sub === 'mount') {
    const o = pick();
    if (!o?.mutation)
      return R('🌊🧬🐎 Only a mutated offspring takes mount form. Imbue/breed one: .mutbreed imbue · .mutbreed breed <name>');
    if (o.mount) return R(`🐎 ${o.name} already rides as your mount (power ${o.power}). It fights from the saddle: tides, raids, bounties.`);
    if (o.servantForm) return R(`🧎 ${o.name} already took servant form — forms lock. Another beast rides: .mutlineage mount <offspring#>`);
    if (n.beastCrystals < 4)
      return R(`Mount form burns 4 beast crystals (have ${n.beastCrystals}). Hunt: .beastcrystal hunt`);
    n.beastCrystals -= 4;
    o.mount = true;
    const gain = mutationMountPower(o.mutation.level);
    o.power += gain; syncOffspring(j, n);
    n.mutMounts++; n.fame += 4;
    return R(`🌊🧬🐎 *MUTATION MOUNT — ${o.name} the ${o.form} takes saddle form!* Lv${o.mutation.level} ${o.mutation.trait}, lineage depth ${lineageDepth(o)}: power +${gain} → ${o.power}, fame +4. It rides and fights beside you (servant list carries it; tide/raid/bounty damage composes). Deep lineages ascend: .mutlineage ascend`,
      ['.mutlineage', '.mutbreed']);
  }
  if (sub === 'servant') {
    const o = pick();
    if (!o?.mutation)
      return R('🌊🧬🧎 Only a mutated offspring takes servant form. Imbue/breed one: .mutbreed');
    if (o.servantForm) return R(`🧎 ${o.name} already serves in humanoid form (power ${o.power}, Lv${1 + o.mutation.level}). Train servants: .servant train`);
    if (o.mount) return R(`🐎 ${o.name} already rides as your mount — forms lock. Another beast serves: .mutlineage servant <offspring#>`);
    if (n.beastCrystals < 4)
      return R(`Servant form burns 4 beast crystals (have ${n.beastCrystals}).`);
    n.beastCrystals -= 4;
    o.servantForm = true;
    const gain = mutationMountPower(o.mutation.level) + 20;
    o.power += gain; syncOffspring(j, n);
    n.mutServants++; n.fame += 4;
    return R(`🌊🧬🧎 *MUTATION SERVANT — ${o.name} stands up in humanoid form!* The ${o.form} keeps Lv${o.mutation.level} ${o.mutation.trait} (lineage depth ${lineageDepth(o)}): power +${gain} → ${o.power}, servant Lv${1 + o.mutation.level}, fame +4. It trains with your household (.servant train) and fights in every party.`,
      ['.servant', '.mutlineage']);
  }
  if (sub === 'ascend') {
    const o = pick();
    if (!o?.mutation)
      return R('🌊🧬 No mutated offspring to ascend. The line starts: .mutbreed imbue');
    if (o.lineageAscended) return R(`🧬👑 ${o.name} already ascended its lineage (${o.form}, power ${o.power}).`);
    if (lineageDepth(o) < 2 && o.mutation.level < 3)
      return R(`🧬 Lineage ascension needs depth 2+ (mutated parents) or mutation Lv3+ — ${o.name} is depth ${lineageDepth(o)}, Lv${o.mutation.level}. Breed mutated pairs deeper: .mutbreed breed <name>`);
    if (n.beastCrystals < 8)
      return R(`Lineage ascension burns 8 beast crystals (have ${n.beastCrystals}).`);
    n.beastCrystals -= 8;
    o.lineageAscended = true;
    o.form = `Lineage ${o.form}`;
    o.power += 150; syncOffspring(j, n);
    const trait = `${o.mutation.trait.replace(' Physique', '')} Lineage`;
    if (!n.traits.includes(trait)) n.traits.push(trait);
    n.fame += 8;
    return R(`🌊🧬👑 *LINEAGE ASCENDED — ${o.name}, the ${o.form}!* Depth ${lineageDepth(o)} of scar blood wakes whole: power +150 → ${o.power}, pedigree ${pedigreeValue(o)}, fame +8, and the *${trait}* trait settles into your own body. The scar is a dynasty now.`,
      ['.mutlineage', '.petprimordial pedigree']);
  }
  const mutated = n.offspring.filter(o => o.mutation);
  return R(`🌊🧬🐎 *MUTATION LINEAGES* — mounts ${n.mutMounts} · servant-forms ${n.mutServants} · beast crystals ${n.beastCrystals}\n` +
    (n.offspring.length
      ? n.offspring.map((o, i) => `${i + 1}. ${o.name} — ${o.form} · gen ${o.gen} · power ${o.power}${o.mutation ? ` · 🧬 Lv${o.mutation.level} depth ${lineageDepth(o)}` : ''}${o.mount ? ' · 🐎 mount' : o.servantForm ? ' · 🧎 servant-form' : ''}${o.lineageAscended ? ' · 👑 lineage-ascended' : ''}`).join('\n')
      : 'No offspring. Breed: .petbreed breed <name>, then imbue: .mutbreed imbue') +
    (mutated.length ? '' : '\nNo mutated beasts yet: .scarmutation hunt → .mutbreed imbue') +
    `\nMount form (4 crystals, +40 power/mutation Lv): .mutlineage mount [offspring#] · servant form (4 crystals): .mutlineage servant [offspring#] · ascend deep lineages (depth 2+ or Lv3+, 8 crystals): .mutlineage ascend [offspring#]`,
    ['.mutlineage mount', '.mutbreed', '.servant']);
}, ['mountlineage', 'mutmount']);

// ── Poison-crafting duels + antidote patents ─────────────────────────────
cmd('poisonpatent', 'Poison-crafting duels + antidote patents (royalties on foreign brews)', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'duel' || sub === 'challenge') {
    const action = sub === 'duel' ? (ctx.args[1] || '').toLowerCase() : 'challenge';
    const argAt = sub === 'duel' ? 2 : 1;
    if (action === 'challenge' || ctx.mentions[0]) {
      const target = ctx.mentions[0] ? ctx.peace.db.users[ctx.mentions[0]] : null;
      if (!target) return R('Usage: .poisonpatent duel challenge @user — poisoner vs poisoner, craft decides');
      if (ctx.mentions[0] === ctx.from) return R('☠️ Dueling your own poison proves nothing. Challenge a poisoner.');
      if (Object.values(w.poisonDuels).some(d => d.challenger === ctx.from || d.target === ctx.from))
        return R('☠️ A poison duel already waits on you. Accept/decline: .poisonpatent duel accept <id>');
      const id = w.seq++;
      w.poisonDuels[id] = { id, challenger: ctx.from, challengerName: ctx.u.name,
        target: ctx.mentions[0], targetName: target.name, at: Date.now() };
      return R(`☠️⚔️ *POISON-CRAFTING DUEL CHALLENGED — ${ctx.u.name}* (craft score ${poisonDuelScore(ctx.u, j, n)}) calls *${target.name}* out. Both bring a vial or 8 herbs; potency + mind + craft record decide, the loser's meridians drink the difference.\n${target.name} answers: .poisonpatent duel accept ${id} or .poisonpatent duel decline ${id}. Win, then patent the formula: .poisonpatent patent <name>`,
        ['.poisonpatent duel accept ' + id, '.poisoncraft']);
    }
    if (action === 'accept' || action === 'decline') {
      const duel = w.poisonDuels[parseInt(ctx.args[argAt])]
        || Object.values(w.poisonDuels).find(d => d.target === ctx.from);
      if (!duel || duel.target !== ctx.from)
        return R('☠️ No poison duel waits on you. Challenge one: .poisonpatent duel challenge @user');
      delete w.poisonDuels[duel.id];
      if (action === 'decline')
        return R(`☠️ ${ctx.u.name} declines the poison duel with ${duel.challengerName}. The vials stay corked; the reputation ferments.`);
      const challenger = ctx.peace.db.users[duel.challenger];
      if (!challenger) return R('☠️ The challenger has vanished. Duel void.');
      const cj = ensureJ(challenger), cn = ensureNovel(challenger);
      const canPay = (jj, nn) => nn.poisonVials >= 1 || jj.mats.herbs >= 8;
      if (!canPay(j, n) || !canPay(cj, cn))
        return R(`Both poisoners bring a vial or 8 herbs (you: ${n.poisonVials} vials/${j.mats.herbs} herbs, ${duel.challengerName}: ${cn.poisonVials}/${cj.mats.herbs}). Brew: .poisoncraft brew`);
      if (!spendEnergy(j, 12)) return R(`⚡ Need 12 energy (have ${j.energy}).`);
      for (const [jj, nn] of [[j, n], [cj, cn]]) {
        if (nn.poisonVials >= 1) nn.poisonVials--; else jj.mats.herbs -= 8;
      }
      const mine = Math.round(poisonDuelScore(ctx.u, j, n) * (0.9 + ctx.peace.rng() * 0.2));
      const theirs = Math.round(poisonDuelScore(challenger, cj, cn) * (0.9 + ctx.peace.rng() * 0.2));
      const iWin = mine > theirs;
      const winner = iWin ? ctx.u : challenger, loser = iWin ? challenger : ctx.u;
      const wn = ensureNovel(winner), ln = ensureNovel(loser);
      wn.poisonDuels++; ln.poisonDuels++; wn.poisonDuelWins++;
      wn.fame += 6; wn.poisonVials++;
      const applied = Math.round(Math.abs(mine - theirs) / 2 * (1 - poisonResistanceFor(ln)));
      ln.impurity = Math.min(150, ln.impurity + applied);
      return R(`☠️🏆 *POISON DUEL ${iWin ? 'WON' : 'LOST'} — ${winner.name}'s craft out-poisons ${loser.name}'s* (score ${iWin ? mine : theirs} vs ${iWin ? theirs : mine}). Winner fame +6, takes a fresh vial; loser drinks impurity +${applied} → ${ln.impurity} (${impurityBand(ln.impurity)}). Patent the winning formula: .poisonpatent patent <name>`,
        ['.poisonpatent patent', '.antidote use']);
    }
    return R('Usage: .poisonpatent duel challenge @user · accept <id> · decline <id>');
  }
  if (sub === 'patent' || sub === 'register') {
    const name = ctx.args.slice(1).join(' ').trim();
    if (!name) return R('Usage: .poisonpatent patent <formula name> — needs a poison-duel win or 3 crafts; 100 stones; foreign antidote brews pay you royalty');
    if (n.poisonDuelWins < 1 && n.poisonCrafted < 3)
      return R(`☠️📜 Patents are earned at the furnace: win a poison duel (.poisonpatent duel challenge @user) or craft 3 poisons (crafted ${n.poisonCrafted}, duel wins ${n.poisonDuelWins}).`);
    const key = name.toLowerCase();
    // Wave 10 patent expiry (.patentterm): a live patent blocks, an
    // expired one is public formula anyone may re-register.
    if (w.patents[key] && patentActive(w.patents[key]))
      return R(`☠️📜 *${w.patents[key].name}* is already patented by ${w.patents[key].ownerName} (until ${new Date(w.patents[key].expiresAt).toDateString()}). License it: .poisonpatent license ${w.patents[key].name}`);
    if (j.stones < 100) return R(`Registering a patent costs 100 stones (you hold ${j.stones}).`);
    j.stones -= 100;
    w.patents[key] = { name, owner: ctx.from, ownerName: ctx.u.name, royalties: 0,
      at: Date.now(), expiresAt: Date.now() + PATENT_TERM_DAYS * DAY };
    n.patents.push(name); n.fame += 5;
    return R(`☠️📜✨ *ANTIDOTE PATENT REGISTERED — ${name}* by ${ctx.u.name}! Every foreign antidote brew now pays you ${PATENT_ROYALTY} stones royalty (.antidote brew composes it), fame +5. Others license a dose: .poisonpatent license ${name}`,
      ['.poisonpatent', '.antidote']);
  }
  if (sub === 'license') {
    const name = ctx.args.slice(1).join(' ').trim();
    const patent = w.patents[name.toLowerCase()];
    if (!patent) return R(`☠️📜 No patent named *${name || '?'}*. Standing patents: ${Object.values(w.patents).map(pt => pt.name).join(' · ') || 'none yet — win a duel and register: .poisonpatent patent <name>'}`);
    if (!patentActive(patent))
      return R(`☠️📜 *${patent.name}* expired ${new Date(patent.expiresAt).toDateString()} — the formula is public, brew free: .antidote brew cleardew. The holder renews: .patentterm renew ${patent.name}`);
    if (patent.owner === ctx.from)
      return R(`☠️📜 *${patent.name}* is your own patent (royalties earned ${patent.royalties} stones). Brew under it free: .antidote brew cleardew`);
    if (j.stones < 50) return R(`Licensing ${patent.name} costs 50 stones (you hold ${j.stones}).`);
    j.stones -= 50;
    const holder = ctx.peace.db.users[patent.owner];
    if (holder) ensureJ(holder).stones += 45;
    patent.royalties += 45;
    if (!n.licensedPatents.includes(name.toLowerCase()))
      n.licensedPatents.push(name.toLowerCase()); // wave 8: licensed brews are not infringement
    n.antidotes.push({ id: 'meridian', quality: 80 });
    return R(`☠️📜💊 *LICENSED — ${patent.name}* (${patent.ownerName}'s formula): paid 50 stones (holder nets 45), you carry a Meridian-Cleansing Antidote at 80% quality. Use it: .antidote use`,
      ['.antidote use', '.poisonpatent']);
  }
  const duels = Object.values(w.poisonDuels);
  return R(`☠️📜 *POISON DUELS / ANTIDOTE PATENTS* — duels ${n.poisonDuels} (won ${n.poisonDuelWins}) · craft score ${poisonDuelScore(ctx.u, j, n)} · your patents ${n.patents.join(' · ') || 'none'}\n` +
    (duels.length ? duels.map(d => `☠️ #${d.id} ${d.challengerName} → ${d.targetName}`).join('\n') + '\n' : '') +
    (Object.values(w.patents).length
      ? Object.values(w.patents).map(pt => `📜 ${pt.name} — ${pt.ownerName} · royalties ${pt.royalties} stones`).join('\n') + '\n'
      : 'No patents standing. The first formula registered taxes every furnace.\n') +
    `Duel: .poisonpatent duel challenge @user (vial or 8 herbs each) · accept: .poisonpatent duel accept <id>\nPatent (duel win or 3 crafts, 100 stones): .poisonpatent patent <name> · license a dose (50 stones): .poisonpatent license <name>`,
    ['.poisonpatent patent', '.poisoncraft', '.antiduel']);
}, ['poisondue', 'antidotepatent']);

// ── Pet gen6 origin beasts + pedigree auctions ───────────────────────────
cmd('petorigin', 'Pet sixth-generation origin beasts + pedigree auctions', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'fuse') {
    const ready = n.offspring.filter(o => o.gen === 5);
    if (ready.length < 2)
      return R(`🐾🌌 Origin fusion needs TWO fifth-generation primordial offspring — you have ${ready.length}. Fuse gen4 mythics first: .petprimordial fuse <name> · or buy pedigree at auction: .petorigin auction`);
    if (n.beastCrystals < 40)
      return R(`Origin fusion burns 40 beast crystals (have ${n.beastCrystals}). Higher world: .higherworld explore`);
    const [a, b] = ready.slice(-2);
    const name = ctx.args.slice(1).join(' ') || 'Origin';
    n.beastCrystals -= 40;
    n.offspring = n.offspring.filter(o => o !== a && o !== b);
    const form = gen6Form(a.lineage, b.lineage);
    const origin = { name, form, gen: 6, lineage: `${a.lineage}+${b.lineage}`,
      parents: [a.name, b.name], power: originFusionPower(a.power, b.power),
      xp: 0, evolutions: 1, branch2: 'origin',
      ...(a.mutation || b.mutation
        ? { mutation: (a.mutation?.level || 0) >= (b.mutation?.level || 0) ? a.mutation : b.mutation }
        : {}) };
    n.offspring.push(origin); syncOffspring(j, n);
    n.originBeasts++;
    const got = capStat(j, 'wil', 4);
    n.fame += 20;
    return R(`🐾🌌👑 *SIXTH-GENERATION ORIGIN BEAST — ${name}, the ${form}!* ${a.name} and ${b.name} return past the primordial to the source: power ${origin.power}, pedigree value ${pedigreeValue(origin)}, fighting beside you. Your WIL +${got} (bond, capped), fame +20.\nAuction its pedigree: .petorigin auction list <stones> (reserve floor ${pedigreeAuctionFloor(origin)})`,
      ['.petorigin auction', '.petprimordial pedigree']);
  }
  if (sub === 'auction' || sub === 'list' || sub === 'bid' || sub === 'close') {
    const action = sub === 'auction' ? (ctx.args[1] || '').toLowerCase() : sub;
    const argAt = sub === 'auction' ? 2 : 1;
    if (action === 'list') {
      const reserve = parseInt(ctx.args[argAt]) || 0;
      const idx = parseInt(ctx.args[argAt + 1]);
      const o = Number.isInteger(idx) && n.offspring[idx - 1] ? n.offspring[idx - 1]
        : n.offspring.filter(x => x.gen >= 5).at(-1) || n.offspring.at(-1);
      if (!o) return R('🐾 No offspring to auction. The line starts at .petbreed breed <name>.');
      const floor = pedigreeAuctionFloor(o);
      if (reserve < floor)
        return R(`🐾📜 Pedigree floors this auction: ${o.name} (gen ${o.gen}, pedigree ${pedigreeValue(o)}) reserves at ${floor}+ stones (you asked ${reserve}). Origin blood does not hammer under its bloodline.`);
      n.offspring = n.offspring.filter(x => x !== o); syncOffspring(j, n);
      const lot = { id: w.seq++, seller: ctx.from, sellerName: ctx.u.name,
        reserve, bid: 0, bidder: null, bidderName: null,
        beast: o, pedigree: pedigreeValue(o), at: Date.now() };
      w.pedigreeAuctions.push(lot);
      return R(`🐾🔨 *PEDIGREE AUCTION lot #${lot.id} — ${o.name}, the ${o.form}* (gen ${o.gen}, power ${o.power}, pedigree ${lot.pedigree}${o.mutation ? `, 🧬 Lv${o.mutation.level}` : ''}) escrowed by the auction house. Reserve ${reserve} stones. Bid: .petorigin auction bid ${lot.id} <stones> · seller closes: .petorigin auction close ${lot.id}`,
        ['.petorigin auction']);
    }
    if (action === 'bid') {
      const lot = w.pedigreeAuctions.find(x => x.id === parseInt(ctx.args[argAt]));
      const amount = parseInt(ctx.args[argAt + 1]) || 0;
      if (!lot || !amount) return R('Usage: .petorigin auction bid <lot> <stones> — lots: .petorigin auction');
      if (lot.seller === ctx.from) return R('🐾 No bidding on your own pedigree lot. Close it: .petorigin auction close ' + lot.id);
      const min = lot.bidder ? Math.ceil(lot.bid * 1.1) : lot.reserve;
      if (amount < min) return R(`Minimum bid ${min} stones (reserve, then 10% increments).`);
      if (j.stones < amount) return R(`You hold ${j.stones} stones; ${amount} escrows while you lead.`);
      if (lot.bidder) {
        const prev = ctx.peace.db.users[lot.bidder];
        if (prev) ensureJ(prev).stones += lot.bid;
      }
      j.stones -= amount; lot.bid = amount; lot.bidder = ctx.from; lot.bidderName = ctx.u.name;
      return R(`🐾🔨 Leading pedigree lot #${lot.id} (${lot.beast.name}, gen ${lot.beast.gen}, pedigree ${lot.pedigree}) at ${amount} stones, escrowed. Seller closes: .petorigin auction close ${lot.id}`,
        ['.petorigin auction']);
    }
    if (action === 'close') {
      const lot = w.pedigreeAuctions.find(x => x.id === parseInt(ctx.args[argAt]));
      if (!lot || lot.seller !== ctx.from) return R('Only the seller closes a pedigree auction lot.');
      w.pedigreeAuctions = w.pedigreeAuctions.filter(x => x !== lot);
      if (!lot.bidder) {
        n.offspring.push(lot.beast); syncOffspring(j, n);
        return R(`🐾 Pedigree lot #${lot.id} unsold — ${lot.beast.name} returns to your side (power ${lot.beast.power}). The bloodline waits for a richer dawn.`);
      }
      const net = Math.round(lot.bid * 0.9);
      j.stones += net; n.fame += 6;
      const buyer = ctx.peace.db.users[lot.bidder];
      if (buyer) {
        const bn = ensureNovel(buyer);
        bn.offspring.push(lot.beast); syncOffspring(ensureJ(buyer), bn);
        if (lot.beast.gen >= 6) bn.originBeasts++;
      }
      w.chronicle2.unshift(`🐾🔨 ${lot.beast.name} auctioned to ${lot.bidderName} for ${lot.bid} stones`);
      return R(`🐾🔨🏆 *PEDIGREE AUCTION SOLD — ${lot.beast.name} (gen ${lot.beast.gen}, pedigree ${lot.pedigree}) to ${lot.bidderName} for ${lot.bid} stones.* You net ${net} (10% house fee), fame +6; the beast fights beside its new bloodline now.`,
        ['.petorigin auction', '.petbreed']);
    }
    return R(`🐾🔨 *PEDIGREE AUCTIONS* — reserve floor = pedigree/4, 10% increments, 10% house fee · you hold ${j.stones} stones\n` +
      (w.pedigreeAuctions.length
        ? w.pedigreeAuctions.map(l => `#${l.id} ${l.beast.name} — ${l.beast.form} · gen ${l.beast.gen} · power ${l.beast.power} · pedigree ${l.pedigree} · ${l.bidder ? `leading ${l.bidderName} at ${l.bid}` : `reserve ${l.reserve}`} stones · seller ${l.sellerName}`).join('\n')
        : 'No pedigree lots standing. Origin blood lists first and hammers the dawn.') +
      `\nList yours: .petorigin auction list <reserveStones> [offspring#] · bid: .petorigin auction bid <lot> <stones> · close: .petorigin auction close <lot>`,
      ['.petorigin auction list 1000', '.petprimordial pedigree']);
  }
  const gen5 = n.offspring.filter(o => o.gen === 5).length;
  return R(`🐾🌌👑 *ORIGIN BEASTS / PEDIGREE AUCTIONS* — beast crystals ${n.beastCrystals} · gen5 primordial ${gen5} (fusion needs 2 + 40 crystals) · origin beasts bred ${n.originBeasts}\n` +
    (n.offspring.length
      ? n.offspring.map((o, i) => `${i + 1}. ${o.name} — ${o.form} · gen ${o.gen} · power ${o.power} · pedigree ${pedigreeValue(o)} · auction floor ${pedigreeAuctionFloor(o)}`).join('\n')
      : 'No offspring. The line starts at .petbreed breed <name>.') +
    `\nFuse origin: .petorigin fuse <name> · pedigree auctions: .petorigin auction`,
    ['.petorigin fuse Origin', '.petorigin auction', '.petprimordial']);
}, ['originbeast', 'pedigreeauction']);

// ── Bounty hunter guilds + insurance fraud investigations ────────────────
cmd('hunterguild', 'Bounty hunter guilds + heart-insurance fraud investigations', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'join') {
    if (n.hunterGuild)
      return R(`🎯 Already of the Bounty Hunter Guild (${hunterRankFor(n.hunterPts)}, standing ${n.hunterPts}). Contracts: .hunterguild contract <bounty#>`);
    if (n.bountiesClaimed < 1 && gradeIdx(n.guildTag) < gradeIdx('A'))
      return R(`🎯🔒 The Hunter Guild takes proven heads: claim a bounty first (.vendettaboard claim <#>; claimed ${n.bountiesClaimed}) or hold an A+ guild tag (yours ${n.guildTag || 'unassessed'}).`);
    n.hunterGuild = true; n.fame += 3;
    return R(`🎯✨ *Joined the Bounty Hunter Guild* — ${hunterRankFor(n.hunterPts)}, fame +3. Guild contracts on standing bounties pay 95% and bank standing: .hunterguild contract <bounty#> · the guild also investigates insurance fraud: .hunterguild investigate @user`,
      ['.hunterguild', '.vendettaboard']);
  }
  if (sub === 'contract') {
    if (!n.hunterGuild) return R('🎯 Guild contracts are for guild hunters. Join: .hunterguild join (a claimed bounty or A+ tag)');
    const bounty = w.bounties.find(x => x.id === parseInt(ctx.args[1]));
    if (!bounty) return R('Usage: .hunterguild contract <bounty#> — board: .vendettaboard');
    if (bounty.poster === ctx.from || bounty.target === ctx.from)
      return R('🎯 You cannot contract your own bounty or your own head. The guild has standards, barely.');
    if (bounty.contractHunter && bounty.contractHunter !== ctx.from)
      return R(`🎯 Bounty #${bounty.id} is already contracted to ${bounty.contractHunterName}. Guild law: one hunter per head. Pick another: .vendettaboard`);
    bounty.contractHunter = ctx.from; bounty.contractHunterName = ctx.u.name;
    return R(`🎯📜 *GUILD CONTRACT — bounty #${bounty.id} (${bounty.stones} stones on ${bounty.targetName}) is yours, ${ctx.u.name}.* Claim it by body duel: .vendettaboard claim ${bounty.id} — contracted payout 95% + hunter standing +10. Guild standing ${w.hunterGuild.pts}, contracts done ${w.hunterGuild.contractsDone}.`,
      ['.vendettaboard claim ' + bounty.id, '.vendettaboard']);
  }
  if (sub === 'investigate' || sub === 'fraud') {
    if (!n.hunterGuild) return R('🎯 Fraud investigations are guild work. Join: .hunterguild join');
    const target = ctx.mentions[0] ? ctx.peace.db.users[ctx.mentions[0]] : null;
    if (!target) return R('Usage: .hunterguild investigate @user — repeat insurance payouts under a live policy prove fraud');
    if (ctx.mentions[0] === ctx.from) return R('🎯 Investigating yourself is just confession with paperwork. Name a suspect.');
    const tj = ensureJ(target), tn = ensureNovel(target);
    if (!spendEnergy(j, 15)) return R(`⚡ Need 15 energy (have ${j.energy}).`);
    n.fraudInvestigations++;
    const evidence = fraudEvidence(tn);
    if (evidence < FRAUD_THRESHOLD) {
      tn.fame += 2;
      return R(`🎯🔍 *INVESTIGATION CLOSED — ${target.name} is clean* (evidence ${evidence}/${FRAUD_THRESHOLD}: payouts ${tn.insurancePayouts}, policy ${tn.heartInsurance ? 'live' : 'none'}). Their fame +2 for enduring the audit. Fraud is repeat payouts under a fresh policy — watch the board: .vendettaboard`,
        ['.hunterguild', '.vendettaboard']);
    }
    const cover = tn.heartInsurance?.cover || 500;
    const fine = Math.min(tj.stones, Math.ceil(cover / 2));
    tj.stones -= fine; j.stones += fine;
    tn.heartInsurance = null;
    tn.fame = Math.max(0, tn.fame - 10);
    n.hunterPts += 15; w.hunterGuild.pts += 15; n.fame += 6;
    w.chronicle2.unshift(`🎯🔍 ${ctx.u.name} exposed ${target.name}'s insurance fraud`);
    return R(`🎯🔍🏆 *INSURANCE FRAUD PROVEN — ${target.name}* (evidence ${evidence}/${FRAUD_THRESHOLD}: ${tn.insurancePayouts} payouts, re-insured under a live policy). Policy voided, fine ${fine} stones to you, their fame -10; your hunter standing +15 (${hunterRankFor(n.hunterPts)}), fame +6. The guild insures honesty by hunting its opposite.`,
      ['.hunterguild', '.vendettaboard insure 500']);
  }
  return R(`🎯 *BOUNTY HUNTER GUILD* — ${n.hunterGuild ? `${hunterRankFor(n.hunterPts)} · standing ${n.hunterPts}` : 'not a member (.hunterguild join)'} · guild standing ${w.hunterGuild.pts} · contracts done ${w.hunterGuild.contractsDone} · your investigations ${n.fraudInvestigations}\n` +
    (w.bounties.length
      ? w.bounties.map(b => `#${b.id} ${b.stones} stones on *${b.targetName}*${b.contractHunter ? ` · contracted to ${b.contractHunterName}` : ' · open contract'}`).join('\n')
      : 'No bounties standing to contract. Post one: .vendettaboard post @user <stones>') +
    `\nJoin (claimed bounty or A+ tag): .hunterguild join · contract a bounty (95% payout): .hunterguild contract <#> · claim: .vendettaboard claim <#>\nInvestigate insurance fraud: .hunterguild investigate @user (evidence: repeat payouts + live policy)`,
    ['.hunterguild join', '.vendettaboard']);
}, ['bountyguild', 'fraudcase']);

// ── Heir-faction wars + memory forgeries ─────────────────────────────────
cmd('heirwar', 'Heir-faction wars + past-life memory forgeries', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'forge') {
    const price = parseInt(ctx.args[1]) || 0;
    if (price < 50) return R('Usage: .heirwar forge <stones≥50> — list a forged past-life fragment on the memory market');
    if (!n.heirFaction && !n.pastLife.fragments)
      return R('🕊️🎭 Forgers need a succession camp or a real fragment to copy. Join: .heirfaction join true|rival · remember: .pastlife remember');
    if (j.mats.herbs < 5) return R(`Forging a memory burns 5 herbs for the ink (have ${j.mats.herbs}).`);
    if (!spendEnergy(j, 15)) return R(`⚡ Need 15 energy (have ${j.energy}).`);
    j.mats.herbs -= 5;
    const quality = forgeryQuality(ctx.u, n);
    const lot = { id: w.seq++, seller: ctx.from, sellerName: ctx.u.name,
      price, gen: n.generation, forged: true, quality, at: Date.now() };
    w.memoryLots.push(lot); n.memoryForgeries++;
    return R(`🕊️🎭 *MEMORY FORGED — lot #${lot.id}* listed on the memory market at ${price} stones (forgery quality ${quality}; a buyer's memory guard above that exposes it: fame -10). Weak guards buy the lie whole. Market: .heirfaction memory`,
      ['.heirfaction memory', '.heirwar']);
  }
  if (sub === 'declare' || sub === 'open') {
    if (!n.heirFaction)
      return R('👑🌑 Faction wars are succession-camp business. Join: .heirfaction join true|rival');
    // Wave 8 heir-war treaties (.heirpact treaty): peace bars declaring.
    if (w.heirTreaty && w.heirTreaty.until > Date.now()) {
      // Wave 9 treaty enforcement (.treatylaw enforce): declaring under
      // a signed peace is a recorded breach the other camp enforces.
      if (!w.treatyBreaches.some(b => b.by === ctx.from && !b.enforced))
        w.treatyBreaches.push({ camp: n.heirFaction, by: ctx.from,
          byName: ctx.u.name, at: Date.now(), enforced: false });
      return R(`👑🌑🕊️ A heir-war treaty holds until ${new Date(w.heirTreaty.until).toDateString()} (${w.heirTreaty.trueName} × ${w.heirTreaty.rivalName}) — no camp declares war under a signed peace. Break it is not a verb here; out-contribute them: .heirfaction contribute <legacy>. ⚖️ Breach recorded — the other camp enforces it: .treatylaw enforce`);
    }
    if (w.heirWar)
      return R(`👑🌑⚔️ A heir-faction war already rages (true ${w.heirWar.true} vs rival ${w.heirWar.rival}, first to ${HEIR_WAR_TARGET}). Strike: .heirwar strike`);
    w.heirWar = { true: 0, rival: 0, strikes: {}, openedBy: ctx.from, at: Date.now() };
    w.chronicle2.unshift(`👑🌑 Heir-faction war declared by ${ctx.u.name}`);
    return R(`👑🌑⚔️ *HEIR-FACTION WAR DECLARED — True-Heir Court vs Rival-Heir Court!* First camp to ${HEIR_WAR_TARGET} war points takes the succession ground. Camp members strike: .heirwar strike (body + contribution; gear stays home). Winner camp banks heir-faction standing; the striker who ends it takes legacy.`,
      ['.heirwar strike', '.heirfaction']);
  }
  if (sub === 'strike') {
    if (!n.heirFaction) return R('👑 Join a succession camp first: .heirfaction join true|rival');
    if (!w.heirWar) return R('👑🌑 No heir-faction war raging. Declare one: .heirwar declare');
    if (!spendEnergy(j, 20)) return R(`⚡ Need 20 energy (have ${j.energy}).`);
    const camp = n.heirFaction, other = camp === 'true' ? 'rival' : 'true';
    const points = Math.round((bodyPower(ctx.u) / 10 + n.heirFactionPts * 2
      + w.heirFactions[camp].pts / 2 + 20) * (0.9 + ctx.peace.rng() * 0.2));
    w.heirWar[camp] += points;
    w.heirWar.strikes[ctx.from] = (w.heirWar.strikes[ctx.from] || 0) + points;
    if (w.heirWar[camp] < HEIR_WAR_TARGET)
      return R(`${HEIR_FACTIONS[camp][0]}⚔️ You strike for the ${HEIR_FACTIONS[camp][1]}: *+${points} war points* (true ${w.heirWar.true} vs rival ${w.heirWar.rival}, first to ${HEIR_WAR_TARGET}). Camp contribution and body decide — bank both: .heirfaction contribute <legacy>`,
        ['.heirwar strike', '.heirfaction contribute 5']);
    const finalScore = { true: w.heirWar.true, rival: w.heirWar.rival };
    w.heirWar = null;
    w.heirFactions[camp].pts += 20; w.heirFactions[camp].wins++;
    n.heirWars++; n.legacyPts += 5; n.fame += 8; n.heirFactionPts += 5;
    w.chronicle2.unshift(`👑🌑 ${HEIR_FACTIONS[camp][1]} won the heir-faction war`);
    return R(`${HEIR_FACTIONS[camp][0]}🏆👑 *HEIR-FACTION WAR WON — the ${HEIR_FACTIONS[camp][1]} takes the succession ground* (true ${finalScore.true} vs rival ${finalScore.rival})! Your closing strike +${points}: legacy +5 (${n.legacyPts}), fame +8, camp standing +20. The ${HEIR_FACTIONS[other][1]} remembers. Succession: .reincarnate · rival: .rivalheir`,
      ['.heirfaction', '.reincarnate']);
  }
  return R(`👑🌑⚔️ *HEIR-FACTION WARS / MEMORY FORGERIES* — camp ${n.heirFaction ? `${HEIR_FACTIONS[n.heirFaction][0]} ${HEIR_FACTIONS[n.heirFaction][1]} (your contribution ${n.heirFactionPts})` : 'none (.heirfaction join true|rival)'} · wars won by you ${n.heirWars} · forgeries listed ${n.memoryForgeries}\n` +
    (w.heirWar
      ? `⚔️ WAR LIVE: true ${w.heirWar.true} vs rival ${w.heirWar.rival} (first to ${HEIR_WAR_TARGET}) — strike: .heirwar strike\n`
      : 'No war raging. Declare: .heirwar declare\n') +
    Object.entries(HEIR_FACTIONS).map(([id, [icon, label]]) =>
      `${icon} ${label}: camp ${w.heirFactions[id].pts} pts · ${w.heirFactions[id].wins} wins`).join('\n') +
    `\nDeclare: .heirwar declare · strike: .heirwar strike (20 energy)\nForge a memory fragment onto the market (5 herbs, quality = mind): .heirwar forge <stones> — strong guards expose it (.heirfaction memory buy)`,
    ['.heirwar declare', '.heirfaction', '.heirfaction memory']);
}, ['heirfactionwar', 'memoryforgery']);


// ── Wave 8: regalia, ban-phase, tax brackets, racing, suits, source ────
// Coronation regalia/sect-heir decrees/arbitration appeals, draft
// ban-phase ultimates/curse-breaking rites, budget tax brackets/crisis
// regencies, mount racing/servant households, patent infringement
// suits/poison vaccines, gen7 source beasts/origin stud syndicates,
// hunter guild ranks/bounty insurance bonds, heir-war treaties/memory
// authentication guilds. All composed into wave 1–7 state: regalia is
// heir power, decrees move stipend/tribute/duels, appeals re-open panel
// rulings, bans pick the ultimate, rites stop curse bites, brackets
// price the tax levy, regents govern crises, households train the
// servant list, unlicensed brews are suit evidence, vaccines deepen
// poison resistance, syndicates split stud fees, ranks/bonds settle in
// bounty claim, treaties bar war declarations, stamps pay legacy.
// VIP dormant, gear combat-only (races/duels/raids grade the body),
// body levels.

// ── Coronation regalia / sect-heir decrees / arbitration appeals ─────────
cmd('sectregalia', 'Coronation regalia, sect-heir decrees + arbitration appeals', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'forge' || sub === 'claim') {
    const id = (ctx.args[1] || '').toLowerCase(), piece = REGALIA[id];
    if (!piece) return R('Usage: .sectregalia forge <' + Object.keys(REGALIA).join('|') + '> — crowned Sect Heirs only');
    if (!n.crownedHeir || n.immortalSect.rank < 4)
      return R('👑 Regalia is forged for a crowned Sect Heir. Win the tournament and take the crown: .heirtourney crown');
    if (n.regalia.includes(id))
      return R(`${piece[0]} The *${piece[1]}* already rests on you (regalia power ${regaliaPower(n)}). Forge the next piece: .sectregalia`);
    if (j.stones < piece[2])
      return R(`Forging the ${piece[1]} costs ${piece[2]} stones (you hold ${j.stones}).`);
    j.stones -= piece[2]; n.regalia.push(id); n.fame += 6;
    recordProvenance(n, id, ctx.u.name); // wave 12 provenance
    w.chronicle2.unshift(`👑 ${ctx.u.name} forged the ${piece[1]}`);
    return R(`👑✨ *REGALIA FORGED — the ${piece[1]}* rests on Sect Heir ${ctx.u.name} of the ${IMMORTAL_SECTS[n.immortalSect.id].name}! Heir power +${piece[3]} (regalia ${regaliaPower(n)}, heir power ${heirDuelPower(ctx.u, n)} — duels and tournaments grade it, gear stays home), fame +6. Pieces ${n.regalia.length}/${Object.keys(REGALIA).length}. Decree for your sect: .sectregalia decree <${Object.keys(SECT_DECREES).join('|')}>`,
      ['.sectregalia', '.heirduel']);
  }
  if (sub === 'decree' || sub === 'issue') {
    const id = (ctx.args[1] || '').toLowerCase(), d = SECT_DECREES[id];
    if (!n.crownedHeir || n.immortalSect.rank < 4)
      return R('👑📜 Sect-heir decrees are issued by a crowned Sect Heir: .heirtourney crown');
    if (!d) return R('Usage: .sectregalia decree <' + Object.keys(SECT_DECREES).join('|') + '>\n' +
      Object.entries(SECT_DECREES).map(([k, [icon, label, desc]]) => `${icon} ${k} — ${label}: ${desc}`).join('\n'));
    const live = sectDecreeActive(w, n.immortalSect.id);
    if (live) return R(`👑📜 ${SECT_DECREES[live.id][1]} already governs the ${IMMORTAL_SECTS[n.immortalSect.id].name} until ${new Date(live.until).toDateString()} (issued by ${live.byName}). One decree, one heir.`);
    if (n.immortalSect.merit < 30)
      return R(`Issuing a sect decree spends 30 native merit (you hold ${n.immortalSect.merit}). Tribute: .immortalsect tribute stones 30`);
    n.immortalSect.merit -= 30; n.sectDecreesIssued++;
    w.sectDecrees[n.immortalSect.id] = { id, by: ctx.from, byName: ctx.u.name, until: Date.now() + 3 * DAY };
    w.chronicle2.unshift(`👑📜 ${ctx.u.name} decreed ${d[1]} for the ${IMMORTAL_SECTS[n.immortalSect.id].name}`);
    return R(`👑📜✨ *${d[0]} ${d[1].toUpperCase()} — the ${IMMORTAL_SECTS[n.immortalSect.id].name}, three days.* ${d[2]}. Spent 30 native merit (left ${n.immortalSect.merit}). Every disciple of the sect feels it in stipend, tribute and duels.`,
      ['.sectregalia', '.immortalsect stipend']);
  }
  if (sub === 'appeal') {
    const action = (ctx.args[1] || '').toLowerCase();
    if (action === 'vote') {
      const lotId = parseInt(ctx.args[2]), side = (ctx.args[3] || '').toLowerCase();
      const appeal = w.appeals[lotId];
      if (!appeal) return R('👑⚖️ No appeal stands on that lot. The ruling loser appeals: .sectregalia appeal <lot>');
      if (appeal.appellant === ctx.from || appeal.winner === ctx.from)
        return R('👑⚖️ Parties do not vote on their own appeal. Three fresh neutrals decide.');
      if (!['appellant', 'uphold'].includes(side))
        return R(`Usage: .sectregalia appeal vote ${lotId} appellant|uphold (${appeal.appellantName} appeals, ${appeal.winnerName} holds the ruling)`);
      if (!n.immortalSect.id && citizenTier(n.citizen.lifetime) < 1)
        return R('👑⚖️ Appeal jurors are native-sect heirs or Resident+ citizens, same as panelists.');
      if (appeal.votes[ctx.from]) return R(`👑⚖️ Already voted on appeal #${lotId}.`);
      appeal.votes[ctx.from] = side;
      const votes = Object.values(appeal.votes);
      if (votes.length < APPEAL_PANEL)
        return R(`🗳️⚖️ Appeal vote recorded (${side}) on lot #${lotId}: ${votes.length}/${APPEAL_PANEL}. Fresh neutrals: .sectregalia appeal vote ${lotId} appellant|uphold`,
          ['.sectregalia appeal vote ' + lotId + ' appellant']);
      delete w.appeals[lotId]; delete w.arbitrationRulings[lotId];
      // Wave 9 appeal precedent law (.heirset precedent): every appeal
      // outcome becomes precedent; overturns discount future bonds.
      const overturned = votes.filter(v => v === 'appellant').length > APPEAL_PANEL / 2;
      w.precedents.push({ lot: lotId, outcome: overturned ? 'overturned' : 'upheld',
        appellant: appeal.appellant, // wave 14 citation royalties
        appellantName: appeal.appellantName, winnerName: appeal.winnerName,
        chain: appeal.citationChain || 0, citations: 0, at: Date.now() }); // wave 11 chain
      // Wave 12 chain-of-appeals (.precedentdissent): the appeal
      // outcome stands recorded so its loser may chain one further
      // appeal at double bond.
      w.appealOutcomes[lotId] = { lot: lotId,
        appellant: appeal.appellant, appellantName: appeal.appellantName,
        winner: appeal.winner, winnerName: appeal.winnerName,
        outcome: overturned ? 'overturned' : 'upheld',
        outcomeWinner: overturned ? appeal.appellant : appeal.winner,
        outcomeWinnerName: overturned ? appeal.appellantName : appeal.winnerName,
        outcomeLoser: overturned ? appeal.winner : appeal.appellant,
        outcomeLoserName: overturned ? appeal.winnerName : appeal.appellantName,
        bond: appeal.bond, chain: appeal.citationChain || 0,
        level: 1, at: Date.now() };
      const appellant = ctx.peace.db.users[appeal.appellant];
      const winner = ctx.peace.db.users[appeal.winner];
      if (overturned) {
        const pay = winner ? Math.min(ensureJ(winner).stones, appeal.bond) : 0;
        if (winner) ensureJ(winner).stones -= pay;
        if (appellant) { ensureJ(appellant).stones += appeal.bond + pay; ensureNovel(appellant).fame += 4; }
        w.chronicle2.unshift(`👑⚖️ Appeal overturned the lot #${lotId} ruling for ${appeal.appellantName}`);
        return R(`👑⚖️🏆 *APPEAL OVERTURNED — ${appeal.appellantName} wins lot #${lotId} on appeal* (${votes.filter(v => v === 'appellant').length}/${APPEAL_PANEL} fresh neutrals). Appeal bond ${appeal.bond} returned + ${pay} compensation from ${appeal.winnerName}, fame +4. The first panel ruled; the second panel ruled last.`,
          ['.sectregalia', '.heirtourney']);
      }
      if (winner) { ensureJ(winner).stones += appeal.bond; ensureNovel(winner).fame += 2; }
      w.chronicle2.unshift(`👑⚖️ Appeal upheld the lot #${lotId} ruling for ${appeal.winnerName}`);
      return R(`👑⚖️ *APPEAL UPHELD — the lot #${lotId} ruling for ${appeal.winnerName} stands* (${votes.filter(v => v === 'uphold').length}/${APPEAL_PANEL} uphold). ${appeal.appellantName}'s appeal bond ${appeal.bond} forfeits to ${appeal.winnerName}. Two panels, one answer.`,
        ['.sectregalia', '.heirtourney']);
    }
    const lotId = parseInt(ctx.args[1]);
    const ruling = w.arbitrationRulings[lotId];
    if (!ruling)
      return R('Usage: .sectregalia appeal <sealedLot#> — only a panel ruling (.heirtourney panel) can be appealed, by its loser');
    if (ruling.loser !== ctx.from)
      return R(`👑⚖️ Lot #${lotId} was ruled for ${ruling.winnerName}; only the loser (${ruling.loserName}) appeals it.`);
    if (w.appeals[lotId]) return R(`👑⚖️ An appeal already stands on lot #${lotId}. Neutrals vote: .sectregalia appeal vote ${lotId} appellant|uphold`);
    // Wave 9 precedent law discounts; wave 10 citations surcharge;
    // wave 11 deep citation chains surcharge further (.precedentchain).
    const bond = Math.max(25, precedentBond(appealBond(ruling.bond), w.precedents)
      + citationSurcharge(ruling.citations)
      + citationChainSurcharge(ruling.citationChain)
      - dissentBondDiscount(ruling)); // wave 12 dissent opinions
    if (j.stones < bond)
      return R(`Appealing lot #${lotId} bonds ${bond} stones (twice the escrow bond; you hold ${j.stones}).`);
    j.stones -= bond; n.appeals++;
    w.appeals[lotId] = { lot: lotId, appellant: ctx.from, appellantName: ctx.u.name,
      winner: ruling.winner, winnerName: ruling.winnerName, bond, votes: {},
      citationChain: ruling.citationChain || 0, at: Date.now() };
    return R(`👑⚖️📜 *ARBITRATION APPEAL FILED — ${ctx.u.name} appeals the lot #${lotId} ruling* (panel ruled for ${ruling.winnerName}; appeal bond ${bond} escrowed). Three fresh neutrals decide: .sectregalia appeal vote ${lotId} appellant|uphold. Overturn returns the bond + equal compensation; uphold forfeits it.`,
      ['.sectregalia appeal vote ' + lotId + ' appellant', '.heirtourney']);
  }
  const decree = n.immortalSect.id ? sectDecreeActive(w, n.immortalSect.id) : null;
  const rulings = Object.values(w.arbitrationRulings);
  return R(`👑 *CORONATION REGALIA / SECT-HEIR DECREES / APPEALS* — ${n.crownedHeir ? `Sect Heir of the ${IMMORTAL_SECTS[n.immortalSect.id].name}` : 'not crowned (.heirtourney crown)'} · regalia ${n.regalia.map(id => REGALIA[id][1]).join(' · ') || 'none'} (power ${regaliaPower(n)}, heir power ${n.immortalSect.id ? heirDuelPower(ctx.u, n) : '—'}) · decrees issued ${n.sectDecreesIssued} · appeals filed ${n.appeals}\n` +
    Object.entries(REGALIA).map(([id, [icon, label, cost, power]]) =>
      `${icon} ${id} — ${label} · ${cost} stones · heir power +${power}${n.regalia.includes(id) ? ' ✅ worn' : ''}`).join('\n') + '\n' +
    (decree ? `📜 Sect decree live: ${SECT_DECREES[decree.id][1]} until ${new Date(decree.until).toDateString()} (by ${decree.byName})\n` : '') +
    (rulings.length ? rulings.map(r => `⚖️ Lot #${r.lot} ruled for ${r.winnerName} over ${r.loserName} (bond ${r.bond}) — loser appeals: .sectregalia appeal ${r.lot}`).join('\n') + '\n' : '') +
    `Forge (crowned heir): .sectregalia forge <piece> · decree (30 merit, 3 days): .sectregalia decree <${Object.keys(SECT_DECREES).join('|')}>\nAppeal a panel ruling (loser, 2× bond): .sectregalia appeal <lot> · neutrals: .sectregalia appeal vote <lot> appellant|uphold`,
    ['.sectregalia forge crown', '.heirtourney crown', '.heirduel']);
}, ['regalia', 'sectdecree', 'arbitrationappeal']);

// ── Draft ban-phase ultimates + curse-breaking rites ─────────────────────
cmd('raidbanphase', 'Raid draft ban-phase ultimates + curse-breaking rites', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const raid = w.guildRaid;
  if (sub === 'ban') {
    if (!raid) return R('🏷️🚫 No raid open. S-tag leader: .guildraid open, then draft: .raiddraft open');
    if (!raid.draft || raid.draft.sealed)
      return R('🏷️🚫 Ultimate bans land in the draft ban phase — after .raiddraft open, before the curse seals. The general does not renegotiate a sealed draft.');
    if (raid.party[ctx.from] === undefined) return R('🏷️🚫 Only party members ban ultimates. Join: .guildraid join');
    const id = (ctx.args[1] || '').toLowerCase(), ult = RAID_ULTIMATES[id];
    if (!ult) return R('Usage: .raidbanphase ban <' + Object.keys(RAID_ULTIMATES).join('|') + '>\n' +
      Object.entries(RAID_ULTIMATES).map(([k, [icon, label, syn]]) => `${icon} ${k} — ${label} (${syn} synergy)`).join('\n'));
    raid.bannedUltimates ??= [];
    if (raid.bannedUltimates.includes(id))
      return R(`🏷️🚫 ${ult[1]} is already banned this draft (${raid.bannedUltimates.join(', ')}).`);
    if (raid.bannedUltimates.length >= 2)
      return R('🏷️🚫 Two ultimates banned is the ban phase limit — one ultimate must remain possible.');
    raid.bannedUltimates.push(id);
    return R(`🏷️🚫 *ULTIMATE BANNED — ${ult[0]} ${ult[1]}* struck from the draft by ${ctx.u.name} (banned: ${raid.bannedUltimates.join(', ')}). Synergy charge will answer with the next live ultimate (.raiddraft ultimate composes the ban). Draft on: .raiddraft pick|ban <affix>`,
      ['.raiddraft', '.raidbanphase']);
  }
  if (sub === 'rite' || sub === 'break') {
    if (!raid) return R('🏷️🕯️ No raid open, no curse to break. .guildraid open');
    if (!raid.draft?.curse) return R('🏷️🕯️ No curse is sealed on this raid. Draft one first: .raiddraft open → pick/ban/pick → curse');
    if (raid.curseBroken) return R(`🏷️🕯️ The ${RAID_CURSES[raid.draft.curse][1]} is already broken — its bite is gone, the pool it fattened stays. Strike: .guildraid strike`);
    if (raid.party[ctx.from] === undefined) return R('🏷️🕯️ Only party members perform the curse-breaking rite. Join: .guildraid join');
    raid.curseRite ??= {};
    if (raid.curseRite[ctx.from])
      return R(`🏷️🕯️ Your rite already stands (${Object.keys(raid.curseRite).length}/${CURSE_RITE_MEMBERS}). Another party member must answer: .raidbanphase rite`);
    if (n.beastCrystals < CURSE_RITE_CRYSTALS)
      return R(`The curse-breaking rite burns ${CURSE_RITE_CRYSTALS} beast crystals (have ${n.beastCrystals}). Hunt: .beastcrystal hunt`);
    if (!spendEnergy(j, 15)) return R(`⚡ Need 15 energy for the rite (have ${j.energy}).`);
    n.beastCrystals -= CURSE_RITE_CRYSTALS;
    raid.curseRite[ctx.from] = ctx.u.name; n.curseRites++;
    const done = Object.keys(raid.curseRite).length;
    if (done < CURSE_RITE_MEMBERS)
      return R(`🏷️🕯️ *CURSE-BREAKING RITE BEGUN — ${ctx.u.name}* burns ${CURSE_RITE_CRYSTALS} crystals against the ${RAID_CURSES[raid.draft.curse][1]} (${done}/${CURSE_RITE_MEMBERS}). One more party member completes it: .raidbanphase rite`,
        ['.raidbanphase rite', '.guildraid strike']);
    raid.curseBroken = true;
    for (const id of Object.keys(raid.curseRite)) {
      const pu = ctx.peace.db.users[id];
      if (pu) ensureNovel(pu).fame += 4;
    }
    w.chronicle2.unshift(`🏷️🕯️ The ${RAID_CURSES[raid.draft.curse][1]} was broken by rite`);
    return R(`🏷️🕯️✨ *CURSE BROKEN — the ${RAID_CURSES[raid.draft.curse][1]} shatters!* ${Object.values(raid.curseRite).join(' and ')} burned the rite whole: the curse's bite stops on every strike (.guildraid strike), the pool it fattened (${fmt(raid.pool)}) stays, rite performers fame +4. Drafted affixes still stand — break the boss next.`,
      ['.guildraid strike', '.raiddraft ultimate']);
  }
  return R(`🏷️🚫🕯️ *BAN-PHASE ULTIMATES / CURSE-BREAKING RITES* — your rites ${n.curseRites} · ultimates ${n.raidUltimates}\n` +
    Object.entries(RAID_ULTIMATES).map(([id, [icon, label, syn]]) =>
      `${icon} ${id} — ${label} (${syn} synergy)${raid?.bannedUltimates?.includes(id) ? ' 🚫 BANNED' : ''}`).join('\n') + '\n' +
    (raid
      ? `Raid: boss ${raid.hp}/${raid.maxHp} HP · draft ${raid.draft ? `stage ${raid.draft.stage}, curse ${raid.draft.curse || 'unsealed'}${raid.curseBroken ? ' 🕯️ BROKEN' : ''}` : 'not open (.raiddraft open)'} · banned ultimates ${(raid.bannedUltimates || []).join(', ') || 'none'} · rite ${Object.keys(raid.curseRite || {}).length}/${CURSE_RITE_MEMBERS}\n`
      : 'No raid open (.guildraid open).\n') +
    `Ban an ultimate in the draft ban phase (party, max 2): .raidbanphase ban <id>\nBreak a sealed curse (${CURSE_RITE_MEMBERS} party members × ${CURSE_RITE_CRYSTALS} crystals): .raidbanphase rite`,
    ['.raidbanphase ban trinitynova', '.raiddraft', '.guildraid']);
}, ['banphase', 'cursebreak']);

// ── Budget tax brackets + crisis regencies ───────────────────────────────
cmd('mayortax', 'Treasury tax brackets + mayor crisis regencies', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region;
  const town = (w.mayors[region] ??= { mayor: null, mayorName: null, termAt: 0, election: null, salaryAt: 0 });
  const treasury = (w.treasuries[region] ??= { balance: 0, ledger: [] });
  const schedule = w.taxSchedules[region] || 'progressive';
  if (sub === 'set' || sub === 'schedule') {
    const id = (ctx.args[1] || '').toLowerCase();
    if (town.mayor !== ctx.from && !regentGoverns(w, region, town, ctx.from))
      return R(`🏛️🧾 Only the mayor${town.mayor ? ` (${town.mayorName})` : ''} — or the crisis regent — sets the tax schedule. Citizens read the brackets: .mayortax`);
    if (!['progressive', 'flat'].includes(id))
      return R('Usage: .mayortax set progressive|flat — progressive brackets by citizen tier, flat is 5% for everyone');
    w.taxSchedules[region] = id;
    treasury.ledger.unshift(`🧾 Tax schedule set to ${id} by ${ctx.u.name}`);
    return R(`🏛️🧾 *TAX SCHEDULE SET — ${id} in ${REGIONS[region].name}.* ${id === 'flat'
      ? 'Every stipend claim under a tax decree levies 5% to the treasury.'
      : `Brackets by citizen tier: ${CITIZEN_TIERS.map(([label], i) => `${label} ${Math.round(TAX_BRACKETS[i] * 100)}%`).join(' · ')}.`} Issue the tax decree to collect: .decree issue tax · claims compose it: .settlement claim`,
      ['.decree issue tax', '.mayortax']);
  }
  if (sub === 'regent' || sub === 'appoint') {
    const action = sub === 'regent' ? (ctx.args[1] || '').toLowerCase() : 'appoint';
    if (action === 'appoint') {
      if (town.mayor !== ctx.from)
        return R(`🏛️👑 Only the mayor appoints a crisis regent${town.mayor ? ` (${town.mayorName})` : ' — and there is none'}. The regent governs budgets/decrees while a succession crisis stands.`);
      const target = ctx.mentions[0] ? ctx.peace.db.users[ctx.mentions[0]] : null;
      if (!target) return R('Usage: .mayortax regent appoint @resident — they govern if your term ends in crisis');
      if (ctx.mentions[0] === ctx.from) return R('🏛️👑 A mayor is not their own regent. Name a resident you trust with the treasury.');
      const tn = ensureNovel(target);
      if (citizenTier(tn.citizen.lifetime) < 1)
        return R(`🏛️👑 ${target.name} is a Visitor — regents are Resident+ citizens. They settle first: .settlement serve`);
      // Wave 10 regency term limits (.regentaudit).
      if (regentTermBarred(town, ctx.mentions[0]))
        return R(`🏛️👑 Term limit: ${target.name} served ${REGENT_TERM_LIMIT} consecutive regencies in ${REGIONS[region].name} — another resident stands until a different regent serves (.regentaudit term).`);
      seatRegent(town, ctx.mentions[0], target.name);
      tn.regencies++;
      w.chronicle2.unshift(`🏛️👑 ${target.name} appointed crisis regent of ${REGIONS[region].name}`);
      return R(`🏛️👑✨ *CRISIS REGENT APPOINTED — ${target.name} stands regent of ${REGIONS[region].name}* (named by Mayor ${ctx.u.name}). While a succession crisis stands or the term lies expired, the regent sets/spends budgets (.mayorbudget) and issues decrees (.decree issue) — the town never waits leaderless. The seat itself still resolves by claim/support: .mayorbudget crisis`,
        ['.mayorbudget', '.mayortax']);
    }
    if (action === 'resign') {
      if (town.regent !== ctx.from) return R('🏛️👑 You are not the regent here.');
      town.regent = null; town.regentName = null; town.regentSince = 0;
      return R(`🏛️👑 ${ctx.u.name} lays down the regency of ${REGIONS[region].name}. The mayor names another: .mayortax regent appoint @resident`);
    }
    return R(`🏛️👑 *CRISIS REGENCY — ${REGIONS[region].name}* · mayor ${town.mayor ? `*${town.mayorName}*` : 'none'} · regent ${town.regent ? `*${town.regentName}*${regentGoverns(w, region, town, town.regent) ? ' (GOVERNING — crisis/expired term)' : ' (standing by)'}` : 'none appointed'} · your regencies ${n.regencies}\nMayor appoints: .mayortax regent appoint @resident · regent resigns: .mayortax regent resign\nA governing regent sets/spends budgets (.mayorbudget set|spend) and issues decrees (.decree issue) until succession resolves (.mayorbudget resolve).`,
      ['.mayorbudget crisis', '.mayortax']);
  }
  const tier = citizenTier(n.citizen.lifetime);
  const crisis = w.successionCrises[region];
  return R(`🏛️🧾👑 *TAX BRACKETS / CRISIS REGENCY — ${REGIONS[region].name}* · schedule *${schedule}* · mayor ${town.mayor ? `*${town.mayorName}*` : 'none'} · regent ${town.regent ? `*${town.regentName}*` : 'none'} · treasury ${fmt(treasury.balance)}\n` +
    CITIZEN_TIERS.map(([label, need, pay], i) =>
      `${i === tier ? '👉' : '▫️'} ${label} (${need}+ pts) — levy ${Math.round(taxRateFor(i, schedule) * 100)}% of a ${fmt(pay)} stipend = ${fmt(bracketTax(pay, i, schedule))} to the treasury under a tax decree`).join('\n') + '\n' +
    (crisis ? `👑⚡ Succession crisis standing — ${town.regent ? `Regent ${town.regentName} governs budgets/decrees meanwhile` : 'no regent appointed; the town waits'}. Claim/support/resolve: .mayorbudget claim\n` : '') +
    `Mayor/regent sets schedule: .mayortax set progressive|flat · appoint regent: .mayortax regent appoint @resident\nCollect: .decree issue tax, then every .settlement claim levies its bracket into the treasury.`,
    ['.mayortax set progressive', '.decree issue tax', '.mayorbudget']);
}, ['taxbracket', 'regency']);

// ── Mount racing + servant households ────────────────────────────────────
cmd('mountrace', 'Mount racing + servant households', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const myMount = () => n.offspring.filter(o => o.mount)
    .sort((a, b) => mountRaceSpeed(b, j) - mountRaceSpeed(a, j))[0];
  if (sub === 'challenge') {
    const target = ctx.mentions[0] ? ctx.peace.db.users[ctx.mentions[0]] : null;
    if (!target) return R('Usage: .mountrace challenge @user [stakeStones] — mount vs mount, speed grades the beast + rider');
    if (ctx.mentions[0] === ctx.from) return R('🐎 Racing your own mount proves the saddle, not the speed.');
    const mount = myMount();
    if (!mount) return R('🐎 No mount in your stable. A mutated beast takes saddle form: .mutlineage mount');
    const tn = ensureNovel(target);
    if (!tn.offspring.some(o => o.mount))
      return R(`🐎 ${target.name} keeps no mount. They saddle a mutated beast first: .mutlineage mount`);
    const stake = Math.max(0, parseInt(ctx.args.find(a => /^\d+$/.test(a))) || 0);
    if (j.stones < stake) return R(`Stake escrows ${stake} stones (you hold ${j.stones}).`);
    if (Object.values(w.mountRaces).some(r => r.challenger === ctx.from || r.target === ctx.from))
      return R('🐎 A mount race already waits on you. Accept/decline: .mountrace accept <id>');
    j.stones -= stake;
    const id = w.seq++;
    w.mountRaces[id] = { id, challenger: ctx.from, challengerName: ctx.u.name,
      target: ctx.mentions[0], targetName: target.name, stake, at: Date.now() };
    return R(`🐎🏁 *MOUNT RACE CHALLENGED — ${ctx.u.name}* on ${mount.name} (speed ${mountRaceSpeed(mount, j)}) calls *${target.name}* out${stake ? ` for ${stake} escrowed stones` : ''}. Mount power, mutation and rider agility decide — gear stays in the stable.\n${target.name} answers: .mountrace accept ${id} or .mountrace decline ${id}`,
      ['.mountrace accept ' + id, '.mountrace']);
  }
  if (sub === 'accept' || sub === 'decline') {
    const race = w.mountRaces[parseInt(ctx.args[1])]
      || Object.values(w.mountRaces).find(r => r.target === ctx.from);
    if (!race || race.target !== ctx.from)
      return R('🐎 No mount race waits on you. Challenge a rider: .mountrace challenge @user [stake]');
    delete w.mountRaces[race.id];
    const challenger = ctx.peace.db.users[race.challenger];
    if (sub === 'decline') {
      if (challenger) ensureJ(challenger).stones += race.stake;
      return R(`🐎 ${ctx.u.name} declines the mount race — stake refunded to ${race.challengerName}. The stable keeps its secrets.`);
    }
    const mount = myMount();
    if (!mount) return R('🐎 Your mount is gone. Saddle another: .mutlineage mount');
    if (j.stones < race.stake) return R(`Matching the stake needs ${race.stake} stones (you hold ${j.stones}).`);
    if (!spendEnergy(j, 15)) return R(`⚡ Need 15 energy to race (have ${j.energy}).`);
    j.stones -= race.stake;
    const cj = ensureJ(challenger), cn = ensureNovel(challenger);
    const theirMount = cn.offspring.filter(o => o.mount)
      .sort((a, b) => mountRaceSpeed(b, cj) - mountRaceSpeed(a, cj))[0];
    const mine = Math.round(mountRaceSpeed(mount, j) * (0.9 + ctx.peace.rng() * 0.2));
    const theirs = Math.round(mountRaceSpeed(theirMount, cj) * (0.9 + ctx.peace.rng() * 0.2));
    const iWin = mine > theirs;
    const winner = iWin ? ctx.u : challenger, loser = iWin ? challenger : ctx.u;
    const wn = ensureNovel(winner), ln = ensureNovel(loser);
    const winMount = iWin ? mount : theirMount;
    wn.mountRaces++; ln.mountRaces++; wn.mountRaceWins++;
    wn.fame += 6; winMount.power += 20;
    syncOffspring(ensureJ(winner), wn);
    ensureJ(winner).stones += race.stake * 2;
    w.chronicle2.unshift(`🐎 ${winner.name}'s ${winMount.name} won the mount race`);
    return R(`🐎🏁🏆 *MOUNT RACE ${iWin ? 'WON' : 'LOST'} — ${winner.name}'s ${winMount.name} takes the course* (speed ${iWin ? mine : theirs} vs ${iWin ? theirs : mine}). Winner fame +6, mount power +20 → ${winMount.power}${race.stake ? `, takes ${race.stake * 2} escrowed stones` : ''}. The stable talks about this one.`,
      ['.mountrace', '.mutlineage']);
  }
  if (sub === 'household' || sub === 'found' || sub === 'train') {
    const action = sub === 'household' ? (ctx.args[1] || '').toLowerCase() : sub;
    if (action === 'found') {
      const name = ctx.args.slice(sub === 'household' ? 2 : 1).join(' ') || `${ctx.u.name} Household`;
      if (n.household) return R(`🧎🏠 *${n.household.name}* already stands (Lv${n.household.level}, house power ${householdPower(j)}). Train it: .mountrace household train`);
      const servantForms = n.offspring.filter(o => o.servantForm).length;
      if (!servantForms || j.servants.length < 2)
        return R(`🧎🏠 A servant household needs a servant-form beast (.mutlineage servant) and 2+ servants total (servant-forms ${servantForms}, servants ${j.servants.length}). Hire: .servant hire`);
      if (n.beastCrystals < 6)
        return R(`Founding a household burns 6 beast crystals (have ${n.beastCrystals}).`);
      n.beastCrystals -= 6;
      n.household = { name, level: 1, at: Date.now() };
      n.fame += 6;
      return R(`🧎🏠✨ *SERVANT HOUSEHOLD FOUNDED — ${name}* (Lv1, ${j.servants.length} servants, house power ${householdPower(j)}), fame +6. The house trains as one: .mountrace household train — every servant-form beast and servant grows together.`,
        ['.mountrace household train', '.servant']);
    }
    if (action === 'train') {
      if (!n.household) return R('🧎🏠 No household founded. Found one: .mountrace household found <name>');
      if (n.beastCrystals < 3)
        return R(`Household training burns 3 beast crystals (have ${n.beastCrystals}).`);
      if (!spendEnergy(j, 20)) return R(`⚡ Need 20 energy to drill the house (have ${j.energy}).`);
      n.beastCrystals -= 3;
      n.household.level++; n.householdTrains++;
      // Wave 9 household ranks; wave 10 household marriages ally a
      // spouse house into the training (.stableleague marry).
      const trainGain = householdTrainGain(n.household.rankTier || 0)
        + (n.household.spouse
          ? marriageTrainBonus(n.household.spouse.rankTier || 0)
            // wave 11 marriage dowries (.leaguedivision dowry)
            + dowryTrainBonus(n.household.spouse.dowry || 0) : 0);
      for (const o of n.offspring) if (o.servantForm) o.power += trainGain;
      syncOffspring(j, n);
      for (const s of j.servants) if (!s.offspring) { s.power += 15; s.level = (s.level || 1) + 1; }
      n.fame += 3;
      return R(`🧎🏠💪 *HOUSEHOLD TRAINED — ${n.household.name} Lv${n.household.level}* (house power ${householdPower(j)}). Servant-form beasts +${trainGain} power${n.household.rankTier ? ` (${HOUSEHOLD_RANKS[n.household.rankTier][1]} rank — .stablebreed)` : ''}${n.household.spouse ? ` (💍 married to ${n.household.spouse.houseName} — .stableleague)` : ''}, other servants +15 and a level, fame +3. The whole house fights in every party (.guildraid strike, .vendettaboard claim compose servant power).`,
        ['.mountrace household', '.servant']);
    }
    return R(`🧎🏠 *SERVANT HOUSEHOLD* — ${n.household ? `*${n.household.name}* Lv${n.household.level} · trainings ${n.householdTrains}` : 'not founded'} · servants ${j.servants.length} · house power ${householdPower(j)}\n` +
      (j.servants.length ? j.servants.map(s => `🧎 ${s.name} · power ${s.power}${s.level ? ` · Lv${s.level}` : ''}`).join('\n') + '\n' : '') +
      `Found (servant-form + 2 servants, 6 crystals): .mountrace household found <name> · train the house (3 crystals): .mountrace household train`,
      ['.mountrace household found', '.servant']);
  }
  const mount = myMount();
  const races = Object.values(w.mountRaces);
  return R(`🐎🏁🧎 *MOUNT RACING / SERVANT HOUSEHOLDS* — races ${n.mountRaces} (won ${n.mountRaceWins}) · household ${n.household ? `${n.household.name} Lv${n.household.level}` : 'none'} · house power ${householdPower(j)}\n` +
    (mount ? `Your fastest mount: ${mount.name} (${mount.form}, power ${mount.power}, speed ${mountRaceSpeed(mount, j)})\n` : 'No mount saddled: .mutlineage mount\n') +
    (races.length ? races.map(r => `🐎 #${r.id} ${r.challengerName} → ${r.targetName}${r.stake ? ` · ${r.stake} stones` : ''}`).join('\n') + '\n' : '') +
    `Challenge: .mountrace challenge @user [stake] · accept: .mountrace accept <id>\nHousehold: .mountrace household found <name> · train: .mountrace household train`,
    ['.mountrace challenge', '.mountrace household', '.mutlineage']);
}, ['mountracing', 'servanthousehold']);

// ── Patent infringement suits + poison resistance vaccines ───────────────
cmd('patentsuit', 'Patent infringement suits + poison resistance vaccines', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'sue' || sub === 'file') {
    const target = ctx.mentions[0] ? ctx.peace.db.users[ctx.mentions[0]] : null;
    const name = ctx.args.filter(a => !a.startsWith('@')).slice(1).join(' ').trim();
    const patent = name ? w.patents[name.toLowerCase()]
      : Object.values(w.patents).find(pt => pt.owner === ctx.from);
    if (!target || !patent)
      return R('Usage: .patentsuit sue @user <patent name> — your patent, their unlicensed brews (.antidote brew records them)');
    if (patent.owner !== ctx.from)
      return R(`☠️📜 *${patent.name}* is ${patent.ownerName}'s patent — only the holder sues over it.`);
    if (!patentActive(patent))
      return R(`☠️📜 *${patent.name}* expired ${new Date(patent.expiresAt).toDateString()} — public formula, no infringement to sue over. Renew it: .patentterm renew ${patent.name}`);
    if (ctx.mentions[0] === ctx.from) return R('☠️📜 Suing yourself over your own formula is just accounting.');
    if (Object.values(w.patentSuits).some(s => s.plaintiff === ctx.from || s.defendant === ctx.from))
      return R('☠️📜 A patent suit already waits on you. Answer it: .patentsuit answer <id>');
    if (j.stones < 50) return R(`Filing an infringement suit bonds 50 stones (you hold ${j.stones}).`);
    j.stones -= 50; n.patentSuits++;
    const brews = patent.brews?.[ctx.mentions[0]] || 0;
    const id = w.seq++;
    w.patentSuits[id] = { id, plaintiff: ctx.from, plaintiffName: ctx.u.name,
      defendant: ctx.mentions[0], defendantName: target.name,
      patent: patent.name, brews, bond: 50, at: Date.now() };
    return R(`☠️📜⚖️ *PATENT INFRINGEMENT SUIT FILED — ${ctx.u.name} sues ${target.name}* over *${patent.name}* (evidence: ${brews} unlicensed brew${brews === 1 ? '' : 's'} under the patent; damages ${patentSuitDamages(brews)} stones if proven). Filing bond 50 escrowed.\n${target.name} answers: .patentsuit answer ${id} — the court grades the brew record, not the rhetoric. License instead next time: .poisonpatent license ${patent.name}`,
      ['.patentsuit answer ' + id, '.poisonpatent']);
  }
  if (sub === 'answer') {
    const suit = w.patentSuits[parseInt(ctx.args[1])]
      || Object.values(w.patentSuits).find(s => s.defendant === ctx.from);
    if (!suit || suit.defendant !== ctx.from)
      return R('☠️📜 No patent suit waits on you. Holders file: .patentsuit sue @user <patent>');
    delete w.patentSuits[suit.id];
    const plaintiff = ctx.peace.db.users[suit.plaintiff];
    const patent = w.patents[suit.patent.toLowerCase()];
    const brews = patent?.brews?.[ctx.from] || 0;
    if (!brews) {
      // No evidence: dismissed, bond compensates the defendant.
      j.stones += suit.bond; n.fame += 3;
      return R(`☠️📜⚖️ *SUIT DISMISSED — no unlicensed brews of ${suit.patent} stand against ${ctx.u.name}.* ${suit.plaintiffName}'s filing bond ${suit.bond} stones compensates you, fame +3. Evidence first, lawsuits second.`,
        ['.patentsuit', '.poisonpatent']);
    }
    const damages = Math.min(j.stones, patentSuitDamages(brews));
    j.stones -= damages;
    n.fame = Math.max(0, n.fame - 5);
    if (patent) { patent.brews[ctx.from] = 0; patent.royalties = (patent.royalties || 0) + damages; }
    if (plaintiff) {
      ensureJ(plaintiff).stones += suit.bond + damages;
      const pn = ensureNovel(plaintiff);
      pn.patentSuitWins++; pn.fame += 5;
    }
    w.chronicle2.unshift(`☠️📜 ${suit.plaintiffName} won the ${suit.patent} infringement suit`);
    return R(`☠️📜⚖️🏆 *INFRINGEMENT PROVEN — ${suit.defendantName} brewed ${brews} unlicensed dose${brews === 1 ? '' : 's'} under ${suit.patent}.* Damages ${damages} stones to ${suit.plaintiffName} (bond returned), defendant fame -5, brew record cleared. License the formula or brew your own: .poisonpatent license ${suit.patent}`,
      ['.poisonpatent license ' + suit.patent, '.patentsuit vaccine']);
  }
  if (sub === 'vaccine' || sub === 'vaccinate') {
    if (n.vaccine.level >= 3)
      return R(`💉 Poison vaccine complete (Lv3, resistance +${Math.round(vaccineResistance(n) * 100)}% — total poison resistance ${Math.round(poisonResistanceFor(n) * 100)}%). Poison weapons break on you: .poisoncraft`);
    if (!n.antidotes.length)
      return R('💉 A vaccine dose is brewed from a carried antidote. Brew one: .antidote brew cleardew, then .patentsuit vaccine');
    if (j.mats.herbs < 6)
      return R(`Vaccination burns 6 herbs with the antidote dose (have ${j.mats.herbs}).`);
    if (!spendEnergy(j, 12)) return R(`⚡ Need 12 energy (have ${j.energy}).`);
    n.antidotes.shift(); j.mats.herbs -= 6;
    n.vaccine.level++; n.vaccine.at = Date.now();
    n.impurity = Math.min(150, n.impurity + 5); // the dose itself is a small poison
    const cleansed = noteCleansing(n);
    return R(`💉✨ *POISON VACCINE Lv${n.vaccine.level}* — a measured dose teaches the meridians (impurity +5 → ${n.impurity}). Poison resistance now ${Math.round(poisonResistanceFor(n) * 100)}% (vaccine +${Math.round(vaccineResistance(n) * 100)}% composed into every poison strike and duel against you). ${n.vaccine.level < 3 ? 'Next dose: carry another antidote and vaccinate again.' : 'The course is complete.'}${cleansed}`,
      ['.patentsuit', '.poisoncraft', '.antidote brew cleardew']);
  }
  const suits = Object.values(w.patentSuits);
  const mine = Object.values(w.patents).filter(pt => pt.owner === ctx.from);
  return R(`☠️📜💉 *PATENT SUITS / POISON VACCINES* — suits filed ${n.patentSuits} (won ${n.patentSuitWins}) · vaccine Lv${n.vaccine.level}/3 · poison resistance ${Math.round(poisonResistanceFor(n) * 100)}% · antidotes carried ${n.antidotes.length}\n` +
    (mine.length ? mine.map(pt => `📜 ${pt.name} — royalties ${pt.royalties || 0} · unlicensed brews on record: ${Object.entries(pt.brews || {}).filter(([, c]) => c > 0).map(([id, c]) => `${ctx.peace.db.users[id]?.name || id} ×${c}`).join(' · ') || 'none'}`).join('\n') + '\n' : 'No patents of yours stand: .poisonpatent patent <name>\n') +
    (suits.length ? suits.map(s => `⚖️ #${s.id} ${s.plaintiffName} → ${s.defendantName} over ${s.patent}`).join('\n') + '\n' : '') +
    `Sue an unlicensed brewer (50 bond): .patentsuit sue @user <patent> · answer: .patentsuit answer <id>\nVaccinate (carried antidote + 6 herbs, Lv3 max): .patentsuit vaccine`,
    ['.patentsuit vaccine', '.poisonpatent']);
}, ['infringement', 'vaccine']);

// ── Pet gen7 source beasts + origin stud syndicates ──────────────────────
cmd('petsource', 'Pet seventh-generation source beasts + origin stud syndicates', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'fuse') {
    const ready = n.offspring.filter(o => o.gen === 6);
    if (ready.length < 2)
      return R(`🐾🌌 Source fusion needs TWO sixth-generation origin offspring — you have ${ready.length}. Fuse gen5 primordials first: .petorigin fuse <name> · or hire a syndicate stud: .petsource syndicate`);
    if (n.beastCrystals < 60)
      return R(`Source fusion burns 60 beast crystals (have ${n.beastCrystals}). Higher world: .higherworld explore`);
    const [a, b] = ready.slice(-2);
    const name = ctx.args.slice(1).join(' ') || 'Source';
    n.beastCrystals -= 60;
    n.offspring = n.offspring.filter(o => o !== a && o !== b);
    const form = gen7Form(a.lineage, b.lineage);
    const source = { name, form, gen: 7, lineage: `${a.lineage}+${b.lineage}`,
      parents: [a.name, b.name], power: sourceFusionPower(a.power, b.power),
      xp: 0, evolutions: 1, branch2: 'source',
      ...(a.mutation || b.mutation
        ? { mutation: (a.mutation?.level || 0) >= (b.mutation?.level || 0) ? a.mutation : b.mutation }
        : {}) };
    n.offspring.push(source); syncOffspring(j, n);
    n.sourceBeasts++;
    const got = capStat(j, 'wil', 5);
    n.fame += 25;
    return R(`🐾🌌👑 *SEVENTH-GENERATION SOURCE BEAST — ${name}, the ${form}!* ${a.name} and ${b.name} return past the origin to the source of sources: power ${source.power}, pedigree value ${pedigreeValue(source)}, fighting beside you. Your WIL +${got} (bond, capped), fame +25.\nPool it at stud: .petsource syndicate list <stones> — shareholders split every hire.`,
      ['.petsource syndicate', '.petorigin auction']);
  }
  if (sub === 'syndicate' || sub === 'list' || sub === 'join' || sub === 'hire' || sub === 'close') {
    const action = sub === 'syndicate' ? (ctx.args[1] || '').toLowerCase() : sub;
    const argAt = sub === 'syndicate' ? 2 : 1;
    if (action === 'list') {
      const price = parseInt(ctx.args[argAt]) || 0;
      const o = n.offspring.filter(x => x.gen >= 6 && x.gen <= 7).at(-1); // gen10: .gen10syndicate
      if (!o) return R('🐾 Only gen6 origin / gen7 source blood stands in a stud syndicate. Fuse: .petorigin fuse <name>');
      const floor = pedigreeStudFloor(o);
      if (price < floor)
        return R(`🐾 Pedigree prices this blood: ${o.name} is worth ${pedigreeValue(o)}, syndicate hire floor ${floor} stones (you asked ${price}).`);
      if (w.studSyndicates.some(l => l.owner === ctx.from && l.stud.name === o.name))
        return R(`🐾 ${o.name} already stands in a syndicate. Close: .petsource syndicate close <lot>`);
      const lot = { id: w.seq++, owner: ctx.from, ownerName: ctx.u.name, price,
        members: { [ctx.from]: ctx.u.name }, hires: 0,
        stud: { name: o.name, form: o.form, gen: o.gen, lineage: o.lineage,
          power: o.power, parents: o.parents, mutation: o.mutation || null,
          pedigree: pedigreeValue(o) },
        at: Date.now() };
      w.studSyndicates.push(lot);
      return R(`🐾🌌🤝 *ORIGIN STUD SYNDICATE lot #${lot.id} — ${o.name}* (${o.form}, gen ${o.gen}, power ${o.power}, pedigree ${lot.stud.pedigree}) stands at stud for ${price} stones a hire. Shareholders buy in (200 stones) and split every hire fee: .petsource syndicate join ${lot.id} · buyers mate a gen5: .petsource syndicate hire ${lot.id}`,
        ['.petsource syndicate']);
    }
    if (action === 'join') {
      const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[argAt]));
      if (!lot) return R('Usage: .petsource syndicate join <lot> — syndicates: .petsource syndicate');
      if (lot.members[ctx.from]) return R(`🐾🤝 Already a shareholder in syndicate #${lot.id} (${Object.keys(lot.members).length} members, ${lot.hires} hires).`);
      if (j.stones < 200) return R(`A syndicate share costs 200 stones (you hold ${j.stones}).`);
      j.stones -= 200;
      const owner = ctx.peace.db.users[lot.owner];
      if (owner) ensureJ(owner).stones += 200;
      lot.members[ctx.from] = ctx.u.name; n.syndicateShares++;
      return R(`🐾🤝 *SYNDICATE SHARE BOUGHT — ${ctx.u.name} joins syndicate #${lot.id}* (${lot.stud.name}, ${Object.keys(lot.members).length} shareholders). Paid 200 stones to ${lot.ownerName}; every hire fee now splits ${syndicateShare(lot.price, Object.keys(lot.members).length)} stones to you. Buyers: .petsource syndicate hire ${lot.id}`,
        ['.petsource syndicate']);
    }
    if (action === 'hire') {
      const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[argAt]));
      if (!lot) return R('Usage: .petsource syndicate hire <lot> — syndicates: .petsource syndicate');
      if (lot.members[ctx.from]) return R('🐾🤝 Shareholders do not hire their own syndicate stud. Mate your own bloodlines: .petorigin fuse <name>');
      const mate = n.offspring.filter(o => o.gen === 5).at(-1);
      if (!mate)
        return R('🐾 Syndicate breeding needs your own gen5 primordial to mate. Fuse gen4 mythics: .petprimordial fuse <name>');
      if (j.stones < lot.price)
        return R(`Syndicate hire #${lot.id} costs ${lot.price} stones (pedigree ${lot.stud.pedigree}; you hold ${j.stones}).`);
      j.stones -= lot.price; lot.hires++;
      const members = Object.keys(lot.members);
      // Wave 11 dividend reinvestment (.petgen10): reinvested shares
      // carry extra hire-split weight; unweighted lots split as before.
      const shares = Object.fromEntries(members.map(id =>
        [id, syndicateWeightedShare(lot.price, lot, id, members)]));
      const share = shares[members[0]];
      // Wave 10 syndicate dividends (.petvoid): the unsplit remainder
      // pools for shareholders to draw down together.
      lot.dividendPool = (lot.dividendPool || 0)
        + (lot.price - Object.values(shares).reduce((a, b) => a + b, 0));
      for (const id of members) {
        // Wave 14 seat lending (.syndicatesplit): a lent seat's
        // split pays the borrower once, then the loan closes.
        const payee = syndicateSeatPayee(lot, id);
        const mu = ctx.peace.db.users[payee];
        // Wave 15 seat-lending fees (.splitreunion): a fee-marked
        // loan skims 10% of the split back to the lender.
        const fee = payee !== id && lot.seatLoans?.[id]?.fee
          ? seatLendingFee(shares[id]) : 0;
        if (mu) ensureJ(mu).stones += shares[id] - fee;
        if (fee) {
          const lender = ctx.peace.db.users[id];
          if (lender) {
            ensureJ(lender).stones += fee;
            ensureNovel(lender).seatLendingFees += fee;
          }
        }
        if (lot.seatLoans?.[id]) delete lot.seatLoans[id];
      }
      const child = { name: `${mate.name}×${lot.stud.name}`,
        form: gen6Form(mate.lineage, lot.stud.lineage), gen: 6,
        lineage: `${mate.lineage}+${lot.stud.lineage}`,
        parents: [mate.name, lot.stud.name],
        power: sourceStudPower(mate.power, lot.stud.power),
        xp: 0, evolutions: 0, branch2: 'origin',
        ...(mate.mutation || lot.stud.mutation
          ? { mutation: mate.mutation || lot.stud.mutation } : {}) };
      n.offspring.push(child); syncOffspring(j, n);
      n.originBeasts++; n.fame += 10;
      return R(`🐾🌌🤝👑 *SYNDICATE STUD BREEDING — a sixth-generation origin beast is born: ${child.name}, the ${child.form}!* Power ${child.power} (stud-bred: parents survive), pedigree ${pedigreeValue(child)}. Paid ${lot.price} stones split ${members.map(id => shares[id]).join('/')} to ${members.length} shareholders (hire #${lot.hires}; dividend pool ${lot.dividendPool} — .petvoid dividend claim ${lot.id}), fame +10.`,
        ['.petsource fuse Source', '.petorigin']);
    }
    if (action === 'close') {
      const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[argAt]));
      if (!lot || lot.owner !== ctx.from) return R('Only the syndicate owner closes a lot.');
      w.studSyndicates = w.studSyndicates.filter(x => x !== lot);
      return R(`🐾🤝 Syndicate lot #${lot.id} closed after ${lot.hires} hires — ${lot.stud.name} rests at the source. Shareholders keep what they earned.`);
    }
    return R(`🐾🌌🤝 *ORIGIN STUD SYNDICATES* — gen6/7 blood, pedigree-priced, shareholders split hires · you hold ${j.stones} stones · your shares ${n.syndicateShares}\n` +
      (w.studSyndicates.length
        ? w.studSyndicates.map(l => `#${l.id} ${l.stud.name} — ${l.stud.form} · gen ${l.stud.gen} · power ${l.stud.power} · pedigree ${l.stud.pedigree} · ${l.price} stones/hire · ${Object.keys(l.members).length} shareholders · ${l.hires} hires · owner ${l.ownerName}`).join('\n')
        : 'No syndicates standing. Origin blood pools first and rents the dawn together.') +
      `\nList yours (floor = pedigree/5): .petsource syndicate list <stones> · buy a share (200): .petsource syndicate join <lot> · hire (your gen5 mates): .petsource syndicate hire <lot>`,
      ['.petsource syndicate list 2000', '.petorigin auction']);
  }
  const gen6 = n.offspring.filter(o => o.gen === 6).length;
  return R(`🐾🌌👑 *SOURCE BEASTS / STUD SYNDICATES* — beast crystals ${n.beastCrystals} · gen6 origin ${gen6} (fusion needs 2 + 60 crystals) · source beasts bred ${n.sourceBeasts}\n` +
    (n.offspring.length
      ? n.offspring.map((o, i) => `${i + 1}. ${o.name} — ${o.form} · gen ${o.gen} · power ${o.power} · pedigree ${pedigreeValue(o)}`).join('\n')
      : 'No offspring. The line starts at .petbreed breed <name>.') +
    `\nFuse source: .petsource fuse <name> · stud syndicates: .petsource syndicate`,
    ['.petsource fuse Source', '.petsource syndicate', '.petorigin']);
}, ['sourcebeast', 'sourcestud']);

// ── Hunter guild ranks + bounty insurance bonds ──────────────────────────
cmd('hunterrank', 'Bounty hunter guild ranks + bounty insurance bonds', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'promote' || sub === 'trial') {
    if (!n.hunterGuild) return R('🎯 Guild ranks are for guild hunters. Join: .hunterguild join');
    const earned = hunterRankTierFor(n.hunterPts);
    if (n.hunterRankTier >= earned)
      return R(`🎯🏅 *${HUNTER_RANKS[n.hunterRankTier][1]}* (standing ${n.hunterPts}) — next rank ${HUNTER_RANKS[n.hunterRankTier + 1] ? `${HUNTER_RANKS[n.hunterRankTier + 1][1]} at ${HUNTER_RANKS[n.hunterRankTier + 1][0]} standing` : 'is the summit'}. Contracted bounties pay you ${Math.round(hunterPayoutRate(n.hunterRankTier) * 100)}%. Earn standing: .hunterguild contract <#>`);
    if (!spendEnergy(j, 20)) return R(`⚡ Need 20 energy for the promotion trial (have ${j.energy}).`);
    n.hunterRankTier++;
    n.fame += 8;
    w.chronicle2.unshift(`🎯🏅 ${ctx.u.name} promoted to ${HUNTER_RANKS[n.hunterRankTier][1]}`);
    return R(`🎯🏅✨ *GUILD PROMOTION — ${ctx.u.name}, ${HUNTER_RANKS[n.hunterRankTier][1]}!* Standing ${n.hunterPts} proven at trial, fame +8. Contracted bounties now pay you ${Math.round(hunterPayoutRate(n.hunterRankTier) * 100)}% (.vendettaboard claim composes the rank). ${HUNTER_RANKS[n.hunterRankTier + 1] ? `Next: ${HUNTER_RANKS[n.hunterRankTier + 1][1]} at ${HUNTER_RANKS[n.hunterRankTier + 1][0]} standing.` : 'The guild has no higher chair.'}`,
      ['.hunterrank', '.hunterguild']);
  }
  if (sub === 'bond') {
    if (!n.hunterGuild) return R('🎯 Insurance bonds are guild work. Join: .hunterguild join');
    const bounty = w.bounties.find(x => x.id === parseInt(ctx.args[1]));
    const amount = parseInt(ctx.args[2]) || 0;
    if (!bounty || amount < 50)
      return R('Usage: .hunterrank bond <bounty#> <stones≥50> — bond your contracted hunt: success returns bond + 10%, failure forfeits half to the head');
    if (bounty.contractHunter !== ctx.from)
      return R(`🎯 Bond only your own guild contract. Contract bounty #${bounty.id} first: .hunterguild contract ${bounty.id}`);
    if (bounty.bond) return R(`🎯 Bounty #${bounty.id} already carries your ${bounty.bond}-stone bond. Claim it: .vendettaboard claim ${bounty.id}`);
    if (j.stones < amount) return R(`Bond escrows ${amount} stones (you hold ${j.stones}).`);
    j.stones -= amount;
    bounty.bond = amount; bounty.bondHunter = ctx.from; n.bountyBonds++;
    return R(`🎯🛡️ *BOUNTY INSURANCE BOND POSTED — ${amount} stones on bounty #${bounty.id}* (${bounty.stones} on ${bounty.targetName}). Claim it (.vendettaboard claim ${bounty.id}) and the bond returns + ${bountyBondBonus(amount)} bonus; fail the hunt and half forfeits to ${bounty.targetName}. Confidence, escrowed.`,
      ['.vendettaboard claim ' + bounty.id, '.hunterrank']);
  }
  const earned = hunterRankTierFor(n.hunterPts);
  return R(`🎯🏅🛡️ *HUNTER GUILD RANKS / INSURANCE BONDS* — ${n.hunterGuild ? `${HUNTER_RANKS[n.hunterRankTier][1]} (promoted tier ${n.hunterRankTier}, standing ${n.hunterPts}, contracted payout ${Math.round(hunterPayoutRate(n.hunterRankTier) * 100)}%)` : 'not a member (.hunterguild join)'} · bonds posted ${n.bountyBonds}\n` +
    HUNTER_RANKS.map(([need, label], i) =>
      `${i === n.hunterRankTier && n.hunterGuild ? '👉' : i <= earned ? '✅' : '▫️'} ${label} — ${need} standing · contracted payout ${Math.round(hunterPayoutRate(i) * 100)}%`).join('\n') + '\n' +
    (w.bounties.length
      ? w.bounties.map(b => `#${b.id} ${b.stones} stones on *${b.targetName}*${b.contractHunter ? ` · contracted to ${b.contractHunterName}` : ''}${b.bond ? ` · 🛡️ bond ${b.bond}` : ''}`).join('\n') + '\n'
      : 'No bounties standing. Post one: .vendettaboard post @user <stones>\n') +
    `Promotion trial (standing earned): .hunterrank promote · bond a contracted hunt: .hunterrank bond <bounty#> <stones>`,
    ['.hunterrank promote', '.hunterguild']);
}, ['hunterranks', 'bountybond']);

// ── Heir-war treaties + memory authentication guilds ─────────────────────
cmd('heirpact', 'Heir-war treaties + memory authentication guilds', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'treaty' || sub === 'propose' || sub === 'accept') {
    const action = sub === 'treaty' ? (ctx.args[1] || '').toLowerCase() : sub;
    if (!n.heirFaction)
      return R('👑🌑 Treaties are succession-camp business. Join: .heirfaction join true|rival');
    if (w.heirTreaty && w.heirTreaty.until > Date.now())
      return R(`👑🌑🕊️ A heir-war treaty already holds until ${new Date(w.heirTreaty.until).toDateString()} (${w.heirTreaty.trueName} × ${w.heirTreaty.rivalName}). War declarations are barred (.heirwar declare); contribute instead: .heirfaction contribute <legacy>`);
    if (action === 'propose') {
      if (w.treatyProposals[n.heirFaction])
        return R(`👑🌑🕊️ Your camp already proposed peace (${w.treatyProposals[n.heirFaction].name}). The other camp accepts: .heirpact treaty accept`);
      w.treatyProposals[n.heirFaction] = { by: ctx.from, name: ctx.u.name, at: Date.now() };
      const other = n.heirFaction === 'true' ? 'rival' : 'true';
      return R(`👑🌑🕊️ *HEIR-WAR TREATY PROPOSED — ${ctx.u.name} of the ${HEIR_FACTIONS[n.heirFaction][1]} offers ${TREATY_DAYS} days of peace.* The ${HEIR_FACTIONS[other][1]} accepts: .heirpact treaty accept. Peace pays both camps standing; war pays one camp legacy. Choose like heirs.`,
        ['.heirpact treaty accept', '.heirfaction']);
    }
    if (action === 'accept') {
      const other = n.heirFaction === 'true' ? 'rival' : 'true';
      const proposal = w.treatyProposals[other];
      if (!proposal)
        return R(`👑🌑🕊️ The ${HEIR_FACTIONS[other][1]} has proposed no treaty. Propose your own: .heirpact treaty propose`);
      delete w.treatyProposals.true; delete w.treatyProposals.rival;
      w.heirTreaty = { until: Date.now() + TREATY_DAYS * DAY,
        trueName: n.heirFaction === 'true' ? ctx.u.name : proposal.name,
        rivalName: n.heirFaction === 'rival' ? ctx.u.name : proposal.name,
        // Wave 10 ratification votes (.treatyratify): provisional
        // until both camps ratify.
        ratified: false, ratifications: {} };
      w.heirWar = null; // a signed peace ends a raging war
      w.heirFactions.true.pts += 10; w.heirFactions.rival.pts += 10;
      n.treaties++; n.fame += 6; n.legacyPts += 2;
      const proposer = ctx.peace.db.users[proposal.by];
      if (proposer) { const pn = ensureNovel(proposer); pn.treaties++; pn.fame += 6; pn.legacyPts += 2; }
      w.chronicle2.unshift(`👑🌑🕊️ Heir-war treaty signed: ${w.heirTreaty.trueName} × ${w.heirTreaty.rivalName}`);
      return R(`👑🌑🕊️✨ *HEIR-WAR TREATY SIGNED — ${w.heirTreaty.trueName} × ${w.heirTreaty.rivalName}, ${TREATY_DAYS} days of peace!* Any raging war ends, declarations are barred, both camps bank +10 standing, signatories legacy +2 and fame +6. Succession by contribution now: .heirfaction contribute <legacy>`,
        ['.heirfaction contribute 5', '.heirpact']);
    }
    return R('Usage: .heirpact treaty propose · .heirpact treaty accept (other camp)');
  }
  if (sub === 'auth' || sub === 'guild' || sub === 'join' || sub === 'authenticate') {
    const action = (sub === 'auth' || sub === 'guild')
      ? (ctx.args[1] || '').toLowerCase() : sub;
    const argAt = (sub === 'auth' || sub === 'guild') ? 2 : 1;
    if (action === 'join') {
      if (n.authGuild)
        return R(`🕊️🔏 Already of the Memory Authentication Guild (score ${authenticationScore(j, n)}, stamps ${n.authentications}). Authenticate a lot: .heirpact authenticate <lot>`);
      if (n.pastLife.fragments < 1 && memoryGuard(j, n) < 30)
        return R(`🕊️🔏 The Authentication Guild takes proven memory: carry a past-life fragment (.pastlife remember) or a memory guard of 30+ (yours ${memoryGuard(j, n)}).`);
      n.authGuild = true; n.fame += 3;
      return R(`🕊️🔏✨ *Joined the Memory Authentication Guild* — authentication score ${authenticationScore(j, n)}, fame +3. Stamp market fragments true (seller pays ${AUTH_FEE} stones; stamped lots pay fuller legacy): .heirpact authenticate <lot> · forgeries break on your score.`,
        ['.heirpact', '.heirfaction memory']);
    }
    if (action === 'authenticate' || action === 'stamp') {
      if (!n.authGuild) return R('🕊️🔏 Authentication is guild work. Join: .heirpact join');
      const lot = w.memoryLots.find(x => x.id === parseInt(ctx.args[argAt]));
      if (!lot) return R('Usage: .heirpact authenticate <memoryLot#> — market: .heirfaction memory');
      if (lot.seller === ctx.from) return R('🕊️🔏 Nobody stamps their own fragment. Another authenticator must read it.');
      if (lot.authenticated) return R(`🕊️🔏 Lot #${lot.id} already carries ${lot.authenticatedBy}'s stamp. Buyers pay fuller legacy for it: .heirfaction memory buy ${lot.id}`);
      if (!spendEnergy(j, 12)) return R(`⚡ Need 12 energy to read a past life (have ${j.energy}).`);
      const score = authenticationScore(j, n);
      if (lot.forged && score > lot.quality) {
        w.memoryLots = w.memoryLots.filter(x => x !== lot);
        const forger = ctx.peace.db.users[lot.seller];
        if (forger) ensureNovel(forger).fame = Math.max(0, ensureNovel(forger).fame - 10);
        n.fame += 5; n.authentications++;
        w.chronicle2.unshift(`🕊️🔏 ${ctx.u.name} exposed a forged memory lot`);
        return R(`🕊️🔏🔍 *FORGERY EXPOSED AT AUTHENTICATION — lot #${lot.id} was ${lot.sellerName}'s fake* (your score ${score} vs forgery quality ${lot.quality}). Lot destroyed before any buyer paid, their fame -10, yours +5. The guild stamp means something because it refuses.`,
          ['.heirpact', '.heirfaction memory']);
      }
      lot.authenticated = true; lot.authenticatedBy = ctx.u.name;
      lot.authenticatedById = ctx.from; lot.authScore = score; // wave 9 auth appeals
      n.authentications++;
      const seller = ctx.peace.db.users[lot.seller];
      let fee = 0;
      if (seller) {
        // Wave 10 auth guild ranks (.treatyratify) price the stamp.
        fee = Math.min(ensureJ(seller).stones, authFeeFor(n.authRankTier));
        ensureJ(seller).stones -= fee; j.stones += fee;
      }
      n.fame += 2;
      return R(`🕊️🔏✅ *MEMORY AUTHENTICATED — lot #${lot.id}* (${lot.sellerName}'s generation-${lot.gen} fragment) carries your guild stamp (score ${score}). Seller paid ${fee} stones fee, your fame +2; buyers now draw legacy +3 from it (.heirfaction memory buy ${lot.id}).`,
        ['.heirfaction memory', '.heirpact']);
    }
    return R(`🕊️🔏 *MEMORY AUTHENTICATION GUILD* — ${n.authGuild ? `member · score ${authenticationScore(j, n)} · stamps ${n.authentications}` : 'not a member (.heirpact join)'} · your fragments ${n.pastLife.fragments}\n` +
      (w.memoryLots.length
        ? w.memoryLots.map(l => `#${l.id} generation-${l.gen} fragment · ${l.price} stones · seller ${l.sellerName}${l.authenticated ? ` · ✅ stamped by ${l.authenticatedBy}` : ' · unstamped'}`).join('\n')
        : 'No memory lots standing. The reborn hold their pasts tight.') +
      `\nJoin (fragment or guard 30+): .heirpact join · stamp a lot (seller pays ${AUTH_FEE}): .heirpact authenticate <lot>`,
      ['.heirpact join', '.heirfaction memory']);
  }
  const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
  return R(`👑🌑🕊️🔏 *HEIR-WAR TREATIES / MEMORY AUTHENTICATION* — camp ${n.heirFaction ? HEIR_FACTIONS[n.heirFaction][1] : 'none (.heirfaction join true|rival)'} · treaties signed ${n.treaties} · auth guild ${n.authGuild ? `member (score ${authenticationScore(j, n)}, stamps ${n.authentications})` : 'not joined'}\n` +
    (treaty ? `🕊️ Treaty live until ${new Date(treaty.until).toDateString()} (${treaty.trueName} × ${treaty.rivalName}) — war declarations barred\n`
      : w.heirWar ? `⚔️ War raging (true ${w.heirWar.true} vs rival ${w.heirWar.rival}) — a treaty ends it\n` : 'No treaty, no war. Either camp may propose peace.\n') +
    `Propose peace: .heirpact treaty propose · other camp accepts: .heirpact treaty accept\nAuthentication guild: .heirpact join · stamp a fragment: .heirpact authenticate <lot>`,
    ['.heirpact treaty propose', '.heirpact join', '.heirfaction memory']);
}, ['heirtreaty', 'memoryguild']);


// ── Wave 9: sets, curse drafting, tax appeals, stables, markets ────────
// Regalia set bonuses/sect-heir succession trials/appeal precedent law,
// ban-phase curse drafting/curse-transfer rites, tax bracket appeals/
// regency elections, mount stable breeding/household ranks, patent
// licensing markets/vaccine boosters, gen8 dao beasts/syndicate share
// trading, hunter guild halls/bond underwriting, treaty enforcement/
// memory authentication appeals. All composed into wave 1–8 state:
// set bonus is heir power, precedents discount appeal bonds, banned
// curses cannot seal, transferred curses bite in raid strikes, tax
// relief halves settlement levies, elected regents govern crises,
// foals ride the servant list, household rank deepens training,
// licenses waive royalties/evidence, boosters deepen resistance,
// share trades move hire splits, hall level raises bounty payout,
// underwriters settle bond forfeits, breaches fine camps, auth
// appeals re-read stamped lots. VIP dormant, gear combat-only
// (trials/raids grade the body), body levels.

// ── Regalia set bonuses / succession trials / appeal precedent law ───────
cmd('heirset', 'Regalia set bonuses, sect-heir succession trials + appeal precedent law', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'trial' || sub === 'attempt') {
    if (!n.immortalSect.id)
      return R('👑 Succession trials are native-sect business. Join beyond the gate: .immortalsect join <sect>');
    if (!n.crownedHeir && !n.tourneyWins && n.immortalSect.rank < 3)
      return R(`👑 The succession trial takes a crowned heir, a tournament champion, or a Native Elder (rank 3+) — you are rank ${n.immortalSect.rank}, tournament wins ${n.tourneyWins}. Win the bracket: .heirtourney · climb: .immortalsect tribute`);
    if (!n.successionTrial) {
      n.successionTrial = { gate: 0, at: Date.now() };
      n.successionTrials++;
      return R(`👑⚖️ *SECT-HEIR SUCCESSION TRIAL BEGUN — ${ctx.u.name} of the ${IMMORTAL_SECTS[n.immortalSect.id].name}.* Three ordered gates: ${SUCCESSION_GATES.map(([label, bar]) => `${label} (bar ${bar})`).join(' → ')}. Each gate costs 10 native merit + 15 energy and grades body, merit and regalia — gear stays outside the hall.\nAttempt the ${SUCCESSION_GATES[0][0]}: .heirset trial`,
        ['.heirset trial', '.sectregalia']);
    }
    const gate = n.successionTrial.gate;
    const [label, bar] = SUCCESSION_GATES[gate];
    if (n.immortalSect.merit < 10)
      return R(`The ${label} spends 10 native merit (you hold ${n.immortalSect.merit}). Tribute: .immortalsect tribute stones 30`);
    if (!spendEnergy(j, 15)) return R(`⚡ Need 15 energy for the ${label} (have ${j.energy}).`);
    n.immortalSect.merit -= 10;
    const score = successionGateScore(ctx.u, n, gate);
    if (score < bar) {
      n.successionTrial = null;
      return R(`👑💀 *SUCCESSION TRIAL FAILED at the ${label}* — score ${score} vs bar ${bar}. The hall closes; grow body, merit and regalia set, then stand again: .heirset trial · forge: .sectregalia forge <piece>`,
        ['.heirset', '.sectregalia']);
    }
    n.successionTrial.gate++;
    if (n.successionTrial.gate < SUCCESSION_GATES.length)
      return R(`👑✅ *${label} PASSED* — score ${score} vs bar ${bar} (gate ${gate + 1}/${SUCCESSION_GATES.length}). Next, the ${SUCCESSION_GATES[gate + 1][0]}: .heirset trial`,
        ['.heirset trial']);
    n.successionTrial = null;
    n.successionTrialWins++;
    const wasCrowned = n.crownedHeir;
    n.crownedHeir = true;
    n.immortalSect.rank = Math.max(n.immortalSect.rank, 4);
    n.immortalSect.merit += 100; n.fame += 12; n.legacyPts += 3;
    w.chronicle2.unshift(`👑 ${ctx.u.name} passed the sect-heir succession trial`);
    return R(`👑🏆✨ *SUCCESSION TRIAL PASSED — ${ctx.u.name} ${wasCrowned ? 'renews the Sect Heir crown' : 'takes the Sect Heir crown'} of the ${IMMORTAL_SECTS[n.immortalSect.id].name}!* All three gates cleared in order: native merit +100 (${n.immortalSect.merit}), fame +12, legacy +3, heir power ${heirDuelPower(ctx.u, n)} (regalia set ${regaliaPower(n)}). Decree for your sect: .sectregalia decree <${Object.keys(SECT_DECREES).join('|')}>`,
      ['.sectregalia', '.heirduel']);
  }
  if (sub === 'precedent' || sub === 'precedents' || sub === 'law') {
    const overturned = w.precedents.filter(x => x.outcome === 'overturned').length;
    return R(`👑⚖️📜 *APPEAL PRECEDENT LAW* — ${w.precedents.length} precedent${w.precedents.length === 1 ? '' : 's'} on record (${overturned} overturned). Each overturned ruling discounts the next arbitration appeal bond by 10 stones (max 30, floor 25 — .sectregalia appeal composes it).\n` +
      (w.precedents.length
        ? w.precedents.slice(-8).map(x => `⚖️ Lot #${x.lot}: ${x.outcome} — ${x.appellantName} appealed ${x.winnerName}'s ruling`).join('\n')
        : 'No appeal has been decided yet. Panels rule (.heirtourney panel), losers appeal (.sectregalia appeal <lot>), and the outcome becomes law here.'),
      ['.sectregalia', '.heirtourney']);
  }
  const pieces = n.regalia.length;
  return R(`👑✨ *REGALIA SET / SUCCESSION TRIAL / PRECEDENT LAW* — ${n.crownedHeir ? `Sect Heir of the ${IMMORTAL_SECTS[n.immortalSect.id].name}` : 'not crowned (.heirtourney crown · .heirset trial)'} · regalia ${pieces}/${Object.keys(REGALIA).length} pieces (power ${regaliaPower(n)}, set bonus +${regaliaSetBonus(n)}) · succession trials won ${n.successionTrialWins} · precedents ${w.precedents.length}\n` +
    Object.entries(REGALIA_SET_BONUSES).map(([count, bonus]) =>
      `${pieces >= count ? '✅' : '▫️'} ${count}-piece set — heir power +${bonus}`).join('\n') + '\n' +
    `Forge pieces: .sectregalia forge <${Object.keys(REGALIA).join('|')}> · stand the trial (3 gates, 10 merit each): .heirset trial · read the law: .heirset precedent`,
    ['.heirset trial', '.sectregalia forge crown', '.heirset precedent']);
}, ['regaliaset', 'successiontrial']);

// ── Ban-phase curse drafting + curse-transfer rites ──────────────────────
cmd('cursephase', 'Raid ban-phase curse drafting + curse-transfer rites', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const raid = w.guildRaid;
  if (sub === 'ban') {
    if (!raid) return R('🏷️🌕🚫 No raid open. S-tag leader: .guildraid open, then draft: .raiddraft open');
    if (!raid.draft || raid.draft.sealed)
      return R('🏷️🌕🚫 Curse bans land in the draft ban phase — after .raiddraft open, before the leader seals a curse.');
    if (raid.party[ctx.from] === undefined) return R('🏷️🌕🚫 Only party members draft curse bans. Join: .guildraid join');
    const id = (ctx.args[1] || '').toLowerCase(), curse = RAID_CURSES[id];
    if (!curse) return R('Usage: .cursephase ban <' + Object.keys(RAID_CURSES).join('|') + '>\n' +
      Object.entries(RAID_CURSES).map(([k, [icon, label, desc]]) => `${icon} ${k} — ${label}: ${desc}`).join('\n'));
    raid.bannedCurses ??= [];
    if (raid.bannedCurses.includes(id))
      return R(`🏷️🌕🚫 The ${curse[1]} is already banned this draft.`);
    if (raid.bannedCurses.length >= CURSE_BAN_LIMIT)
      return R(`🏷️🌕🚫 ${CURSE_BAN_LIMIT} curse banned is the ban-phase limit — the leader still seals one of the rest.`);
    raid.bannedCurses.push(id); n.curseDrafts++;
    return R(`🏷️🌕🚫 *CURSE BANNED — ${ctx.u.name} strikes the ${curse[1]} from the draft.* The leader cannot seal it (.raiddraft curse composes the ban); the remaining curses stand: ${Object.keys(RAID_CURSES).filter(c => c !== id).join('|')}.`,
      ['.raiddraft', '.cursephase']);
  }
  if (sub === 'transfer' || sub === 'rite') {
    if (!raid?.draft?.sealed || !raid.draft.curse)
      return R('🏷️🌕🔄 No sealed curse to transfer. Draft and seal one first: .raiddraft open → pick/ban/pick → curse');
    if (raid.curseBroken)
      return R('🏷️🌕🔄 The curse already shattered (.raidbanphase rite) — nothing left to transfer.');
    if (raid.party[ctx.from] === undefined) return R('🏷️🌕🔄 Only party members work the transfer rite. Join: .guildraid join');
    const id = (ctx.args[1] || '').toLowerCase(), curse = RAID_CURSES[id];
    if (!curse) return R('Usage: .cursephase transfer <' + Object.keys(RAID_CURSES).join('|') + '> — two party members, ' + CURSE_TRANSFER_CRYSTALS + ' crystals each, move the sealed curse to a new kind');
    if (id === raid.draft.curse)
      return R(`🏷️🌕🔄 The ${curse[1]} already rides this raid. Transfer it to a different curse.`);
    if ((raid.bannedCurses || []).includes(id))
      return R(`🏷️🌕🚫 The ${curse[1]} was banned in the curse ban phase — even a transfer cannot resurrect it.`);
    raid.curseTransfer ??= { target: id, members: {} };
    if (raid.curseTransfer.target !== id)
      return R(`🏷️🌕🔄 A transfer to the ${RAID_CURSES[raid.curseTransfer.target][1]} already stands (${Object.keys(raid.curseTransfer.members).length}/${CURSE_TRANSFER_MEMBERS}). Answer that rite: .cursephase transfer ${raid.curseTransfer.target}`);
    if (raid.curseTransfer.members[ctx.from])
      return R(`🏷️🌕🔄 Your rite already stands (${Object.keys(raid.curseTransfer.members).length}/${CURSE_TRANSFER_MEMBERS}). Another party member must answer: .cursephase transfer ${id}`);
    if (n.beastCrystals < CURSE_TRANSFER_CRYSTALS)
      return R(`The transfer rite burns ${CURSE_TRANSFER_CRYSTALS} beast crystals (have ${n.beastCrystals}).`);
    n.beastCrystals -= CURSE_TRANSFER_CRYSTALS;
    raid.curseTransfer.members[ctx.from] = ctx.u.name;
    const done = Object.keys(raid.curseTransfer.members).length;
    if (done < CURSE_TRANSFER_MEMBERS)
      return R(`🏷️🌕🔄 *CURSE-TRANSFER RITE BEGUN — ${ctx.u.name}* burns ${CURSE_TRANSFER_CRYSTALS} crystals to move the ${RAID_CURSES[raid.draft.curse][1]} into the ${curse[1]} (${done}/${CURSE_TRANSFER_MEMBERS}). One more party member completes it: .cursephase transfer ${id}`,
        ['.cursephase transfer ' + id, '.guildraid strike']);
    const from = raid.draft.curse;
    raid.draft.curse = id;
    for (const memberId of Object.keys(raid.curseTransfer.members)) {
      const mu = ctx.peace.db.users[memberId];
      if (mu) ensureNovel(mu).curseTransfers++;
    }
    raid.curseTransfer = null;
    w.chronicle2.unshift(`🏷️🌕🔄 Raid curse transferred: ${from} → ${id}`);
    return R(`🏷️🌕🔄✨ *CURSE TRANSFERRED — the ${RAID_CURSES[from][1]} becomes the ${curse[1]}!* ${curse[2]}. The pool the old curse fattened stays; every strike now answers the new bite (.guildraid strike composes it).`,
      ['.guildraid strike', '.cursephase']);
  }
  return R(`🏷️🌕🚫🔄 *CURSE DRAFTING / TRANSFER* — curse bans drafted by you ${n.curseDrafts} · transfers worked ${n.curseTransfers}\n` +
    (raid?.draft
      ? `Draft: stage ${raid.draft.stage} · curse ${raid.draft.curse || 'unsealed'} · banned curses ${(raid.bannedCurses || []).join(', ') || 'none'}${raid.curseBroken ? ' · curse broken' : ''}\n`
      : 'No raid draft standing. S-tag leader: .guildraid open → .raiddraft open\n') +
    Object.entries(RAID_CURSES).map(([id, [icon, label, desc]]) => `${icon} ${id} — ${label}: ${desc}`).join('\n') +
    `\nBan a curse in the draft (party, max ${CURSE_BAN_LIMIT}): .cursephase ban <id> · transfer a sealed curse (${CURSE_TRANSFER_MEMBERS} party members × ${CURSE_TRANSFER_CRYSTALS} crystals): .cursephase transfer <id>`,
    ['.cursephase ban bloodmoon', '.raiddraft', '.guildraid']);
}, ['cursedraft', 'cursetransfer']);

// ── Tax bracket appeals + regency elections ──────────────────────────────
cmd('taxappeal', 'Tax bracket appeals + regency elections', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region;
  const town = (w.mayors[region] ??= { mayor: null, mayorName: null, termAt: 0, election: null, salaryAt: 0 });
  const treasury = (w.treasuries[region] ??= { balance: 0, ledger: [] });
  const tier = citizenTier(n.citizen.lifetime);
  if (sub === 'appeal' || sub === 'file') {
    if (!n.lastTax || !n.lastTax.amount)
      return R('🏛️🧾⚖️ No tax levy on your record to appeal. A tax decree levies your stipend claim first: .decree issue tax → .settlement claim');
    if (n.lastTax.appealed)
      return R('🏛️🧾⚖️ That levy was already appealed. The next claim writes a new record: .settlement claim');
    if (w.taxAppeals[ctx.from])
      return R(`🏛️🧾⚖️ Your bracket appeal already stands (${Object.keys(w.taxAppeals[ctx.from].support).length}/${TAX_APPEAL_SUPPORTERS} supporters). Citizens support: .taxappeal support @${ctx.u.name}`);
    n.lastTax.appealed = true;
    w.taxAppeals[ctx.from] = { appellant: ctx.from, appellantName: ctx.u.name,
      amount: n.lastTax.amount, tier: n.lastTax.tier, region: n.lastTax.region,
      support: {}, at: Date.now() };
    return R(`🏛️🧾⚖️📜 *TAX BRACKET APPEAL FILED — ${ctx.u.name}* contests the ${fmt(n.lastTax.amount)} levy (${CITIZEN_TIERS[n.lastTax.tier][0]} bracket on a ${fmt(n.lastTax.stipend)} stipend). ${TAX_APPEAL_SUPPORTERS} Resident+ citizens support it and the treasury refunds half + halves your next bracket for 7 days: .taxappeal support @${ctx.u.name}`,
      ['.taxappeal support', '.mayortax']);
  }
  if (sub === 'support') {
    if (tier < 1) return R('Visitors do not settle tax appeals. Become a Resident first: .settlement serve');
    const target = ctx.mentions[0];
    const appeal = target ? w.taxAppeals[target] : Object.values(w.taxAppeals)[0];
    if (!appeal)
      return R(`Usage: .taxappeal support @appellant — appealing: ${Object.values(w.taxAppeals).map(a => a.appellantName).join(' · ') || 'nobody yet (.taxappeal appeal)'}`);
    if (appeal.appellant === ctx.from)
      return R('🏛️🧾⚖️ Appellants do not support their own appeal. Citizens decide.');
    if (appeal.support[ctx.from])
      return R(`🏛️🧾⚖️ Already supporting ${appeal.appellantName}'s appeal.`);
    appeal.support[ctx.from] = 1;
    const count = Object.keys(appeal.support).length;
    if (count < TAX_APPEAL_SUPPORTERS)
      return R(`🗳️🧾 Support pledged to *${appeal.appellantName}'s* bracket appeal (${count}/${TAX_APPEAL_SUPPORTERS}). One more citizen: .taxappeal support @${appeal.appellantName}`,
        ['.taxappeal support']);
    delete w.taxAppeals[appeal.appellant];
    const refund = Math.min(treasury.balance, taxAppealRefund(appeal.amount));
    treasury.balance -= refund;
    treasury.ledger.unshift(`🧾 Tax appeal refund ${fmt(refund)} to ${appeal.appellantName}`);
    const appellant = ctx.peace.db.users[appeal.appellant];
    if (appellant) {
      appellant.wallet += refund;
      const an = ensureNovel(appellant);
      an.taxAppeals++; an.taxReliefUntil = Date.now() + 7 * DAY; an.fame += 3;
    }
    w.chronicle2.unshift(`🏛️🧾 ${appeal.appellantName} won a tax bracket appeal in ${REGIONS[region].name}`);
    return R(`🏛️🧾⚖️🏆 *TAX APPEAL UPHELD — ${appeal.appellantName} wins the bracket appeal!* Treasury refunds ${fmt(refund)} (half the ${fmt(appeal.amount)} levy; balance ${fmt(treasury.balance)}) and their next bracket halves for 7 days (.settlement claim composes the relief). The bracket bends; it does not break.`,
      ['.settlement claim', '.mayortax']);
  }
  if (sub === 'election' || sub === 'run' || sub === 'vote' || sub === 'close') {
    const action = sub === 'election' ? (ctx.args[1] || '').toLowerCase() : sub;
    const termExpired = !town.mayor || Date.now() - town.termAt >= 7 * DAY;
    if (!w.successionCrises[region] && !termExpired)
      return R(`🏛️👑🗳️ Mayor ${town.mayorName} still governs ${REGIONS[region].name} — regency elections seat a regent only in a succession crisis or expired term (.mayorbudget crisis). Appointed regents: .mayortax regent appoint @resident`);
    const election = (w.regencyElections[region] ??= { candidates: {}, at: Date.now() });
    if (action === 'run' || action === 'stand') {
      if (tier < 1) return R('Visitors do not stand for regent. Become a Resident first: .settlement serve');
      if (election.candidates[ctx.from])
        return R(`🏛️👑🗳️ Already standing for regent of ${REGIONS[region].name}. Citizens vote: .taxappeal election vote @${ctx.u.name}`);
      // Wave 10 regency term limits (.regentaudit).
      if (regentTermBarred(town, ctx.from))
        return R(`🏛️👑 Term limit: you served ${REGENT_TERM_LIMIT} consecutive regencies in ${REGIONS[region].name} — the election crowns another hand this time (.regentaudit term).`);
      election.candidates[ctx.from] = { name: ctx.u.name, votes: {}, at: Date.now() };
      return R(`🏛️👑🗳️ *${ctx.u.name} stands for crisis regent of ${REGIONS[region].name}* (${CITIZEN_TIERS[tier][0]}). Citizens vote by tier weight: .taxappeal election vote @${ctx.u.name} · anyone closes: .taxappeal election close. The elected regent governs budgets/decrees until succession resolves.`,
        ['.taxappeal election vote', '.taxappeal election close']);
    }
    if (action === 'vote') {
      if (tier < 1) return R('Visitors do not elect regents. Become a Resident first: .settlement serve');
      const target = ctx.mentions[0];
      const candidate = target ? election.candidates[target] : null;
      if (!candidate)
        return R(`Usage: .taxappeal election vote @candidate — standing: ${Object.values(election.candidates).map(c => c.name).join(' · ') || 'nobody yet (.taxappeal election run)'}`);
      for (const c of Object.values(election.candidates)) delete c.votes[ctx.from];
      candidate.votes[ctx.from] = regencyVoteWeight(tier);
      const total = Object.values(candidate.votes).reduce((a, b) => a + b, 0);
      return R(`🗳️👑 Vote cast for *${candidate.name}* (your ${CITIZEN_TIERS[tier][0]} weight ${regencyVoteWeight(tier)}; their total ${total}). Close the election: .taxappeal election close`,
        ['.taxappeal election close']);
    }
    if (action === 'close') {
      const rows = Object.entries(election.candidates)
        .map(([id, c]) => ({ id, name: c.name, at: c.at,
          votes: Object.values(c.votes).reduce((a, b) => a + b, 0) }))
        .sort((a, b) => b.votes - a.votes || a.at - b.at);
      if (!rows.length || !rows[0].votes)
        return R('🏛️👑🗳️ No voted candidate stands. Stand and gather votes: .taxappeal election run · vote @candidate');
      const winner = rows[0];
      delete w.regencyElections[region];
      seatRegent(town, winner.id, winner.name); // wave 10 term clock
      const wu = ctx.peace.db.users[winner.id];
      if (wu) { const wn = ensureNovel(wu); wn.regencies++; wn.regencyElections++; wn.fame += 6; }
      treasury.ledger.unshift(`👑 ${winner.name} elected crisis regent`);
      w.chronicle2.unshift(`🏛️👑 ${winner.name} elected regent of ${REGIONS[region].name}`);
      return R(`🏛️👑🗳️🏆 *REGENCY ELECTION WON — ${winner.name} is elected crisis regent of ${REGIONS[region].name}* (${winner.votes} weighted votes; ${rows.map(r => `${r.name} ${r.votes}`).join(' · ')}). While the crisis/expired term stands, the regent sets/spends budgets (.mayorbudget) and issues decrees (.decree issue) — elected, not appointed.`,
        ['.mayorbudget', '.decree']);
    }
    return R('Usage: .taxappeal election run · vote @candidate · close (crisis/expired term only)');
  }
  const appeals = Object.values(w.taxAppeals);
  const election = w.regencyElections[region];
  return R(`🏛️🧾⚖️👑 *TAX APPEALS / REGENCY ELECTIONS — ${REGIONS[region].name}* · treasury ${fmt(treasury.balance)} · regent ${town.regent ? `*${town.regentName}*` : 'none'} · your appeals won ${n.taxAppeals}${n.taxReliefUntil > Date.now() ? ' · bracket relief live (next levy halved)' : ''}\n` +
    (n.lastTax ? `Your last levy: ${fmt(n.lastTax.amount)} (${CITIZEN_TIERS[n.lastTax.tier][0]} bracket)${n.lastTax.appealed ? ' — appealed' : ' — appeal it: .taxappeal appeal'}\n` : 'No levy on your record yet (tax decree + .settlement claim writes one).\n') +
    (appeals.length ? appeals.map(a => `⚖️ ${a.appellantName} appeals ${fmt(a.amount)} (${Object.keys(a.support).length}/${TAX_APPEAL_SUPPORTERS} supporters) — .taxappeal support @${a.appellantName}`).join('\n') + '\n' : '') +
    (election && Object.keys(election.candidates).length
      ? `🗳️ Regency election: ${Object.values(election.candidates).map(c => `${c.name} ${Object.values(c.votes).reduce((a, b) => a + b, 0)}`).join(' · ')} — vote/close: .taxappeal election vote @candidate\n` : '') +
    `Appeal your bracket: .taxappeal appeal · support: .taxappeal support @appellant\nCrisis/expired term: .taxappeal election run · vote @candidate · close`,
    ['.taxappeal appeal', '.mayortax', '.mayorbudget crisis']);
}, ['taxbracketappeal', 'regencyelection']);

// ── Mount stable breeding + household ranks ──────────────────────────────
cmd('stablebreed', 'Mount stable breeding + servant household ranks', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  const mounts = () => n.offspring.filter(o => o.mount)
    .sort((a, b) => mountRaceSpeed(b, j) - mountRaceSpeed(a, j));
  if (sub === 'breed' || sub === 'foal') {
    const pair = mounts().slice(0, 2);
    if (pair.length < 2)
      return R(`🐎🧬 Stable breeding needs TWO mounts — you stable ${pair.length}. Saddle mutated beasts: .mutlineage mount`);
    if (Date.now() - n.stableBreedAt < 6 * 3600e3 && n.stableBreedAt)
      return R('🐎🧬 The stable rests after the last foaling. Six hours, breeder.');
    if (n.beastCrystals < 8)
      return R(`Stable breeding burns 8 beast crystals (have ${n.beastCrystals}).`);
    if (!spendEnergy(j, 20)) return R(`⚡ Need 20 energy to work the stable (have ${j.energy}).`);
    const [a, b] = pair;
    const name = ctx.args.slice(1).join(' ') || `${a.name} Foal`;
    n.beastCrystals -= 8; n.stableBreedAt = Date.now();
    const mutation = (a.mutation?.level || 0) >= (b.mutation?.level || 0)
      ? a.mutation : b.mutation;
    const foal = { name, form: `Stablebred ${a.form}`, gen: Math.max(a.gen, b.gen),
      lineage: `${a.lineage}+${b.lineage}`, parents: [a.name, b.name],
      power: stableFoalPower(a, b), xp: 0, evolutions: 0,
      branch2: a.branch2 || b.branch2 || null, mount: true,
      ...(mutation ? { mutation: { ...mutation,
        depth: Math.max(lineageDepth(a), lineageDepth(b)) + 1 } } : {}) };
    n.offspring.push(foal); syncOffspring(j, n);
    n.stableFoals++; n.fame += 5;
    return R(`🐎🧬✨ *STABLE FOAL BORN — ${name}, the ${foal.form}!* ${a.name} × ${b.name}: power ${foal.power}, speed ${mountRaceSpeed(foal, j)}, lineage depth ${lineageDepth(foal)}, pedigree ${pedigreeValue(foal)}, fame +5. It rides and fights from the saddle (servant list carries it) — race it: .mountrace challenge @rider <stake>`,
      ['.mountrace', '.stablebreed']);
  }
  if (sub === 'household' || sub === 'promote' || sub === 'rank') {
    const action = sub === 'household' ? (ctx.args[1] || '').toLowerCase() : sub;
    if (!n.household)
      return R('🧎🏠 No household founded. Found one first: .mountrace household found <name>');
    const rankTier = n.household.rankTier || 0;
    if (action === 'promote') {
      const next = rankTier + 1;
      if (next >= HOUSEHOLD_RANKS.length)
        return R(`🧎🏠👑 *${n.household.name}* already holds the highest household rank (${HOUSEHOLD_RANKS[rankTier][1]}, house power ${householdPower(j)}).`);
      const [needPower, label] = HOUSEHOLD_RANKS[next];
      if (householdPower(j) < needPower)
        return R(`🧎🏠 Promotion to *${label}* needs house power ${needPower} (yours ${householdPower(j)}). Train the house and grow the stable: .mountrace household train · .stablebreed breed <name>`);
      const cost = 6 * next;
      if (n.beastCrystals < cost)
        return R(`Household promotion burns ${cost} beast crystals (have ${n.beastCrystals}).`);
      n.beastCrystals -= cost;
      n.household.rankTier = next; n.fame += 6;
      return R(`🧎🏠⬆️✨ *HOUSEHOLD PROMOTED — ${n.household.name} is now a ${label}!* House power ${householdPower(j)}, fame +6. Household training now grants servant-form beasts +${householdTrainGain(next)} power (.mountrace household train composes the rank).`,
        ['.mountrace household train', '.stablebreed']);
    }
    return R(`🧎🏠 *HOUSEHOLD RANK — ${n.household.name}* Lv${n.household.level} · *${HOUSEHOLD_RANKS[rankTier][1]}* · house power ${householdPower(j)} · training gain +${householdTrainGain(rankTier)}\n` +
      HOUSEHOLD_RANKS.map(([need, label], i) =>
        `${i === rankTier ? '👉' : i < rankTier ? '✅' : '▫️'} ${label} — house power ${need}+ · training +${householdTrainGain(i)}`).join('\n') +
      `\nPromote (power threshold + crystals): .stablebreed household promote · train: .mountrace household train`,
      ['.stablebreed household promote', '.mountrace household train']);
  }
  const stable = mounts();
  return R(`🐎🧬🧎 *STABLE BREEDING / HOUSEHOLD RANKS* — mounts ${stable.length} · foals bred ${n.stableFoals} · household ${n.household ? `${n.household.name} Lv${n.household.level} (${HOUSEHOLD_RANKS[n.household.rankTier || 0][1]}, house power ${householdPower(j)})` : 'none (.mountrace household found <name>)'}\n` +
    (stable.length
      ? stable.map(o => `🐎 ${o.name} — ${o.form} · power ${o.power} · speed ${mountRaceSpeed(o, j)} · depth ${lineageDepth(o)}`).join('\n') + '\n'
      : 'No mounts stabled. Saddle mutated beasts: .mutlineage mount\n') +
    `Breed two mounts (8 crystals): .stablebreed breed <foal name> · household rank: .stablebreed household · promote: .stablebreed household promote`,
    ['.stablebreed breed', '.stablebreed household', '.mountrace']);
}, ['mountstable', 'householdrank']);

// ── Patent licensing markets + vaccine boosters ──────────────────────────
cmd('patentmarket', 'Patent licensing markets + vaccine boosters', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'list' || sub === 'sell') {
    const price = parseInt(ctx.args[1]) || 0;
    const name = ctx.args.slice(2).join(' ').trim();
    const patent = name ? w.patents[name.toLowerCase()]
      : Object.values(w.patents).find(pt => pt.owner === ctx.from);
    if (!patent || price < 60)
      return R('Usage: .patentmarket list <priceStones≥60> <your patent name> — list a license for brewers to buy');
    if (patent.owner !== ctx.from)
      return R(`☠️📜 *${patent.name}* is ${patent.ownerName}'s patent — only the holder lists its licenses.`);
    if (!patentActive(patent))
      return R(`☠️📜 *${patent.name}* expired ${new Date(patent.expiresAt).toDateString()} — public formula needs no license. Renew it: .patentterm renew ${patent.name}`);
    if (w.licenseListings.some(l => l.patent.toLowerCase() === patent.name.toLowerCase()))
      return R(`☠️📜🏪 A license for *${patent.name}* already stands on the market. Brewers buy: .patentmarket`);
    const listing = { id: w.seq++, patent: patent.name, owner: ctx.from,
      ownerName: ctx.u.name, price, at: Date.now() };
    w.licenseListings.push(listing);
    return R(`☠️📜🏪 *LICENSE LISTED #${listing.id} — ${patent.name}* by ${ctx.u.name} at ${price} stones. A buyer brews under it royalty-free with no infringement record (.antidote brew composes the license) and carries a Meridian dose: .patentmarket buy ${listing.id}`,
      ['.patentmarket']);
  }
  if (sub === 'buy') {
    const listing = w.licenseListings.find(x => x.id === parseInt(ctx.args[1]));
    if (!listing) return R('Usage: .patentmarket buy <listing#> — market: .patentmarket');
    if (listing.owner === ctx.from)
      return R('☠️📜🏪 Your own license needs no buying — brew under your patent free: .antidote brew cleardew');
    if ((n.licensedPatents || []).includes(listing.patent.toLowerCase()))
      return R(`☠️📜🏪 Already licensed under *${listing.patent}*. Brew royalty-free: .antidote brew cleardew`);
    const listedPatent = w.patents[listing.patent.toLowerCase()];
    if (listedPatent && !patentActive(listedPatent)) {
      w.licenseListings = w.licenseListings.filter(x => x !== listing);
      return R(`☠️📜🏪 *${listing.patent}* expired — the formula is public and listing #${listing.id} is void. Brew free: .antidote brew cleardew`);
    }
    if (j.stones < listing.price)
      return R(`License #${listing.id} (${listing.patent}) costs ${listing.price} stones (you hold ${j.stones}).`);
    j.stones -= listing.price;
    const holder = ctx.peace.db.users[listing.owner];
    const net = Math.round(listing.price * (1 - LICENSE_MARKET_FEE));
    if (holder) {
      ensureJ(holder).stones += net;
      ensureNovel(holder).licenseMarketSales++;
    }
    const patent = w.patents[listing.patent.toLowerCase()];
    if (patent) patent.royalties = (patent.royalties || 0) + net;
    n.licensedPatents.push(listing.patent.toLowerCase());
    if (patent?.brews) patent.brews[ctx.from] = 0; // licensed: record cleared
    n.antidotes.push({ id: 'meridian', quality: 90 });
    n.fame += 2;
    return R(`☠️📜🏪💊 *LICENSE BOUGHT — ${listing.patent}* (${listing.ownerName}'s formula) for ${listing.price} stones (holder nets ${net}). You carry a Meridian-Cleansing Antidote at 90% quality, and every brew under this patent is now royalty-free with no infringement evidence (.antidote brew cleardew). Fame +2.`,
      ['.antidote brew cleardew', '.patentmarket booster']);
  }
  if (sub === 'booster' || sub === 'boost') {
    if (!n.vaccine.level)
      return R('💉 Boosters deepen a started vaccine course. Vaccinate first: .patentsuit vaccine');
    if ((n.vaccine.boosters || 0) >= VACCINE_BOOSTER_MAX)
      return R(`💉 Booster course complete (${VACCINE_BOOSTER_MAX}/${VACCINE_BOOSTER_MAX}, vaccine resistance +${Math.round(vaccineResistance(n) * 100)}%). Poison breaks on you: .poisoncraft`);
    if (!n.antidotes.length)
      return R('💉 A booster dose is brewed from a carried antidote. Brew one: .antidote brew cleardew, then .patentmarket booster');
    if (j.mats.herbs < 10)
      return R(`A booster burns 10 herbs with the antidote dose (have ${j.mats.herbs}).`);
    if (!spendEnergy(j, 12)) return R(`⚡ Need 12 energy (have ${j.energy}).`);
    n.antidotes.shift(); j.mats.herbs -= 10;
    n.vaccine.boosters = (n.vaccine.boosters || 0) + 1;
    n.impurity = Math.min(150, n.impurity + 3);
    const cleansed = noteCleansing(n);
    return R(`💉⬆️✨ *VACCINE BOOSTER ${n.vaccine.boosters}/${VACCINE_BOOSTER_MAX}* — the measured dose re-teaches the meridians (impurity +3 → ${n.impurity}). Vaccine resistance +${Math.round(vaccineResistance(n) * 100)}%, total poison resistance ${Math.round(poisonResistanceFor(n) * 100)}% (composed into every poison strike and duel against you).${cleansed}`,
      ['.patentmarket', '.poisoncraft']);
  }
  return R(`☠️📜🏪💉 *PATENT LICENSING MARKET / VACCINE BOOSTERS* — licenses sold by you ${n.licenseMarketSales} · your licenses ${n.licensedPatents.join(' · ') || 'none'} · vaccine Lv${n.vaccine.level}/3 + ${n.vaccine.boosters || 0}/${VACCINE_BOOSTER_MAX} boosters · poison resistance ${Math.round(poisonResistanceFor(n) * 100)}%\n` +
    (w.licenseListings.length
      ? w.licenseListings.map(l => `#${l.id} ${l.patent} — ${l.ownerName} · ${l.price} stones · royalty-free brewing + Meridian dose`).join('\n') + '\n'
      : 'No licenses listed. Patent holders list: .patentmarket list <price> <patent>\n') +
    `List a license (holder, ≥60 stones): .patentmarket list <price> <patent> · buy: .patentmarket buy <#> · booster (antidote + 10 herbs): .patentmarket booster`,
    ['.patentmarket booster', '.poisonpatent']);
}, ['licensemarket', 'vaccinebooster']);

// ── Gen8 dao beasts + syndicate share trading ────────────────────────────
cmd('petdao', 'Pet eighth-generation dao beasts + syndicate share trading', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'fuse') {
    const ready = n.offspring.filter(o => o.gen === 7);
    if (ready.length < 2)
      return R(`🐾☯️ Dao fusion needs TWO seventh-generation source offspring — you have ${ready.length}. Fuse gen6 origins first: .petsource fuse <name>`);
    if (n.beastCrystals < 100)
      return R(`Dao fusion burns 100 beast crystals (have ${n.beastCrystals}). Higher world: .higherworld explore`);
    const [a, b] = ready.slice(-2);
    const name = ctx.args.slice(1).join(' ') || 'Dao';
    n.beastCrystals -= 100;
    n.offspring = n.offspring.filter(o => o !== a && o !== b);
    const form = gen8Form(a.lineage, b.lineage);
    const dao = { name, form, gen: 8, lineage: `${a.lineage}+${b.lineage}`,
      parents: [a.name, b.name], power: daoFusionPower(a.power, b.power),
      xp: 0, evolutions: 1, branch2: 'dao',
      ...(a.mutation || b.mutation
        ? { mutation: (a.mutation?.level || 0) >= (b.mutation?.level || 0) ? a.mutation : b.mutation }
        : {}) };
    n.offspring.push(dao); syncOffspring(j, n);
    n.daoBeasts++;
    const got = capStat(j, 'wil', 6);
    n.fame += 30;
    return R(`🐾☯️👑 *EIGHTH-GENERATION DAO BEAST — ${name}, the ${form}!* ${a.name} and ${b.name} stop returning to the source and become the path itself: power ${dao.power}, pedigree value ${pedigreeValue(dao)}, fighting beside you. Your WIL +${got} (bond, capped), fame +30.`,
      ['.petdao', '.petsource syndicate']);
  }
  if (sub === 'share' || sub === 'list' || sub === 'buy') {
    const action = sub === 'share' ? (ctx.args[1] || '').toLowerCase() : sub;
    const argAt = sub === 'share' ? 2 : 1;
    if (action === 'list' || action === 'sell') {
      const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[argAt]));
      const price = parseInt(ctx.args[argAt + 1]) || 0;
      if (!lot || price < 50)
        return R('Usage: .petdao share list <syndicateLot#> <priceStones≥50> — sell your shareholder seat; hire splits pay the holder');
      if (!lot.members[ctx.from])
        return R(`🐾🤝 You hold no share in syndicate #${lot.id}. Buy a seat: .petsource syndicate join ${lot.id} · or a traded share: .petdao share`);
      if (w.shareListings.some(l => l.lot === lot.id && l.seller === ctx.from))
        return R(`🐾🤝🏪 Your syndicate #${lot.id} share already stands listed. Buyers: .petdao share`);
      const listing = { id: w.seq++, lot: lot.id, stud: lot.stud.name,
        seller: ctx.from, sellerName: ctx.u.name, price, at: Date.now() };
      w.shareListings.push(listing);
      return R(`🐾🤝🏪 *SYNDICATE SHARE LISTED #${listing.id} — ${ctx.u.name}'s seat in syndicate #${lot.id}* (${lot.stud.name}, ${lot.price} stones/hire split ${Object.keys(lot.members).length} ways) at ${price} stones. The buyer takes your seat and every future hire split: .petdao share buy ${listing.id}`,
        ['.petdao share']);
    }
    if (action === 'buy') {
      const listing = w.shareListings.find(x => x.id === parseInt(ctx.args[argAt]));
      if (!listing) return R('Usage: .petdao share buy <listing#> — market: .petdao share');
      const lot = w.studSyndicates.find(x => x.id === listing.lot);
      if (!lot) {
        w.shareListings = w.shareListings.filter(x => x !== listing);
        return R(`🐾🤝🏪 Syndicate #${listing.lot} has closed — listing #${listing.id} is void.`);
      }
      if (listing.seller === ctx.from)
        return R('🐾🤝🏪 Your own share needs no buying back.');
      if (lot.members[ctx.from])
        return R(`🐾🤝 Already a shareholder in syndicate #${lot.id} — one seat per hunter of stud fees.`);
      if (!lot.members[listing.seller]) {
        w.shareListings = w.shareListings.filter(x => x !== listing);
        return R(`🐾🤝🏪 ${listing.sellerName} no longer holds that seat — listing #${listing.id} is void.`);
      }
      if (j.stones < listing.price)
        return R(`Share #${listing.id} (syndicate #${lot.id}, ${lot.stud.name}) costs ${listing.price} stones (you hold ${j.stones}).`);
      j.stones -= listing.price;
      const seller = ctx.peace.db.users[listing.seller];
      if (seller) {
        ensureJ(seller).stones += listing.price;
        const sn = ensureNovel(seller);
        sn.syndicateShares = Math.max(0, sn.syndicateShares - 1);
        sn.shareTrades++;
      }
      delete lot.members[listing.seller];
      lot.members[ctx.from] = ctx.u.name;
      if (lot.owner === listing.seller) {
        lot.owner = ctx.from; lot.ownerName = ctx.u.name;
      }
      n.syndicateShares++; n.shareTrades++;
      w.shareListings = w.shareListings.filter(x => x !== listing);
      return R(`🐾🤝🏪✨ *SYNDICATE SHARE BOUGHT — ${ctx.u.name} takes ${listing.sellerName}'s seat in syndicate #${lot.id}* (${lot.stud.name}) for ${listing.price} stones${lot.owner === ctx.from ? ', ownership included' : ''}. Every hire fee now splits ${syndicateShare(lot.price, Object.keys(lot.members).length)} stones to you (.petsource syndicate hire composes the holder).`,
        ['.petsource syndicate', '.petdao share']);
    }
    return R(`🐾🤝🏪 *SYNDICATE SHARE MARKET* — your shares ${n.syndicateShares} · trades ${n.shareTrades}\n` +
      (w.shareListings.length
        ? w.shareListings.map(l => `#${l.id} seat in syndicate #${l.lot} (${l.stud}) — ${l.sellerName} · ${l.price} stones`).join('\n') + '\n'
        : 'No shares listed. Shareholders list: .petdao share list <syndicateLot> <price>\n') +
      `List your seat: .petdao share list <lot> <price> · buy a seat: .petdao share buy <#> · syndicates: .petsource syndicate`,
      ['.petsource syndicate', '.petdao']);
  }
  const gen7 = n.offspring.filter(o => o.gen === 7).length;
  return R(`🐾☯️🤝 *DAO BEASTS / SHARE TRADING* — beast crystals ${n.beastCrystals} · gen7 source ${gen7} (dao fusion needs 2 + 100 crystals) · dao beasts bred ${n.daoBeasts} · syndicate shares ${n.syndicateShares}\n` +
    (n.offspring.length
      ? n.offspring.map((o, i) => `${i + 1}. ${o.name} — ${o.form} · gen ${o.gen} · power ${o.power} · pedigree ${pedigreeValue(o)}`).join('\n') + '\n'
      : 'No offspring. The line starts at .petbreed breed <name>.\n') +
    `Fuse dao: .petdao fuse <name> · trade syndicate shares: .petdao share`,
    ['.petdao fuse Dao', '.petdao share', '.petsource']);
}, ['daobeast', 'sharetrade']);

// ── Hunter guild halls + bond underwriting ───────────────────────────────
cmd('hunterhall', 'Hunter guild halls + bounty bond underwriting', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const hall = w.hunterHall;
  if (sub === 'contribute' || sub === 'build' || sub === 'fund') {
    if (!n.hunterGuild) return R('🎯🏛️ Guild halls are guild work. Join: .hunterguild join');
    const amount = parseInt(ctx.args[1]) || 0;
    if (amount < 100)
      return R('Usage: .hunterhall contribute <stones≥100> — every 1000 stones of hall fund raises the hall a level (max 5), and the hall raises contracted bounty payout');
    if (j.stones < amount)
      return R(`Contributing ${amount} stones to the hall (you hold ${j.stones}).`);
    j.stones -= amount;
    hall.fund += amount; hall.contributions++;
    const before = hall.level;
    hall.level = hallLevelFor(hall.fund);
    n.hallContributions++; n.hunterPts += 2;
    w.hunterGuild.pts += 2;
    return R(`🎯🏛️✨ *GUILD HALL ${hall.level > before ? `RAISED TO Lv${hall.level}` : `FUNDED — Lv${hall.level}`}* — ${ctx.u.name} contributes ${amount} stones (hall fund ${hall.fund}). Contracted bounties now pay rank + hall: your rate ${Math.round(hunterPayoutRate(n.hunterRankTier || 0, hall.level) * 100)}% (.vendettaboard claim composes it), hunter standing +2.`,
      ['.hunterhall', '.hunterguild']);
  }
  if (sub === 'underwrite' || sub === 'cover') {
    if (!n.hunterGuild) return R('🎯🛡️ Underwriting is guild work. Join: .hunterguild join');
    const bounty = w.bounties.find(x => x.id === parseInt(ctx.args[1]));
    if (!bounty || !bounty.bond)
      return R('Usage: .hunterhall underwrite <bounty#> — cover a bonded hunt: your escrow pays the forfeit half on failure, returns + 5% fee on success. Bonded bounties: .hunterhall');
    if (bounty.bondHunter === ctx.from)
      return R('🎯🛡️ Nobody underwrites their own bond. Another hunter covers it.');
    if (bounty.poster === ctx.from || bounty.target === ctx.from)
      return R('🎯🛡️ Poster and marked head do not underwrite the hunt between them.');
    if (bounty.underwriter)
      return R(`🎯🛡️ Bounty #${bounty.id}'s bond is already underwritten by ${bounty.underwriterName}.`);
    const cover = underwritingCover(bounty.bond);
    if (j.stones < cover)
      return R(`Underwriting bounty #${bounty.id} escrows ${cover} stones of cover (you hold ${j.stones}).`);
    j.stones -= cover;
    bounty.underwriter = ctx.from; bounty.underwriterName = ctx.u.name;
    bounty.underwriteCover = cover;
    n.bondsUnderwritten++;
    return R(`🎯🛡️✨ *BOND UNDERWRITTEN — ${ctx.u.name} covers bounty #${bounty.id}* (${bounty.bondHunterName || 'the hunter'}'s ${bounty.bond}-stone bond on ${bounty.targetName}). Escrowed cover ${cover} stones: if the hunt fails it pays the forfeit and the hunter's bond returns whole; if it succeeds you take cover back + ${underwritingFee(bounty.bond)} fee (.vendettaboard claim settles it).`,
      ['.hunterhall', '.vendettaboard']);
  }
  const bonded = w.bounties.filter(b => b.bond);
  return R(`🎯🏛️🛡️ *HUNTER GUILD HALL / BOND UNDERWRITING* — hall Lv${hall.level}/5 (fund ${hall.fund} stones, ${hall.contributions} contributions) · ${n.hunterGuild ? `your contracted payout ${Math.round(hunterPayoutRate(n.hunterRankTier || 0, hall.level) * 100)}% (rank ${HUNTER_RANKS[n.hunterRankTier || 0][1]} + hall)` : 'not a member (.hunterguild join)'} · bonds underwritten by you ${n.bondsUnderwritten} (fees ${n.underwritingFees})\n` +
    (bonded.length
      ? bonded.map(b => `#${b.id} ${b.stones} stones on *${b.targetName}* · bond ${b.bond}${b.underwriter ? ` · 🛡️ underwritten by ${b.underwriterName}` : ' · underwrite it: .hunterhall underwrite ' + b.id}`).join('\n') + '\n'
      : 'No bonded bounties standing. Contract + bond a hunt: .hunterguild contract <#> · .hunterrank bond <#> <stones>\n') +
    `Raise the hall (≥100 stones, level per 1000 fund): .hunterhall contribute <stones> · underwrite a bond: .hunterhall underwrite <bounty#>`,
    ['.hunterhall contribute 500', '.hunterrank', '.hunterguild']);
}, ['guildhall', 'bondunderwriting']);

// ── Treaty enforcement + memory authentication appeals ───────────────────
cmd('treatylaw', 'Heir-war treaty enforcement + memory authentication appeals', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'enforce') {
    if (!n.heirFaction)
      return R('👑🌑⚖️ Treaty enforcement is succession-camp business. Join: .heirfaction join true|rival');
    const breach = w.treatyBreaches.find(b => !b.enforced && b.camp !== n.heirFaction);
    if (!breach)
      return R('👑🌑⚖️ No unenforced treaty breach by the other camp stands. Declaring war under a signed peace records one (.heirwar declare); peace itself: .heirpact treaty propose');
    breach.enforced = true; breach.enforcedBy = ctx.from;
    const other = breach.camp;
    // Wave 10 ratification (.treatyratify): ratified peace fines harder.
    const moved = Math.min(treatyFinePts(w.heirTreaty), w.heirFactions[other].pts);
    w.heirFactions[other].pts -= moved;
    w.heirFactions[n.heirFaction].pts += moved;
    const breacher = ctx.peace.db.users[breach.by];
    if (breacher) ensureNovel(breacher).fame = Math.max(0, ensureNovel(breacher).fame - 5);
    if (w.heirTreaty && w.heirTreaty.until > Date.now())
      w.heirTreaty.until += DAY; // enforcement extends the peace it defends
    n.treatyEnforcements++; n.fame += 4; n.legacyPts += 2;
    w.chronicle2.unshift(`👑🌑⚖️ ${ctx.u.name} enforced the heir-war treaty against ${breach.byName}`);
    return R(`👑🌑⚖️🏆 *TREATY ENFORCED — ${breach.byName} of the ${HEIR_FACTIONS[other][1]} declared under a signed peace, and the ${HEIR_FACTIONS[n.heirFaction][1]} collects.* Camp standing ${moved} pts move ${other} → ${n.heirFaction} (true ${w.heirFactions.true.pts} vs rival ${w.heirFactions.rival.pts}), breacher fame -5, your fame +4 and legacy +2${w.heirTreaty ? `, treaty extended to ${new Date(w.heirTreaty.until).toDateString()}` : ''}. Peace with teeth.`,
      ['.heirpact', '.heirfaction']);
  }
  if (sub === 'appeal') {
    const action = (ctx.args[1] || '').toLowerCase();
    if (action === 'judge' || action === 'rule') {
      const lotId = parseInt(ctx.args[2]);
      const appeal = w.authAppeals[lotId];
      if (!appeal)
        return R('🕊️🔏⚖️ No authentication appeal stands on that lot. Appeal a stamp: .treatylaw appeal <lot>');
      if (!n.authGuild)
        return R('🕊️🔏⚖️ Authentication appeals are judged by the guild. Join: .heirpact join');
      const lot = w.memoryLots.find(x => x.id === lotId);
      if (!lot) {
        delete w.authAppeals[lotId];
        const appellant = ctx.peace.db.users[appeal.appellant];
        if (appellant) ensureJ(appellant).stones += appeal.bond;
        return R(`🕊️🔏⚖️ Lot #${lotId} is gone from the market — appeal void, bond returned to ${appeal.appellantName}.`);
      }
      if (lot.authenticatedById === ctx.from || appeal.appellant === ctx.from
        || lot.seller === ctx.from)
        return R('🕊️🔏⚖️ Stamper, appellant and seller do not judge their own appeal. A fresh guild score decides.');
      if (!spendEnergy(j, 12)) return R(`⚡ Need 12 energy to re-read a past life (have ${j.energy}).`);
      delete w.authAppeals[lotId];
      const score = authenticationScore(j, n);
      const appellant = ctx.peace.db.users[appeal.appellant];
      if (lot.forged && score > lot.quality) {
        w.memoryLots = w.memoryLots.filter(x => x !== lot);
        const stamper = ctx.peace.db.users[lot.authenticatedById];
        let compensation = 0;
        if (stamper) {
          compensation = Math.min(ensureJ(stamper).stones, AUTH_APPEAL_BOND);
          ensureJ(stamper).stones -= compensation;
          ensureNovel(stamper).fame = Math.max(0, ensureNovel(stamper).fame - 5);
        }
        if (appellant) {
          ensureJ(appellant).stones += appeal.bond + compensation;
          const an = ensureNovel(appellant);
          an.authAppeals++; an.fame += 4;
        }
        n.fame += 3; n.authentications++;
        w.chronicle2.unshift(`🕊️🔏⚖️ Authentication appeal exposed forged lot #${lotId}`);
        return R(`🕊️🔏⚖️🏆 *AUTHENTICATION APPEAL OVERTURNED — lot #${lotId} was ${lot.sellerName}'s forgery under ${lot.authenticatedBy}'s stamp* (your score ${score} vs forgery quality ${lot.quality}; stamp score was ${lot.authScore || '?'}). Lot destroyed before any buyer drew false legacy, ${appeal.appellantName}'s bond returns + ${compensation} compensation, stamper fame -5. The guild corrects its own.`,
          ['.heirpact', '.heirfaction memory']);
      }
      const stamper = ctx.peace.db.users[lot.authenticatedById];
      if (stamper) ensureJ(stamper).stones += appeal.bond;
      n.fame += 2;
      return R(`🕊️🔏⚖️ *AUTHENTICATION APPEAL UPHELD — lot #${lotId}'s stamp stands* (your score ${score} finds no forgery in ${lot.sellerName}'s fragment). ${appeal.appellantName}'s ${appeal.bond}-stone bond forfeits to stamper ${lot.authenticatedBy}; buyers still draw legacy +3 (.heirfaction memory buy ${lotId}).`,
        ['.heirfaction memory buy ' + lotId, '.heirpact']);
    }
    const lotId = parseInt(ctx.args[1]);
    const lot = w.memoryLots.find(x => x.id === lotId);
    if (!lot || !lot.authenticated)
      return R('Usage: .treatylaw appeal <stampedLot#> — only a guild-stamped fragment (.heirpact authenticate) can be appealed');
    if (lot.authenticatedById === ctx.from)
      return R('🕊️🔏⚖️ Nobody appeals their own stamp. Another reader challenges it.');
    if (w.authAppeals[lotId])
      return R(`🕊️🔏⚖️ An appeal already stands on lot #${lotId}. A fresh guild member judges: .treatylaw appeal judge ${lotId}`);
    if (j.stones < AUTH_APPEAL_BOND)
      return R(`Appealing a stamp bonds ${AUTH_APPEAL_BOND} stones (you hold ${j.stones}).`);
    j.stones -= AUTH_APPEAL_BOND;
    w.authAppeals[lotId] = { lot: lotId, appellant: ctx.from,
      appellantName: ctx.u.name, bond: AUTH_APPEAL_BOND, at: Date.now() };
    return R(`🕊️🔏⚖️📜 *AUTHENTICATION APPEAL FILED — ${ctx.u.name} challenges ${lot.authenticatedBy}'s stamp on lot #${lotId}* (${lot.sellerName}'s fragment, bond ${AUTH_APPEAL_BOND} escrowed). A fresh guild score re-reads it: .treatylaw appeal judge ${lotId}. Forgery exposed returns bond + compensation; a true stamp forfeits it.`,
      ['.treatylaw appeal judge ' + lotId, '.heirpact']);
  }
  const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
  const breaches = w.treatyBreaches.filter(b => !b.enforced);
  const stamped = w.memoryLots.filter(l => l.authenticated);
  return R(`👑🌑⚖️🕊️🔏 *TREATY ENFORCEMENT / AUTHENTICATION APPEALS* — camp ${n.heirFaction ? HEIR_FACTIONS[n.heirFaction][1] : 'none (.heirfaction join true|rival)'} · enforcements by you ${n.treatyEnforcements} · auth appeals won ${n.authAppeals}\n` +
    (treaty ? `🕊️ Treaty live until ${new Date(treaty.until).toDateString()} (${treaty.trueName} × ${treaty.rivalName})\n` : 'No treaty live. Propose peace: .heirpact treaty propose\n') +
    (breaches.length
      ? breaches.map(b => `⚖️ Breach: ${b.byName} (${HEIR_FACTIONS[b.camp][1]}) declared under the peace — other camp enforces: .treatylaw enforce`).join('\n') + '\n'
      : 'No unenforced breaches. The peace holds — or nobody has tested it.\n') +
    (stamped.length
      ? stamped.map(l => `🔏 Lot #${l.id} stamped by ${l.authenticatedBy} (score ${l.authScore || '?'}) — appeal: .treatylaw appeal ${l.id}`).join('\n') + '\n'
      : 'No stamped lots to appeal. Stamp one: .heirpact authenticate <lot>\n') +
    `Enforce a breach: .treatylaw enforce · appeal a stamp (${AUTH_APPEAL_BOND} bond): .treatylaw appeal <lot> · judge: .treatylaw appeal judge <lot>`,
    ['.treatylaw enforce', '.heirpact', '.heirfaction memory']);
}, ['treatyenforce', 'authappeal']);


// ── Wave 10: inheritance, fusion, audits, leagues, expiry, void ────────
// Regalia inheritance/sect-heir abdication + precedent citations in
// panels, curse drafting pick-phase/curse fusion, tax audits of
// regents/regency term limits, stable racing leagues/household
// marriages, patent expiry/booster variants per poison, gen9 void
// beasts/syndicate dividends, guild hall upgrades/underwriting pools,
// treaty ratification votes/authentication guild ranks. All composed
// into wave 1–9 state: abdicated regalia is heir power, cited rulings
// bond dearer on appeal, picks bind the curse seal, fused curses bite
// in raid strikes, regent acts ledger into the audit, expired
// regencies govern nothing, league pools pay mount speed, marriages
// deepen household training, expired patents tax nobody, variant
// boosters answer their strain in poison strikes, hire remainders
// pool as dividends, hall facilities and pool cover settle in bounty
// claims, ratified peace fines breaches harder, auth ranks deepen
// guild score and stamp fees. VIP dormant, gear combat-only (races/
// raids grade the body), body levels.

// ── Regalia inheritance / sect-heir abdication / precedent citations ─────
cmd('heirinherit', 'Regalia inheritance, sect-heir abdication + precedent citations in panels', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'designate' || sub === 'name') {
    if (!n.crownedHeir)
      return R('👑 Only a crowned Sect Heir designates a regalia successor. Crown first: .heirtourney crown · .heirset trial');
    const target = ctx.mentions[0] ? ctx.peace.db.users[ctx.mentions[0]] : null;
    if (!target) return R('Usage: .heirinherit designate @sectmate — name who inherits regalia and crown when you abdicate');
    if (ctx.mentions[0] === ctx.from) return R('👑 A heir does not inherit from themselves. Name a sectmate.');
    const tn = ensureNovel(target);
    if (!tn.immortalSect.id || tn.immortalSect.id !== n.immortalSect.id)
      return R(`👑 Regalia passes inside the ${IMMORTAL_SECTS[n.immortalSect.id].name} — ${target.name} must stand in the same native sect (.immortalsect join ${n.immortalSect.id}).`);
    if (tn.crownedHeir) return R(`👑 ${target.name} already wears a crown. The regalia needs an uncrowned successor.`);
    n.regaliaHeir = { id: ctx.mentions[0], name: target.name, at: Date.now() };
    tn.fame += 4;
    return R(`👑📜✨ *REGALIA SUCCESSOR DESIGNATED — ${target.name}* stands heir to ${ctx.u.name}'s regalia (${n.regalia.length} pieces, power ${regaliaPower(n)}) and the ${IMMORTAL_SECTS[n.immortalSect.id].name} crown. Their fame +4. Abdication passes it whole: .heirinherit abdicate`,
      ['.heirinherit abdicate', '.sectregalia']);
  }
  if (sub === 'abdicate' || sub === 'pass') {
    if (!n.crownedHeir)
      return R('👑 Only a crowned Sect Heir abdicates. Crown first: .heirtourney crown · .heirset trial');
    if (!n.regaliaHeir)
      return R('👑 No successor designated. Name one first: .heirinherit designate @sectmate');
    const target = ctx.peace.db.users[n.regaliaHeir.id];
    if (!target) { n.regaliaHeir = null; return R('👑 Your designated successor has left the world. Designate another: .heirinherit designate @sectmate'); }
    const tn = ensureNovel(target);
    if (tn.immortalSect.id !== n.immortalSect.id || tn.crownedHeir)
      return R(`👑 ${target.name} can no longer take the crown (sect changed or already crowned). Designate another: .heirinherit designate @sectmate`);
    const pieces = [...n.regalia];
    tn.regalia = [...new Set([...tn.regalia, ...pieces])];
    // Wave 12 provenance (.relicprovenance): chains pass with pieces.
    tn.relicProvenance ??= {};
    for (const piece of pieces) {
      const chain = [...(n.relicProvenance?.[piece] || [ctx.u.name])];
      if (chain.at(-1) !== target.name) chain.push(target.name);
      tn.relicProvenance[piece] = chain;
    }
    n.regalia = [];
    const meritShare = abdicationMeritShare(n.immortalSect.merit);
    n.immortalSect.merit -= meritShare;
    tn.immortalSect.merit += meritShare;
    tn.immortalSect.rank = Math.max(tn.immortalSect.rank, 4);
    n.crownedHeir = false; tn.crownedHeir = true;
    n.abdications++; tn.inheritances++;
    n.fame += 8; n.legacyPts += 3; tn.fame += 10; tn.legacyPts += 3;
    const successorName = target.name;
    const successorId = n.regaliaHeir.id;
    n.regaliaHeir = null;
    // Wave 11 abdication regency (.regaliarelic): the old heir governs
    // decrees for the successor for a week.
    w.sectRegencies[tn.immortalSect.id] = { regent: ctx.from,
      regentName: ctx.u.name, heir: successorId,
      heirName: successorName, sect: tn.immortalSect.id,
      until: Date.now() + ABDICATION_REGENCY_DAYS * DAY, at: Date.now() };
    n.abdicationRegencies++;
    w.chronicle2.unshift(`👑 ${ctx.u.name} abdicated the ${IMMORTAL_SECTS[tn.immortalSect.id].name} crown to ${successorName}`);
    return R(`👑🏆✨ *ABDICATION — ${ctx.u.name} lays down the ${IMMORTAL_SECTS[tn.immortalSect.id].name} crown and ${successorName} takes it whole!* Regalia inherited (${pieces.map(id => REGALIA[id][1]).join(' · ') || 'none forged'}, set power ${regaliaPower(tn)} — heir power composes it in duels/tourneys), native merit ${meritShare} passes with the crown, both fame and legacy rise. The old heir keeps honour; the new heir decrees: .sectregalia decree <${Object.keys(SECT_DECREES).join('|')}>`,
      ['.sectregalia', '.heirduel']);
  }
  if (sub === 'precedent' || sub === 'cite' || sub === 'citations') {
    const overturned = w.precedents.filter(x => x.outcome === 'overturned').length;
    return R(`👑⚖️📜 *PRECEDENT CITATIONS IN PANELS* — ${w.precedents.length} precedents on record (${overturned} overturned, citable) · citations by you ${n.precedentCitations}\n` +
      (w.precedents.length
        ? w.precedents.slice(-8).map(x => `⚖️ Lot #${x.lot}: ${x.outcome} — ${x.appellantName} appealed ${x.winnerName}'s ruling${x.outcome === 'overturned' ? ' 📜 citable' : ''}`).join('\n') + '\n'
        : 'No appeal decided yet — overturns become citable law (.sectregalia appeal).\n') +
      `Cite in a panel vote: .heirtourney panel vote <lot> disputant|other cite — a cited ruling is precedent-backed, its appeal bond +${citationSurcharge(1)} per citation (.sectregalia appeal composes it).`,
      ['.heirtourney', '.heirset precedent']);
  }
  return R(`👑📜⚖️ *REGALIA INHERITANCE / ABDICATION / CITATIONS* — ${n.crownedHeir ? `Sect Heir of the ${IMMORTAL_SECTS[n.immortalSect.id].name}` : 'not crowned (.heirtourney crown · .heirset trial)'} · regalia ${n.regalia.length}/${Object.keys(REGALIA).length} pieces (power ${regaliaPower(n)}) · successor ${n.regaliaHeir ? `*${n.regaliaHeir.name}*` : 'none designated'} · abdications ${n.abdications} · inheritances ${n.inheritances} · citations ${n.precedentCitations}\n` +
    `Designate a successor (same native sect): .heirinherit designate @sectmate · abdicate (regalia + crown + half merit pass): .heirinherit abdicate\nCite precedent in panels: .heirinherit precedent · vote with law: .heirtourney panel vote <lot> disputant|other cite`,
    ['.heirinherit designate', '.heirinherit precedent', '.sectregalia']);
}, ['regaliainherit', 'abdicateheir']);

// ── Curse drafting pick-phase + curse fusion ─────────────────────────────
cmd('cursefusion', 'Raid curse drafting pick-phase + curse fusion', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const raid = w.guildRaid;
  if (sub === 'pick' || sub === 'nominate') {
    if (!raid) return R('🏷️🌕🗳️ No raid open. S-tag leader: .guildraid open, then draft: .raiddraft open');
    if (!raid.draft || raid.draft.sealed)
      return R('🏷️🌕🗳️ Curse picks land in the drafting pick phase — after .raiddraft open, before the leader seals a curse.');
    if (raid.party[ctx.from] === undefined) return R('🏷️🌕🗳️ Only party members pick curses. Join: .guildraid join');
    const id = (ctx.args[1] || '').toLowerCase(), curse = RAID_CURSES[id];
    if (!curse) return R('Usage: .cursefusion pick <' + Object.keys(RAID_CURSES).join('|') + '> — the seal must honour a standing pick, pool +10%\n' +
      Object.entries(RAID_CURSES).map(([k, [icon, label, desc]]) => `${icon} ${k} — ${label}: ${desc}`).join('\n'));
    if ((raid.bannedCurses || []).includes(id))
      return R(`🏷️🌕🚫 The ${curse[1]} was banned in the curse ban phase (.cursephase) — a banned curse cannot be picked either.`);
    if ((raid.vetoedCurses || []).includes(id))
      return R(`🏷️🌕🛑 The ${curse[1]} was vetoed in the pick phase (.curseveto) — a vetoed curse cannot be picked either.`);
    raid.cursePicks ??= {};
    if (raid.cursePicks[ctx.from])
      return R(`🏷️🌕🗳️ Your pick already stands (${RAID_CURSES[raid.cursePicks[ctx.from]][1]}). The leader seals a picked curse: .raiddraft curse ${raid.cursePicks[ctx.from]}`);
    const distinct = [...new Set(Object.values(raid.cursePicks))];
    if (!distinct.includes(id) && distinct.length >= CURSE_PICK_LIMIT)
      return R(`🏷️🌕🗳️ ${CURSE_PICK_LIMIT} curse candidates stand (${distinct.join(', ')}) — pick one of those, the party chooses its poison from a short list.`);
    raid.cursePicks[ctx.from] = id; n.cursePicks++;
    return R(`🏷️🌕🗳️ *CURSE PICKED — ${ctx.u.name} nominates the ${curse[1]}* (${curse[2]}). Standing picks: ${[...new Set(Object.values(raid.cursePicks))].join(', ')}. The leader's seal must honour a pick and pays pool +10% for it (.raiddraft curse composes the pick phase).`,
      ['.raiddraft', '.cursefusion']);
  }
  if (sub === 'fuse' || sub === 'fusion') {
    if (!raid?.draft?.sealed || !raid.draft.curse)
      return R('🏷️🌕🧬 No sealed curse to fuse into. Draft and seal one first: .raiddraft open → pick/ban/pick → curse');
    if (raid.curseBroken)
      return R('🏷️🌕🧬 The curse already shattered (.raidbanphase rite) — nothing left to fuse.');
    if (raid.draft.fusedCurse)
      return R(`🏷️🌕🧬 The ${RAID_CURSES[raid.draft.curse][1]} already carries the fused ${RAID_CURSES[raid.draft.fusedCurse][1]}. Two curses is the fusion limit — strike: .guildraid strike`);
    if (raid.party[ctx.from] === undefined) return R('🏷️🌕🧬 Only party members work the fusion. Join: .guildraid join');
    const id = (ctx.args[1] || '').toLowerCase(), curse = RAID_CURSES[id];
    if (!curse) return R('Usage: .cursefusion fuse <' + Object.keys(RAID_CURSES).join('|') + '> — two party members, ' + CURSE_FUSION_CRYSTALS + ' crystals each, fuse a second curse into the sealed one (pool +15%, both bite)');
    if (id === raid.draft.curse)
      return R(`🏷️🌕🧬 The ${curse[1]} already rides this raid. Fuse a different curse into it.`);
    if ((raid.bannedCurses || []).includes(id))
      return R(`🏷️🌕🚫 The ${curse[1]} was banned in the curse ban phase — even fusion cannot resurrect it.`);
    raid.curseFusion ??= { target: id, members: {} };
    if (raid.curseFusion.target !== id)
      return R(`🏷️🌕🧬 A fusion of the ${RAID_CURSES[raid.curseFusion.target][1]} already stands (${Object.keys(raid.curseFusion.members).length}/${CURSE_FUSION_MEMBERS}). Answer that rite: .cursefusion fuse ${raid.curseFusion.target}`);
    if (raid.curseFusion.members[ctx.from])
      return R(`🏷️🌕🧬 Your fusion rite already stands (${Object.keys(raid.curseFusion.members).length}/${CURSE_FUSION_MEMBERS}). Another party member must answer: .cursefusion fuse ${id}`);
    if (n.beastCrystals < CURSE_FUSION_CRYSTALS)
      return R(`Curse fusion burns ${CURSE_FUSION_CRYSTALS} beast crystals (have ${n.beastCrystals}).`);
    n.beastCrystals -= CURSE_FUSION_CRYSTALS;
    raid.curseFusion.members[ctx.from] = ctx.u.name;
    const done = Object.keys(raid.curseFusion.members).length;
    if (done < CURSE_FUSION_MEMBERS)
      return R(`🏷️🌕🧬 *CURSE FUSION BEGUN — ${ctx.u.name}* burns ${CURSE_FUSION_CRYSTALS} crystals to fuse the ${curse[1]} into the ${RAID_CURSES[raid.draft.curse][1]} (${done}/${CURSE_FUSION_MEMBERS}). One more party member completes it: .cursefusion fuse ${id}`,
        ['.cursefusion fuse ' + id, '.guildraid strike']);
    raid.draft.fusedCurse = id;
    raid.pool = Math.round(raid.pool * 1.15);
    for (const memberId of Object.keys(raid.curseFusion.members)) {
      const mu = ctx.peace.db.users[memberId];
      if (mu) ensureNovel(mu).curseFusions++;
    }
    raid.curseFusion = null;
    w.chronicle2.unshift(`🏷️🌕🧬 Raid curses fused: ${raid.draft.curse} + ${id}`);
    return R(`🏷️🌕🧬✨ *CURSES FUSED — the ${RAID_CURSES[raid.draft.curse][1]} now carries the ${curse[1]}!* Pool +15% (${fmt(raid.pool)}); every strike answers both bites (.guildraid strike composes the fusion). ${curse[2]}. Breaking the curse (.raidbanphase rite) shatters both.`,
      ['.guildraid strike', '.cursefusion']);
  }
  return R(`🏷️🌕🗳️🧬 *CURSE PICK-PHASE / FUSION* — picks by you ${n.cursePicks} · fusions worked ${n.curseFusions}\n` +
    (raid?.draft
      ? `Draft: stage ${raid.draft.stage} · curse ${raid.draft.curse || 'unsealed'}${raid.draft.fusedCurse ? ' + fused ' + raid.draft.fusedCurse : ''} · picks ${[...new Set(Object.values(raid.cursePicks || {}))].join(', ') || 'none'} · banned ${(raid.bannedCurses || []).join(', ') || 'none'}${raid.curseBroken ? ' · curse broken' : ''}\n`
      : 'No raid draft standing. S-tag leader: .guildraid open → .raiddraft open\n') +
    Object.entries(RAID_CURSES).map(([id, [icon, label, desc]]) => `${icon} ${id} — ${label}: ${desc}`).join('\n') +
    `\nPick a curse candidate in the draft (party, max ${CURSE_PICK_LIMIT} standing; seal honours a pick, pool +10%): .cursefusion pick <id>\nFuse a second curse into the sealed one (${CURSE_FUSION_MEMBERS} party members × ${CURSE_FUSION_CRYSTALS} crystals, pool +15%): .cursefusion fuse <id>`,
    ['.cursefusion pick bloodmoon', '.raiddraft', '.guildraid']);
}, ['cursepick', 'cursefusionrite']);

// ── Tax audits of regents + regency term limits ──────────────────────────
cmd('regentaudit', 'Tax audits of regents + regency term limits', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region;
  const town = (w.mayors[region] ??= { mayor: null, mayorName: null, termAt: 0, election: null, salaryAt: 0 });
  const treasury = (w.treasuries[region] ??= { balance: 0, ledger: [] });
  const tier = citizenTier(n.citizen.lifetime);
  const ledgerTotal = (town.regentLedger || []).reduce((sum, x) => sum + x.amount, 0);
  if (sub === 'audit') {
    if (tier < 1) return R('Visitors do not audit regents. Become a Resident first: .settlement serve');
    if (!town.regent)
      return R(`🏛️👑🔍 No regent stands in ${REGIONS[region].name} to audit. Appointed: .mayortax regent appoint @resident · elected in crisis: .taxappeal election run`);
    if (town.regent === ctx.from)
      return R('🏛️👑🔍 Regents do not audit their own ledger. Citizens do.');
    if (town.regentAuditedFor && town.regentAuditedFor === town.regentSince)
      return R(`🏛️👑🔍 Regent ${town.regentName}'s ledger was already audited this term. The next term opens new books (.regentaudit term).`);
    town.regentAuditedFor = town.regentSince;
    n.regentAudits++;
    const regentUser = ctx.peace.db.users[town.regent];
    if (ledgerTotal > auditThresholdFor(town)) { // wave 12 public ledgers
      const clawback = regentUser
        ? Math.min(regentUser.wallet, regentAuditClawback(ledgerTotal)) : 0;
      if (regentUser) {
        regentUser.wallet -= clawback;
        const rn = ensureNovel(regentUser);
        rn.fame = Math.max(0, rn.fame - 5);
      }
      treasury.balance += clawback;
      // Wave 11 audit appeals (.regentrecall) answer this finding.
      town.lastRegentAudit = { regent: town.regent, regentName: town.regentName,
        clawback, ledgerTotal, at: Date.now(), appealed: false, support: {} };
      treasury.ledger.unshift(`🔍 Regent audit clawed back ${fmt(clawback)} from ${town.regentName}`);
      n.citizen.pts += 10; n.citizen.lifetime += 10; n.fame += 3;
      w.chronicle2.unshift(`🏛️👑🔍 Audit caught heavy-handed regency in ${REGIONS[region].name}`);
      return R(`🏛️👑🔍⚠️ *REGENT AUDIT FINDING — Regent ${town.regentName} moved ${fmt(ledgerTotal)} of town business this term* (${(town.regentLedger || []).map(x => `${x.kind} ${fmt(x.amount)}`).join(' · ') || 'no ledger'}), over the ${fmt(auditThresholdFor(town))} audit line${town.ledgerPublic ? ' (public ledger — .regentappeal)' : ''}. Clawback ${fmt(clawback)} (10%) returns to the treasury (balance ${fmt(treasury.balance)}), regent fame -5. Auditor citizen pts +10, fame +3. Govern lighter, regent.`,
        ['.regentaudit', '.mayorbudget']);
    }
    if (regentUser) ensureNovel(regentUser).fame += 3;
    n.citizen.pts += 5; n.citizen.lifetime += 5;
    return R(`🏛️👑🔍✅ *REGENT AUDIT CLEAN — Regent ${town.regentName} moved ${fmt(ledgerTotal)} this term*, under the ${fmt(auditThresholdFor(town))} line (${(town.regentLedger || []).length} ledgered acts). Regent fame +3, auditor citizen pts +5. The books balance; govern on.`,
      ['.regentaudit', '.mayorbudget']);
  }
  if (sub === 'term' || sub === 'remove') {
    if (!town.regent)
      return R(`🏛️👑 No regent stands in ${REGIONS[region].name}. Appointed: .mayortax regent appoint @resident · elected: .taxappeal election run`);
    const expired = town.regentSince
      && Date.now() - town.regentSince >= REGENT_TERM_DAYS * DAY;
    if (expired) {
      if (tier < 1) return R('Visitors do not end regencies. Become a Resident first: .settlement serve');
      const fallen = town.regentName;
      town.lastRegentRemoval = { regent: town.regent, regentName: fallen,
        reason: 'term', region, at: Date.now(), appealed: false, support: {} };
      town.regent = null; town.regentName = null; town.regentSince = 0;
      town.regentLedger = [];
      w.chronicle2.unshift(`🏛️👑 Regency of ${fallen} ended by term limit in ${REGIONS[region].name}`);
      return R(`🏛️👑⏳ *REGENCY TERM ENDED — ${fallen}'s ${REGENT_TERM_DAYS}-day regency of ${REGIONS[region].name} is over* (term ${town.regentTerms || 1}/${REGENT_TERM_LIMIT} consecutive). An expired regency governs nothing (.mayorbudget/.decree compose the clock). Seat the next hand: .mayortax regent appoint @resident · .taxappeal election run`,
        ['.mayortax regent', '.taxappeal election run']);
    }
    const daysLeft = town.regentSince
      ? Math.max(0, Math.ceil((town.regentSince + REGENT_TERM_DAYS * DAY - Date.now()) / DAY)) : REGENT_TERM_DAYS;
    return R(`🏛️👑⏳ *REGENCY TERM — ${town.regentName} governs ${REGIONS[region].name}* · term ${town.regentTerms || 1}/${REGENT_TERM_LIMIT} consecutive · ${daysLeft} day${daysLeft === 1 ? '' : 's'} left of ${REGENT_TERM_DAYS} · ledgered acts ${fmt(ledgerTotal)}${regentGoverns(w, region, town, town.regent) ? ' · GOVERNING now (crisis/expired mayoral term)' : ' · standing by'}\nAudit the ledger (once a term): .regentaudit audit · term end removes: .regentaudit term`,
      ['.regentaudit audit', '.mayortax regent']);
  }
  return R(`🏛️👑🔍⏳ *REGENT TAX AUDITS / TERM LIMITS — ${REGIONS[region].name}* · mayor ${town.mayor ? `*${town.mayorName}*` : 'none'} · regent ${town.regent ? `*${town.regentName}* (term ${town.regentTerms || 1}/${REGENT_TERM_LIMIT})` : 'none'} · treasury ${fmt(treasury.balance)} · audits by you ${n.regentAudits}\n` +
    (town.regent
      ? `Regent ledger this term: ${fmt(ledgerTotal)} over ${(town.regentLedger || []).length} acts (budget reserves/spends and decrees ledger themselves) — audit line ${fmt(REGENT_AUDIT_THRESHOLD)}, heavy hands claw back 10%.\n`
      : 'No regent ledger stands. A governing regent ledgers every budget/decree act automatically.\n') +
    `Audit the regent (Resident+, once a term): .regentaudit audit · term clock/removal: .regentaudit term\nRegencies last ${REGENT_TERM_DAYS} days, ${REGENT_TERM_LIMIT} consecutive max — appoint/election compose the limit.`,
    ['.regentaudit audit', '.regentaudit term', '.mayortax']);
}, ['regencyaudit', 'regentterm']);

// ── Stable racing leagues + household marriages ──────────────────────────
cmd('stableleague', 'Stable racing leagues + household marriages', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const league = w.stableLeague;
  const myMount = () => n.offspring.filter(o => o.mount)
    .sort((a, b) => mountRaceSpeed(b, j) - mountRaceSpeed(a, j))[0];
  if (sub === 'join' || sub === 'enter') {
    const mount = myMount();
    if (!mount) return R('🐎🏆 No mount in your stable. A mutated beast takes saddle form: .mutlineage mount');
    if (league.entries[ctx.from])
      return R(`🐎🏆 Already entered in the stable league season ${league.season} (${Object.keys(league.entries).length} riders, pool ${league.pool} stones). Race it: .stableleague race`);
    // Wave 11 league divisions (.leaguedivision): entry prices by division.
    const entry = leagueEntryFor(n.leaguePts);
    const division = LEAGUE_DIVISIONS[leagueDivisionFor(n.leaguePts)][1];
    if (j.stones < entry)
      return R(`League entry escrows ${entry} stones (${division}; you hold ${j.stones}).`);
    j.stones -= entry; league.pool += entry;
    league.entries[ctx.from] = { name: ctx.u.name, mountName: mount.name,
      division, entry, at: Date.now() };
    return R(`🐎🏆 *STABLE LEAGUE ENTRY — ${ctx.u.name} on ${mount.name}* (speed ${mountRaceSpeed(mount, j)}, ${division}) enters season ${league.season} for ${entry} escrowed stones (${Object.keys(league.entries).length} riders, pool ${league.pool}). Mount + rider decide, gear stays in the stable. Any entrant starts the race: .stableleague race`,
      ['.stableleague race', '.stableleague']);
  }
  if (sub === 'race' || sub === 'run') {
    const ids = Object.keys(league.entries).filter(id => ctx.peace.db.users[id]);
    if (ids.length < 2)
      return R(`🐎🏆 A league race needs two riders (entered ${ids.length}). Riders join: .stableleague join`);
    if (!league.entries[ctx.from])
      return R('🐎🏆 Only entered riders start the league race. Join: .stableleague join');
    const rows = ids.map(id => {
      const u = ctx.peace.db.users[id], uj = ensureJ(u), un = ensureNovel(u);
      const mount = un.offspring.filter(o => o.mount)
        .sort((a, b) => mountRaceSpeed(b, uj) - mountRaceSpeed(a, uj))[0];
      return { id, name: league.entries[id].name, mount,
        speed: mount ? Math.round(mountRaceSpeed(mount, uj) * (0.9 + ctx.peace.rng() * 0.2)) : 0 };
    }).sort((a, b) => b.speed - a.speed);
    const winner = rows[0];
    const prize = leagueRacePrize(league.pool);
    for (const row of rows) {
      const un = ensureNovel(ctx.peace.db.users[row.id]);
      un.leagueRaces++; un.mountRaces++;
      un.leaguePts += row.id === winner.id ? 3 : 1;
    }
    const wn = ensureNovel(ctx.peace.db.users[winner.id]);
    wn.leagueWins++; wn.mountRaceWins++; wn.fame += 8;
    ensureJ(ctx.peace.db.users[winner.id]).stones += prize;
    if (winner.mount) {
      winner.mount.power += 20;
      syncOffspring(ensureJ(ctx.peace.db.users[winner.id]), wn);
    }
    const season = league.season;
    league.entries = {}; league.pool = 0; league.season++;
    w.chronicle2.unshift(`🐎🏆 ${winner.name} won stable league season ${season}`);
    return R(`🐎🏆🏁 *STABLE LEAGUE SEASON ${season} — ${winner.name}${winner.mount ? `'s ${winner.mount.name}` : ''} takes the course!*\n${rows.map((r, i) => `${i + 1}. ${r.name} — speed ${r.speed}`).join('\n')}\nPrize ${prize} stones (90% pool), fame +8, mount power +20, league pts +3 (field +1). Season ${league.season} entries open: .stableleague join`,
      ['.stableleague join', '.mountrace']);
  }
  if (sub === 'marry' || sub === 'propose' || sub === 'accept' || sub === 'divorce') {
    const action = sub === 'marry' ? (ctx.args[1] || '').toLowerCase() : sub;
    if (action === 'divorce') {
      if (!n.household?.spouse) return R('🧎💍 Your house stands unmarried. Propose: .stableleague marry propose @householder');
      const spouse = ctx.peace.db.users[n.household.spouse.id];
      const spouseHouse = n.household.spouse.houseName;
      // Wave 12 dowry escrows (.leagueplayoff): unreleased escrow
      // refunds its payer when the marriage dissolves.
      for (const [payer, esc] of Object.entries(w.dowryEscrows || {}))
        if (payer === ctx.from || esc.to === ctx.from) {
          const payerUser = ctx.peace.db.users[payer];
          if (payerUser) ensureJ(payerUser).stones += esc.amount;
          delete w.dowryEscrows[payer];
        }
      if (spouse) {
        const sn = ensureNovel(spouse);
        if (sn.household?.spouse?.id === ctx.from) sn.household.spouse = null;
      }
      n.household.spouse = null;
      return R(`🧎💔 *HOUSEHOLD MARRIAGE DISSOLVED — ${n.household.name} and ${spouseHouse} part.* The training alliance ends (.mountrace household train); both houses keep their power.`);
    }
    if (!n.household)
      return R('🧎💍 Household marriages ally founded houses. Found yours: .mountrace household found <name>');
    if (n.household.spouse)
      return R(`🧎💍 *${n.household.name}* is already married to ${n.household.spouse.houseName}. Divorce first: .stableleague marry divorce`);
    if (action === 'propose') {
      const target = ctx.mentions[0] ? ctx.peace.db.users[ctx.mentions[0]] : null;
      if (!target) return R('Usage: .stableleague marry propose @householder — ally two servant households');
      if (ctx.mentions[0] === ctx.from) return R('🧎💍 A house does not marry itself. Name another householder.');
      const tn = ensureNovel(target);
      if (!tn.household)
        return R(`🧎💍 ${target.name} keeps no household to marry into. They found one: .mountrace household found <name>`);
      if (tn.household.spouse)
        return R(`🧎💍 *${tn.household.name}* is already married to ${tn.household.spouse.houseName}.`);
      n.householdProposal = { to: ctx.mentions[0], toName: target.name, at: Date.now() };
      return R(`🧎💍📜 *HOUSEHOLD MARRIAGE PROPOSED — ${n.household.name} (${ctx.u.name}) asks ${tn.household.name} (${target.name}) for alliance.* Married houses train deeper together (+${marriageTrainBonus(tn.household.rankTier || 0)} servant-form power a drill — .mountrace household train composes it).\n${target.name} answers: .stableleague marry accept`,
        ['.stableleague marry accept', '.stableleague']);
    }
    if (action === 'accept') {
      const proposer = Object.entries(ctx.peace.db.users)
        .find(([, u]) => ensureNovel(u).householdProposal?.to === ctx.from);
      if (!proposer) return R('🧎💍 No household marriage proposal waits on your house. Propose one: .stableleague marry propose @householder');
      const [proposerId, proposerUser] = proposer;
      const pn = ensureNovel(proposerUser);
      if (!pn.household || pn.household.spouse) {
        pn.householdProposal = null;
        return R('🧎💍 That proposal has lapsed — the proposing house is gone or married.');
      }
      pn.householdProposal = null;
      pn.household.spouse = { id: ctx.from, name: ctx.u.name,
        houseName: n.household.name, rankTier: n.household.rankTier || 0, at: Date.now() };
      n.household.spouse = { id: proposerId, name: proposerUser.name,
        houseName: pn.household.name, rankTier: pn.household.rankTier || 0, at: Date.now() };
      pn.householdMarriages++; n.householdMarriages++;
      pn.fame += 8; n.fame += 8;
      w.chronicle2.unshift(`🧎💍 ${pn.household.name} married ${n.household.name}`);
      return R(`🧎💍✨ *HOUSEHOLDS MARRIED — ${pn.household.name} 💍 ${n.household.name}!* Two servant houses, one alliance: fame +8 both, and household training now drills servant-form beasts +${marriageTrainBonus(n.household.rankTier || 0)}/${marriageTrainBonus(pn.household.rankTier || 0)} deeper for each house (.mountrace household train composes the marriage). The stable and the servants approve.`,
        ['.mountrace household train', '.stableleague']);
    }
    return R('Usage: .stableleague marry propose @householder · accept · divorce');
  }
  const entries = Object.values(league.entries);
  return R(`🐎🏆🧎💍 *STABLE LEAGUE / HOUSEHOLD MARRIAGES* — season ${league.season} · pool ${league.pool} stones · riders ${entries.length} · your league pts ${n.leaguePts} (races ${n.leagueRaces}, wins ${n.leagueWins}) · household ${n.household ? `${n.household.name}${n.household.spouse ? ` 💍 ${n.household.spouse.houseName}` : ' (unmarried)'}` : 'none (.mountrace household found <name>)'}\n` +
    (entries.length
      ? entries.map(e => `🐎 ${e.name} on ${e.mountName}`).join('\n') + '\n'
      : 'No riders entered this season.\n') +
    `Enter the league (${LEAGUE_ENTRY} stones escrowed, fastest mount+rider takes 90% pool): .stableleague join · race: .stableleague race\nMarry houses: .stableleague marry propose @householder · accept · divorce`,
    ['.stableleague join', '.stableleague marry propose', '.mountrace']);
}, ['racingleague', 'householdmarriage']);

// ── Patent expiry + booster variants per poison ──────────────────────────
cmd('patentterm', 'Patent expiry/renewal + vaccine booster variants per poison', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'renew') {
    const name = ctx.args.slice(1).join(' ').trim();
    const patent = name ? w.patents[name.toLowerCase()]
      : Object.values(w.patents).find(pt => pt.owner === ctx.from);
    if (!patent) return R('Usage: .patentterm renew <your patent name> — extends the term ' + PATENT_TERM_DAYS + ' days for ' + PATENT_RENEW_COST + ' stones');
    if (patent.owner !== ctx.from)
      return R(`☠️📜 *${patent.name}* is ${patent.ownerName}'s patent — only the holder renews it.`);
    if (j.stones < PATENT_RENEW_COST)
      return R(`Renewing ${patent.name} costs ${PATENT_RENEW_COST} stones (you hold ${j.stones}).`);
    j.stones -= PATENT_RENEW_COST;
    patent.expiresAt = Math.max(Date.now(), patent.expiresAt || 0) + PATENT_TERM_DAYS * DAY;
    n.patentRenewals++; n.fame += 2;
    return R(`☠️📜🔄✨ *PATENT RENEWED — ${patent.name}* now taxes foreign furnaces until ${new Date(patent.expiresAt).toDateString()} (royalty ${PATENT_ROYALTY}/brew, licenses and suits live again — .antidote brew composes the term). Paid ${PATENT_RENEW_COST} stones, fame +2.`,
      ['.patentterm', '.poisonpatent']);
  }
  if (sub === 'booster' || sub === 'variant') {
    const strain = (ctx.args[1] || '').toLowerCase(), variant = POISON_STRAINS[strain];
    if (!variant)
      return R('Usage: .patentterm booster <' + Object.keys(POISON_STRAINS).join('|') + '> — a variant booster against one poison strain\n' +
        Object.entries(POISON_STRAINS).map(([id, [icon, label, recipe]]) =>
          `${icon} ${id} — ${label}, answered by a ${ANTIDOTE_RECIPES[recipe].name} dose`).join('\n'));
    if (!n.vaccine.level)
      return R('💉 Variant boosters deepen a started vaccine course. Vaccinate first: .patentsuit vaccine');
    n.vaccine.variants ??= {};
    if ((n.vaccine.variants[strain] || 0) >= VARIANT_BOOSTER_MAX)
      return R(`💉 ${variant[1]} variant course complete (${VARIANT_BOOSTER_MAX}/${VARIANT_BOOSTER_MAX}, +${Math.round(variantResistance(n, strain) * 100)}% against that strain).`);
    const doseAt = n.antidotes.findIndex(d => d.id === variant[2]);
    if (doseAt < 0)
      return R(`💉 A ${variant[1]} variant dose is brewed from a carried ${ANTIDOTE_RECIPES[variant[2]].name}. Brew one: .antidote brew ${variant[2]}, then .patentterm booster ${strain}`);
    if (j.mats.herbs < 10)
      return R(`A variant booster burns 10 herbs with the dose (have ${j.mats.herbs}).`);
    if (!spendEnergy(j, 12)) return R(`⚡ Need 12 energy (have ${j.energy}).`);
    n.antidotes.splice(doseAt, 1); j.mats.herbs -= 10;
    n.vaccine.variants[strain] = (n.vaccine.variants[strain] || 0) + 1;
    n.impurity = Math.min(150, n.impurity + 3);
    const cleansed = noteCleansing(n);
    return R(`💉🧬✨ *VARIANT BOOSTER — ${variant[1]} ${n.vaccine.variants[strain]}/${VARIANT_BOOSTER_MAX}* (impurity +3 → ${n.impurity}). Resistance against ${variant[1]}-coated weapons now ${Math.round(poisonResistanceFor(n, strain) * 100)}% total (+${Math.round(variantResistance(n, strain) * 100)}% variant — .poisoncraft strike composes the strain). Other strains still answer to their own variants.${cleansed}`,
      ['.patentterm', '.poisoncraft']);
  }
  const patents = Object.values(w.patents);
  return R(`☠️📜⏳💉🧬 *PATENT EXPIRY / VARIANT BOOSTERS* — renewals by you ${n.patentRenewals} · vaccine Lv${n.vaccine.level}/3 + ${n.vaccine.boosters || 0} boosters · poison resistance ${Math.round(poisonResistanceFor(n) * 100)}%\n` +
    (patents.length
      ? patents.map(pt => `📜 ${pt.name} — ${pt.ownerName} · ${patentActive(pt) ? `live until ${new Date(pt.expiresAt).toDateString()}` : 'EXPIRED (public formula)'}`).join('\n') + '\n'
      : 'No patents standing. Register one: .poisonpatent patent <name>\n') +
    Object.entries(POISON_STRAINS).map(([id, [icon, label, recipe]]) =>
      `${icon} ${id} ${label} — variant ${(n.vaccine.variants?.[id] || 0)}/${VARIANT_BOOSTER_MAX} (+${Math.round(variantResistance(n, id) * 100)}%), dose: ${ANTIDOTE_RECIPES[recipe].name}`).join('\n') +
    `\nRenew your patent (${PATENT_RENEW_COST} stones, +${PATENT_TERM_DAYS} days): .patentterm renew <name> · variant booster (matching antidote + 10 herbs): .patentterm booster <strain>`,
    ['.patentterm booster venom', '.poisonpatent']);
}, ['patentexpiry', 'variantbooster']);

// ── Gen9 void beasts + syndicate dividends ───────────────────────────────
cmd('petvoid', 'Pet ninth-generation void beasts + syndicate dividends', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'fuse') {
    const ready = n.offspring.filter(o => o.gen === 8);
    if (ready.length < 2)
      return R(`🐾🕳️ Void fusion needs TWO eighth-generation dao offspring — you have ${ready.length}. Fuse gen7 source beasts first: .petdao fuse <name>`);
    if (n.beastCrystals < 150)
      return R(`Void fusion burns 150 beast crystals (have ${n.beastCrystals}). Higher world: .higherworld explore`);
    const [a, b] = ready.slice(-2);
    const name = ctx.args.slice(1).join(' ') || 'Void';
    n.beastCrystals -= 150;
    n.offspring = n.offspring.filter(o => o !== a && o !== b);
    const form = gen9Form(a.lineage, b.lineage);
    const beast = { name, form, gen: 9, lineage: `${a.lineage}+${b.lineage}`,
      parents: [a.name, b.name], power: voidFusionPower(a.power, b.power),
      xp: 0, evolutions: 1, branch2: 'void',
      ...(a.mutation || b.mutation
        ? { mutation: (a.mutation?.level || 0) >= (b.mutation?.level || 0) ? a.mutation : b.mutation }
        : {}) };
    n.offspring.push(beast); syncOffspring(j, n);
    n.voidBeasts++;
    const got = capStat(j, 'wil', 8);
    n.fame += 40;
    return R(`🐾🕳️👑 *NINTH-GENERATION VOID BEAST — ${name}, the ${form}!* ${a.name} and ${b.name} step off the Dao into what was before it: power ${beast.power}, pedigree value ${pedigreeValue(beast)}, fighting beside you. Your WIL +${got} (bond, capped), fame +40.`,
      ['.petvoid', '.petdao']);
  }
  if (sub === 'dividend' || sub === 'dividends' || sub === 'claim') {
    const argAt = sub === 'claim' ? 1 : 2;
    const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[argAt]))
      || w.studSyndicates.find(x => x.members[ctx.from] && (x.dividendPool || 0) > 0);
    if (!lot)
      return R('Usage: .petvoid dividend claim <syndicateLot#> — shareholders draw the pooled hire remainder. Syndicates: .petsource syndicate');
    if (!lot.members[ctx.from])
      return R(`🐾💎 You hold no share in syndicate #${lot.id}. Buy a seat: .petsource syndicate join ${lot.id} · or a traded share: .petdao share`);
    const pool = lot.dividendPool || 0;
    const members = Object.keys(lot.members);
    const share = syndicateDividendShare(pool, members.length);
    if (share < 1)
      return R(`🐾💎 Syndicate #${lot.id}'s dividend pool holds ${pool} stones — hires fill it with the unsplit remainder (.petsource syndicate hire). Nothing to draw yet.`);
    lot.dividendPool = pool - share * members.length;
    for (const id of members) {
      const mu = ctx.peace.db.users[id];
      if (mu) ensureJ(mu).stones += share;
    }
    n.dividendsClaimed += share;
    return R(`🐾💎✨ *SYNDICATE DIVIDENDS PAID — syndicate #${lot.id} (${lot.stud.name})* pays ${share} stones to each of ${members.length} shareholders from the ${pool}-stone dividend pool (remainder ${lot.dividendPool} stays pooled). Hire fees split at the gate; dividends settle the rest (.petsource syndicate hire composes the pool).`,
      ['.petsource syndicate', '.petvoid']);
  }
  const gen8 = n.offspring.filter(o => o.gen === 8).length;
  const myLots = w.studSyndicates.filter(l => l.members[ctx.from]);
  return R(`🐾🕳️💎 *VOID BEASTS / SYNDICATE DIVIDENDS* — beast crystals ${n.beastCrystals} · gen8 dao ${gen8} (void fusion needs 2 + 150 crystals) · void beasts bred ${n.voidBeasts} · dividends claimed ${n.dividendsClaimed} stones\n` +
    (n.offspring.length
      ? n.offspring.map((o, i) => `${i + 1}. ${o.name} — ${o.form} · gen ${o.gen} · power ${o.power} · pedigree ${pedigreeValue(o)}`).join('\n') + '\n'
      : 'No offspring. The line starts at .petbreed breed <name>.\n') +
    (myLots.length
      ? myLots.map(l => `💎 Syndicate #${l.id} ${l.stud.name} — dividend pool ${l.dividendPool || 0} stones · claim: .petvoid dividend claim ${l.id}`).join('\n') + '\n'
      : 'No syndicate shares held. Join one: .petsource syndicate join <lot>\n') +
    `Fuse void: .petvoid fuse <name> · draw dividends: .petvoid dividend claim <lot>`,
    ['.petvoid fuse Void', '.petsource syndicate']);
}, ['voidbeast', 'syndicatedividend']);

// ── Guild hall upgrades + underwriting pools ─────────────────────────────
cmd('hallpool', 'Hunter guild hall upgrades + underwriting pools', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const hall = w.hunterHall;
  hall.upgrades ??= {};
  const pool = w.underwritingPool;
  if (sub === 'upgrade' || sub === 'build') {
    if (!n.hunterGuild) return R('🎯🏛️ Hall upgrades are guild work. Join: .hunterguild join');
    const id = (ctx.args[1] || '').toLowerCase(), upgrade = HALL_UPGRADES[id];
    if (!upgrade)
      return R('Usage: .hallpool upgrade <' + Object.keys(HALL_UPGRADES).join('|') + '>\n' +
        Object.entries(HALL_UPGRADES).map(([k, [cost, level, icon, label, desc]]) =>
          `${icon} ${k} — ${label} · ${cost} stones · hall Lv${level}+ · ${desc}${hall.upgrades[k] ? ' ✅ built' : ''}`).join('\n'));
    const [cost, level, icon, label, desc] = upgrade;
    if (hall.upgrades[id])
      return R(`🎯🏛️ ${icon} *${label}* already stands in the guild hall. ${desc} (.vendettaboard claim composes it).`);
    if (hall.level < level)
      return R(`🎯🏛️ The ${label} needs guild hall Lv${level} (hall is Lv${hall.level}). Raise it: .hunterhall contribute <stones>`);
    if (j.stones < cost)
      return R(`Building the ${label} costs ${cost} stones (you hold ${j.stones}).`);
    j.stones -= cost;
    hall.upgrades[id] = true;
    n.hallUpgradesBought++; n.hunterPts += 3; w.hunterGuild.pts += 3;
    w.chronicle2.unshift(`🎯🏛️ Guild hall gained the ${label}`);
    return R(`🎯🏛️✨ *HALL UPGRADE BUILT — ${icon} ${label}* rises in the Lv${hall.level} guild hall for ${cost} stones. ${desc} — composed into every bounty claim. Hunter standing +3.`,
      ['.hallpool', '.hunterhall']);
  }
  if (sub === 'pool' || sub === 'contribute' || sub === 'underwrite') {
    const action = sub === 'pool' ? (ctx.args[1] || '').toLowerCase() : sub;
    const argAt = sub === 'pool' ? 2 : 1;
    if (!n.hunterGuild) return R('🎯🛡️ The underwriting pool is guild work. Join: .hunterguild join');
    if (action === 'contribute' || action === 'fund') {
      const amount = parseInt(ctx.args[argAt]) || 0;
      if (amount < 100)
        return R('Usage: .hallpool pool contribute <stones≥100> — fund the mutual cover that underwrites bonded hunts');
      if (j.stones < amount)
        return R(`Contributing ${amount} stones to the pool (you hold ${j.stones}).`);
      j.stones -= amount;
      pool.balance += amount;
      pool.contributors[ctx.from] = (pool.contributors[ctx.from] || 0) + amount;
      n.poolContributions++; n.hunterPts += 2; w.hunterGuild.pts += 2;
      return R(`🎯🛡️💰 *UNDERWRITING POOL FUNDED — ${ctx.u.name} contributes ${amount} stones* (pool ${pool.balance}, your stake ${pool.contributors[ctx.from]}). The pool now underwrites bonded hunts: .hallpool pool underwrite <bounty#> — cover pays forfeits, fees return to the pool (.vendettaboard claim settles it). Standing +2.`,
        ['.hallpool', '.hunterhall']);
    }
    if (action === 'underwrite' || action === 'cover') {
      const bounty = w.bounties.find(x => x.id === parseInt(ctx.args[argAt]));
      if (!bounty || !bounty.bond)
        return R('Usage: .hallpool pool underwrite <bounty#> — the pool covers a bonded hunt: forfeit paid on failure, cover + fee back on success. Bonded bounties: .hallpool');
      if (bounty.bondHunter === ctx.from)
        return R('🎯🛡️ Nobody pools cover over their own bond. Another hunter calls the pool in.');
      if (bounty.poster === ctx.from || bounty.target === ctx.from)
        return R('🎯🛡️ Poster and marked head do not call pool cover on the hunt between them.');
      if (bounty.underwriter || bounty.poolUnderwriter)
        return R(`🎯🛡️ Bounty #${bounty.id}'s bond is already underwritten${bounty.underwriterName ? ` by ${bounty.underwriterName}` : ' by the pool'}.`);
      // Wave 12 pool solvency reports (.hallcapstone): an insolvent
      // filed report bars new pool cover until a sound one replaces it.
      if (pool.solvencyReport && pool.solvencyReport.ratio < 1)
        return R(`🎯🛡️📉 The pool's filed solvency report reads INSOLVENT (ratio ${pool.solvencyReport.ratio} — .hallcapstone solvency). New pool cover is barred until the pool is funded and a solvent report filed: .hallpool pool contribute <stones> · .hallcapstone solvency file`);
      const cover = underwritingCover(bounty.bond);
      // Wave 11 pool reinsurance (.halltier): a standing reinsurer
      // backstops the shortfall the pool balance cannot escrow.
      const shortfall = Math.max(0, cover - pool.balance);
      if (shortfall && !(pool.reinsurance?.cover >= shortfall))
        return R(`Pool cover for bounty #${bounty.id} escrows ${cover} stones (pool holds ${pool.balance}). Fund it: .hallpool pool contribute <stones> · or reinsure the pool: .halltier reinsure <stones>`);
      pool.balance -= Math.min(pool.balance, cover);
      bounty.poolUnderwriter = true; bounty.poolCover = cover;
      if (shortfall) bounty.poolReinsured = shortfall;
      return R(`🎯🛡️✨ *POOL COVER POSTED — the underwriting pool covers bounty #${bounty.id}* (${bounty.bondHunterName || 'the hunter'}'s ${bounty.bond}-stone bond on ${bounty.targetName}, called in by ${ctx.u.name}). Escrowed cover ${cover} stones (pool left ${pool.balance}${bounty.poolReinsured ? `, reinsurance backstops ${bounty.poolReinsured} — .halltier` : ''}): failure pays the forfeit and the hunter's bond returns whole; success returns cover + ${underwritingFee(bounty.bond) * (1 + hallUpgradeTier(hall, 'vault'))} fee to the pool (.vendettaboard claim settles it).`,
        ['.hallpool', '.vendettaboard']);
    }
    return R('Usage: .hallpool pool contribute <stones> · .hallpool pool underwrite <bounty#>');
  }
  const bonded = w.bounties.filter(b => b.bond);
  return R(`🎯🏛️🛡️💰 *HALL UPGRADES / UNDERWRITING POOL* — hall Lv${hall.level}/5 (fund ${hall.fund}) · pool ${pool.balance} stones (${Object.keys(pool.contributors).length} contributors, your stake ${pool.contributors[ctx.from] || 0}) · upgrades bought by you ${n.hallUpgradesBought}\n` +
    Object.entries(HALL_UPGRADES).map(([id, [cost, level, icon, label, desc]]) =>
      `${hall.upgrades[id] ? '✅' : hall.level >= level ? '▫️' : '🔒'} ${icon} ${label} — ${cost} stones · hall Lv${level}+ · ${desc}`).join('\n') + '\n' +
    (bonded.length
      ? bonded.map(b => `#${b.id} ${b.stones} stones on *${b.targetName}* · bond ${b.bond}${b.underwriter ? ` · 🛡️ ${b.underwriterName}` : b.poolUnderwriter ? ' · 🛡️ pool cover' : ' · pool-underwrite it: .hallpool pool underwrite ' + b.id}`).join('\n') + '\n'
      : 'No bonded bounties standing. Contract + bond a hunt: .hunterguild contract <#> · .hunterrank bond <#> <stones>\n') +
    `Build an upgrade: .hallpool upgrade <id> · fund the pool (≥100): .hallpool pool contribute <stones> · pool cover: .hallpool pool underwrite <bounty#>`,
    ['.hallpool upgrade infirmary', '.hallpool pool contribute 500', '.hunterhall']);
}, ['hallupgrade', 'underwritingpool']);

// ── Treaty ratification votes + authentication guild ranks ───────────────
cmd('treatyratify', 'Heir-war treaty ratification votes + authentication guild ranks', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'ratify' || sub === 'vote') {
    const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
    if (!treaty)
      return R('👑🌑🕊️ No live treaty to ratify. Propose and sign peace first: .heirpact treaty propose → other camp accepts');
    if (!n.heirFaction)
      return R('👑🌑🕊️ Ratification is succession-camp business. Join: .heirfaction join true|rival');
    if (treaty.ratified)
      return R(`👑🌑🕊️✅ The treaty already stands ratified by both camps until ${new Date(treaty.until).toDateString()} — breaches fine ${TREATY_RATIFIED_FINE_PTS} camp pts (.treatylaw enforce).`);
    treaty.ratifications ??= {};
    if (treaty.ratifications[n.heirFaction])
      return R(`👑🌑🕊️ The ${HEIR_FACTIONS[n.heirFaction][1]} already ratified (by ${treaty.ratifications[n.heirFaction].name}). The other camp's vote seals it: .treatyratify ratify`);
    treaty.ratifications[n.heirFaction] = { by: ctx.from, name: ctx.u.name, at: Date.now() };
    const camps = Object.keys(treaty.ratifications);
    if (camps.length < 2)
      return R(`👑🌑🕊️🗳️ *TREATY RATIFIED BY THE ${HEIR_FACTIONS[n.heirFaction][1].toUpperCase()} — ${ctx.u.name} votes the peace into law* (1/2 camps). The ${HEIR_FACTIONS[n.heirFaction === 'true' ? 'rival' : 'true'][1]} ratifies to extend the peace +2 days and raise the breach fine to ${TREATY_RATIFIED_FINE_PTS}: .treatyratify ratify`,
        ['.treatyratify ratify', '.heirpact']);
    treaty.ratified = true;
    treaty.until += 2 * DAY;
    for (const camp of camps) {
      const voter = ctx.peace.db.users[treaty.ratifications[camp].by];
      if (voter) {
        const vn = ensureNovel(voter);
        vn.treatyRatifications++; vn.fame += 4; vn.legacyPts += 2;
      }
    }
    w.chronicle2.unshift(`👑🌑🕊️✅ Heir-war treaty ratified by both camps`);
    return R(`👑🌑🕊️✅✨ *TREATY RATIFIED — both camps vote the peace into law!* ${treaty.trueName} × ${treaty.rivalName} now holds until ${new Date(treaty.until).toDateString()} (+2 days), breaches fine ${TREATY_RATIFIED_FINE_PTS} camp pts instead of ${TREATY_FINE_PTS} (.treatylaw enforce composes ratification), ratifiers fame +4 and legacy +2. Signed peace was a promise; ratified peace is law.`,
      ['.heirpact', '.heirfaction contribute 5']);
  }
  if (sub === 'auth' || sub === 'promote' || sub === 'rank') {
    const action = sub === 'auth' ? (ctx.args[1] || '').toLowerCase() : sub;
    if (action === 'promote' || action === 'trial') {
      if (!n.authGuild) return R('🕊️🔏 Guild ranks are for guild members. Join: .heirpact join');
      const earned = authRankTierFor(n.authentications);
      if (n.authRankTier >= earned)
        return R(`🕊️🔏🏅 *${AUTH_RANKS[n.authRankTier][1]}* (stamps ${n.authentications}, score ${authenticationScore(j, n)}, stamp fee ${authFeeFor(n.authRankTier)} stones) — next rank ${AUTH_RANKS[n.authRankTier + 1] ? `${AUTH_RANKS[n.authRankTier + 1][1]} at ${AUTH_RANKS[n.authRankTier + 1][0]} stamps` : 'is the summit'}. Stamp fragments: .heirpact authenticate <lot>`);
      // Wave 11 auth rank trials (.treatysunset): Seal Master and
      // above are trial-gated; Stamp Keeper stays stamp-earned.
      if (n.authRankTier + 1 >= 2 && n.authTrialCredit < n.authRankTier + 1)
        return R(`🕊️🔏🏅 ${AUTH_RANKS[n.authRankTier + 1][1]} is trial-gated — pass the rank trial first (score ${authTrialScoreFor(n.authRankTier + 1)}+): .treatysunset auth trial`);
      if (!spendEnergy(j, 15)) return R(`⚡ Need 15 energy for the rank trial (have ${j.energy}).`);
      n.authRankTier++;
      n.fame += 6;
      w.chronicle2.unshift(`🕊️🔏🏅 ${ctx.u.name} promoted to ${AUTH_RANKS[n.authRankTier][1]}`);
      return R(`🕊️🔏🏅✨ *AUTHENTICATION GUILD PROMOTION — ${ctx.u.name}, ${AUTH_RANKS[n.authRankTier][1]}!* Stamps ${n.authentications} proven at trial, fame +6. Guild score now ${authenticationScore(j, n)} (+5 a rank — forgeries break harder, .heirpact authenticate composes it) and sellers pay a ${authFeeFor(n.authRankTier)}-stone stamp fee.`,
        ['.treatyratify', '.heirpact']);
    }
    return R(`🕊️🔏🏅 *AUTHENTICATION GUILD RANKS* — ${n.authGuild ? `${AUTH_RANKS[n.authRankTier][1]} · stamps ${n.authentications} · score ${authenticationScore(j, n)} · stamp fee ${authFeeFor(n.authRankTier)} stones` : 'not a member (.heirpact join)'}\n` +
      AUTH_RANKS.map(([need, label], i) =>
        `${i === n.authRankTier && n.authGuild ? '👉' : i <= authRankTierFor(n.authentications) ? '✅' : '▫️'} ${label} — ${need} stamps · score +${i * 5} · fee ${authFeeFor(i)}`).join('\n') +
      `\nPromotion trial (stamps earned): .treatyratify auth promote · stamp a fragment: .heirpact authenticate <lot>`,
      ['.treatyratify auth promote', '.heirpact']);
  }
  const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
  return R(`👑🌑🕊️🗳️🔏🏅 *TREATY RATIFICATION / AUTH GUILD RANKS* — camp ${n.heirFaction ? HEIR_FACTIONS[n.heirFaction][1] : 'none (.heirfaction join true|rival)'} · ratifications by you ${n.treatyRatifications} · auth guild ${n.authGuild ? `${AUTH_RANKS[n.authRankTier][1]} (score ${authenticationScore(j, n)}, stamps ${n.authentications})` : 'not joined (.heirpact join)'}\n` +
    (treaty
      ? `🕊️ Treaty ${treaty.trueName} × ${treaty.rivalName} until ${new Date(treaty.until).toDateString()} — ${treaty.ratified ? `✅ RATIFIED (breach fine ${TREATY_RATIFIED_FINE_PTS} pts)` : `provisional, ratified by ${Object.keys(treaty.ratifications || {}).join(' + ') || 'neither camp'} (breach fine ${TREATY_FINE_PTS} pts; both camps ratify for +2 days and the harder fine)`}\n`
      : 'No treaty live. Propose peace: .heirpact treaty propose\n') +
    `Ratify (one vote per camp): .treatyratify ratify · auth ranks: .treatyratify auth · promote: .treatyratify auth promote`,
    ['.treatyratify ratify', '.treatyratify auth', '.heirpact']);
}, ['treatyvote', 'authrank']);


// ── Wave 11: relics, overruling, vetoes, recalls, divisions, ────────────
// compulsory licenses, gen10, hall tiers, sunsets. Regalia relic
// auctions/abdication regencies, precedent overruling/citation chains,
// curse pick-phase vetoes/fusion ultimates, regent recall elections/
// audit appeals, league divisions/marriage dowries, patent compulsory
// licensing/variant cross-resistance, gen10 origin-void fusion/dividend
// reinvestment, hall upgrade tiers/pool reinsurance, treaty sunset
// clauses/auth rank trials. All composed into wave 1–10 state: listed
// relics leave heir power until won, abdication regents decree for the
// successor, overruled law discounts and cites no more, deep citation
// chains bond appeals dearer, vetoed curses cannot pick or seal, fused
// curses spend into ultimates, recalled regents govern nothing, audit
// appeals refund clawbacks, divisions price league entry, dowries
// deepen household training, compulsory licenses waive royalties and
// evidence, completed variants cross-resist, reinvested dividends
// weight hire splits, hall tiers deepen claim settlement, reinsurance
// backstops pool cover, sunsets shorten treaties, rank trials gate
// higher auth ranks and deepen guild score. VIP dormant, gear
// combat-only (races/raids/duels grade the body), body levels.

// ── Regalia relic auctions + abdication regencies ────────────────────────
cmd('regaliarelic', 'Regalia relic auctions + abdication regencies', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const regency = Object.values(w.sectRegencies)
    .find(r => r.regent === ctx.from && r.until > Date.now());
  if (sub === 'list' || sub === 'auction' || sub === 'sell') {
    const id = (ctx.args[1] || '').toLowerCase(), piece = REGALIA[id];
    const reserve = parseInt(ctx.args[2]) || 0;
    if (!piece || reserve < 50)
      return R('Usage: .regaliarelic list <' + Object.keys(REGALIA).join('|') + '> <reserveStones≥50> — auction a regalia piece you wear');
    if (!n.regalia.includes(id))
      return R(`👑🏺 You do not wear the ${piece[1]}. Forge regalia first: .sectregalia forge ${id}`);
    if (w.relicAuctions.some(l => l.seller === ctx.from && l.piece === id))
      return R(`👑🏺 Your ${piece[1]} already stands at relic auction.`);
    n.regalia = n.regalia.filter(x => x !== id); // escrowed: heir power falls
    const lot = { id: w.seq++, piece: id, seller: ctx.from,
      sellerName: ctx.u.name, price: reserve, bidder: null, bidderName: null,
      at: Date.now() };
    w.relicAuctions.push(lot); n.relicAuctions++;
    return R(`👑🏺🔨 *REGALIA RELIC AUCTION #${lot.id} — the ${piece[1]}* stands escrowed by ${ctx.u.name} at ${reserve} stones (heir power now ${n.immortalSect.id ? heirDuelPower(ctx.u, n) : regaliaPower(n)} without it). Bidders who lack the piece bid escrowed stones: .regaliarelic bid ${lot.id} <stones> · seller closes: .regaliarelic close ${lot.id}`,
      ['.regaliarelic bid ' + lot.id, '.sectregalia']);
  }
  if (sub === 'bid') {
    const lot = w.relicAuctions.find(x => x.id === parseInt(ctx.args[1]));
    const amount = parseInt(ctx.args[2]) || 0;
    if (!lot || !amount) return R('Usage: .regaliarelic bid <lot#> <stones> — relic auctions: .regaliarelic');
    if (lot.seller === ctx.from) return R('👑🏺 No bidding on your own relic.');
    if (n.regalia.includes(lot.piece))
      return R(`👑🏺 The ${REGALIA[lot.piece][1]} already rests on you — a second piece sings no louder (regalia power ${regaliaPower(n)}).`);
    const min = lot.bidder ? Math.ceil(lot.price * 1.1) : lot.price;
    if (amount < min) return R(`Minimum bid ${min} stones (10% increments).`);
    if (j.stones < amount) return R(`You hold ${j.stones} stones; ${amount} escrows while you lead.`);
    if (lot.bidder) {
      const prev = ctx.peace.db.users[lot.bidder];
      if (prev) ensureJ(prev).stones += lot.price;
    }
    j.stones -= amount; lot.price = amount;
    lot.bidder = ctx.from; lot.bidderName = ctx.u.name;
    return R(`👑🏺 Leading relic auction #${lot.id} (the ${REGALIA[lot.piece][1]}) at ${amount} stones, escrowed. Seller closes: .regaliarelic close ${lot.id}`,
      ['.regaliarelic']);
  }
  if (sub === 'close') {
    const lot = w.relicAuctions.find(x => x.id === parseInt(ctx.args[1]));
    if (!lot || lot.seller !== ctx.from)
      return R('👑🏺 Only the seller closes a relic auction. Lots: .regaliarelic');
    w.relicAuctions = w.relicAuctions.filter(x => x !== lot);
    const piece = REGALIA[lot.piece];
    if (!lot.bidder) {
      if (!n.regalia.includes(lot.piece)) n.regalia.push(lot.piece);
      return R(`👑🏺 Relic auction #${lot.id} unsold — the ${piece[1]} returns to ${ctx.u.name} (regalia power ${regaliaPower(n)}).`);
    }
    const net = relicAuctionNet(lot.price);
    j.stones += net; n.fame += 4;
    const buyer = ctx.peace.db.users[lot.bidder];
    let buyerPower = 0;
    if (buyer) {
      const bn = ensureNovel(buyer);
      if (!bn.regalia.includes(lot.piece)) bn.regalia.push(lot.piece);
      recordProvenance(bn, lot.piece, lot.sellerName); // wave 12 chain
      recordProvenance(bn, lot.piece, lot.bidderName);
      bn.relicsWon++; bn.fame += 6; buyerPower = regaliaPower(bn);
    }
    w.chronicle2.unshift(`👑🏺 ${lot.bidderName} won the ${piece[1]} at relic auction`);
    return R(`👑🏺🔨✨ *RELIC SOLD — the ${piece[1]} passes to ${lot.bidderName}* for ${lot.price} stones (seller nets ${net}, 10% gate fee burned; winner regalia power ${buyerPower} — heir duels and tournaments compose it, gear stays home). Fame rises on both sides of the hammer.`,
      ['.sectregalia', '.heirduel']);
  }
  if (sub === 'decree' || sub === 'issue') {
    const id = (ctx.args[1] || '').toLowerCase(), d = SECT_DECREES[id];
    if (!regency)
      return R('👑📜 Only a standing abdication regent decrees for the successor. Abdication seats one: .heirinherit abdicate · regency: .regaliarelic regent');
    if (!d) return R('Usage: .regaliarelic decree <' + Object.keys(SECT_DECREES).join('|') + '> — the abdication regent decrees for the crowned successor');
    const live = sectDecreeActive(w, regency.sect);
    if (live) return R(`👑📜 ${SECT_DECREES[live.id][1]} already governs the ${IMMORTAL_SECTS[regency.sect].name} until ${new Date(live.until).toDateString()} (issued by ${live.byName}).`);
    if (n.immortalSect.merit < 30)
      return R(`A regency decree spends 30 of the regent's native merit (you hold ${n.immortalSect.merit}).`);
    n.immortalSect.merit -= 30; n.sectDecreesIssued++;
    w.sectDecrees[regency.sect] = { id, by: ctx.from, byName: ctx.u.name,
      regentFor: regency.heirName, until: Date.now() + 3 * DAY };
    w.chronicle2.unshift(`👑📜 Abdication regent ${ctx.u.name} decreed ${d[1]} for ${regency.heirName}`);
    return R(`👑📜✨ *${d[0]} ${d[1].toUpperCase()} — abdication regent ${ctx.u.name} decrees for Sect Heir ${regency.heirName}* of the ${IMMORTAL_SECTS[regency.sect].name}, three days. ${d[2]}. Spent 30 regent merit (left ${n.immortalSect.merit}); stipend, tribute and duels compose it as any heir decree.`,
      ['.regaliarelic', '.immortalsect stipend']);
  }
  if (sub === 'regent' || sub === 'regency' || sub === 'dismiss') {
    const action = sub === 'dismiss' ? 'dismiss' : (ctx.args[1] || '').toLowerCase();
    if (action === 'dismiss') {
      const mine = n.immortalSect.id ? w.sectRegencies[n.immortalSect.id] : null;
      if (!n.crownedHeir || !mine || mine.until <= Date.now())
        return R('👑 Only the crowned successor dismisses their abdication regent.');
      delete w.sectRegencies[n.immortalSect.id];
      return R(`👑📜 *ABDICATION REGENCY DISMISSED — ${mine.regentName}* no longer decrees for ${ctx.u.name}. The crown governs alone: .sectregalia decree <id>`);
    }
    const sectRegency = n.immortalSect.id ? w.sectRegencies[n.immortalSect.id] : null;
    return R(`👑📜 *ABDICATION REGENCY* — ${sectRegency && sectRegency.until > Date.now()
      ? `${sectRegency.regentName} governs decrees for Sect Heir ${sectRegency.heirName} of the ${IMMORTAL_SECTS[sectRegency.sect].name} until ${new Date(sectRegency.until).toDateString()}`
      : 'none standing in your sect (abdication seats the old heir for 7 days: .heirinherit abdicate)'} · regencies served by you ${n.abdicationRegencies}\nRegent decrees (30 merit): .regaliarelic decree <${Object.keys(SECT_DECREES).join('|')}> · crowned successor dismisses: .regaliarelic regent dismiss`,
      ['.regaliarelic decree tribute', '.heirinherit']);
  }
  return R(`👑🏺📜 *REGALIA RELIC AUCTIONS / ABDICATION REGENCIES* — your regalia ${n.regalia.map(id => REGALIA[id][1]).join(' · ') || 'none'} (power ${regaliaPower(n)}) · relics won ${n.relicsWon} · regency ${regency ? `governing decrees for ${regency.heirName} until ${new Date(regency.until).toDateString()}` : 'none'}\n` +
    (w.relicAuctions.length
      ? w.relicAuctions.map(l => `#${l.id} ${REGALIA[l.piece][0]} ${REGALIA[l.piece][1]} · ${l.price} stones${l.bidderName ? ` · leading ${l.bidderName}` : ''} · seller ${l.sellerName} — bid: .regaliarelic bid ${l.id} <stones>`).join('\n') + '\n'
      : 'No relics at auction. A worn piece escrows into the lot: .regaliarelic list <piece> <reserve>\n') +
    `List a relic: .regaliarelic list <${Object.keys(REGALIA).join('|')}> <reserve> · bid/close: .regaliarelic bid|close <lot> [stones]\nAbdication regency: .regaliarelic regent · regent decree: .regaliarelic decree <id>`,
    ['.regaliarelic list crown 300', '.regaliarelic regent', '.sectregalia']);
}, ['relicauction', 'abdicationregency']);

// ── Precedent overruling + citation chains ───────────────────────────────
cmd('precedentchain', 'Precedent overruling + citation chains', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'overrule' || sub === 'vote') {
    const lotId = parseInt(ctx.args[1]);
    const precedent = w.precedents.find(x => x.lot === lotId);
    if (!precedent || precedent.outcome !== 'overturned')
      return R('Usage: .precedentchain overrule <lot#> — only overturned precedent law can be overruled. Law: .precedentchain');
    if (precedent.overruled)
      return R(`👑⚖️📜 Lot #${lotId} precedent already stands overruled — it discounts no appeal and cites in no panel.`);
    if (!n.immortalSect.id && citizenTier(n.citizen.lifetime) < 1)
      return R('👑⚖️📜 Overruling voices are native-sect heirs or Resident+ citizens, same as panelists.');
    const ballot = (w.precedentOverrules[lotId] ??= { votes: {} });
    if (ballot.votes[ctx.from])
      return R(`👑⚖️📜 Your overruling voice already stands on lot #${lotId} (${Object.keys(ballot.votes).length}/${PRECEDENT_OVERRULE_VOTES}).`);
    ballot.votes[ctx.from] = ctx.u.name;
    const votes = Object.keys(ballot.votes).length;
    if (votes < PRECEDENT_OVERRULE_VOTES)
      return R(`🗳️⚖️📜 *OVERRULING VOICE — ${ctx.u.name} moves to overrule the lot #${lotId} precedent* (${votes}/${PRECEDENT_OVERRULE_VOTES}; chain depth ${precedent.chain || 0}, citations ${precedent.citations || 0}). One more eligible voice strikes it from the law: .precedentchain overrule ${lotId}`,
        ['.precedentchain overrule ' + lotId]);
    precedent.overruled = true;
    precedent.overruledBy = Object.values(ballot.votes);
    precedent.overruledAt = Date.now();
    delete w.precedentOverrules[lotId];
    for (const id of Object.keys(ballot.votes)) {
      const vu = ctx.peace.db.users[id];
      if (vu) { const vn = ensureNovel(vu); vn.precedentsOverruled++; vn.fame += 4; }
    }
    w.chronicle2.unshift(`👑⚖️📜 Lot #${lotId} precedent overruled`);
    return R(`👑⚖️📜✨ *PRECEDENT OVERRULED — the lot #${lotId} ruling is struck from the law* by ${Object.values(ballot.votes).join(' and ')}. It no longer discounts appeal bonds (.sectregalia appeal composes live law only) and no panel may cite it (.heirtourney panel vote … cite). Fame +4 to both voices. Law that cannot be overruled is just habit.`,
      ['.precedentchain', '.heirset precedent']);
  }
  const live = w.precedents.filter(x => x.outcome === 'overturned' && !x.overruled);
  return R(`👑⚖️📜⛓️ *PRECEDENT OVERRULING / CITATION CHAINS* — ${w.precedents.length} precedents (${live.length} live overturned law) · overrulings by you ${n.precedentsOverruled} · citations by you ${n.precedentCitations}\n` +
    (w.precedents.length
      ? w.precedents.slice(-8).map(x => `⚖️ Lot #${x.lot}: ${x.outcome}${x.overruled ? ' 🚫 OVERRULED' : x.outcome === 'overturned' ? ' 📜 citable' : ''} · chain depth ${x.chain || 0} · citations ${x.citations || 0} — ${x.appellantName} appealed ${x.winnerName}`).join('\n') + '\n'
      : 'No appeal decided yet — overturns become law (.sectregalia appeal).\n') +
    `Overrule live law (${PRECEDENT_OVERRULE_VOTES} eligible voices): .precedentchain overrule <lot>\nChains grow when panels cite (.heirtourney panel vote <lot> disputant|other cite) and appeals carry them into new precedent; deep chains bond appeals dearer (+5 past depth 1).`,
    ['.precedentchain overrule', '.heirinherit precedent']);
}, ['precedentoverrule', 'citationchain']);

// ── Curse pick-phase vetoes + fusion ultimates ───────────────────────────
cmd('curseveto', 'Raid curse pick-phase vetoes + fusion ultimates', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const raid = w.guildRaid;
  if (sub === 'veto') {
    if (!raid) return R('🏷️🌕🛑 No raid open. S-tag leader: .guildraid open, then draft: .raiddraft open');
    if (!raid.draft || raid.draft.sealed)
      return R('🏷️🌕🛑 Vetoes land in the curse pick phase — after .raiddraft open, before the leader seals a curse.');
    if (raid.party[ctx.from] === undefined) return R('🏷️🌕🛑 Only party members veto curses. Join: .guildraid join');
    const id = (ctx.args[1] || '').toLowerCase(), curse = RAID_CURSES[id];
    if (!curse) return R('Usage: .curseveto veto <' + Object.keys(RAID_CURSES).join('|') + '> — strike a picked curse from the seal');
    raid.curseVetoes ??= {}; raid.vetoedCurses ??= [];
    if (raid.curseVetoes[ctx.from])
      return R(`🏷️🌕🛑 Your veto already stands (${RAID_CURSES[raid.curseVetoes[ctx.from]][1]}, ${CURSE_VETO_LIMIT} per party member).`);
    if ((raid.lockedCurses || []).includes(id))
      return R(`🏷️🌕🛑🔒 The ${curse[1]} stands LOCKED by counter-override law (.overridelock) — no veto strikes it; it picks and seals freely.`);
    if (raid.vetoedCurses.includes(id))
      return R(`🏷️🌕🛑 The ${curse[1]} already stands vetoed — it cannot be picked or sealed.`);
    if (raid.vetoedCurses.length >= Object.keys(RAID_CURSES).length - 1)
      return R('🏷️🌕🛑 One curse must remain sealable — the draft cannot veto its whole poison shelf.');
    raid.curseVetoes[ctx.from] = id; raid.vetoedCurses.push(id);
    // A vetoed pick falls: its pickers must choose again.
    let fallen = 0;
    for (const [member, pick] of Object.entries(raid.cursePicks || {}))
      if (pick === id) { delete raid.cursePicks[member]; fallen++; }
    n.curseVetoes++;
    return R(`🏷️🌕🛑✨ *CURSE VETOED — ${ctx.u.name} strikes the ${curse[1]} from the pick phase.* It cannot be picked (.cursefusion pick) or sealed (.raiddraft curse composes the veto)${fallen ? `; ${fallen} standing pick${fallen === 1 ? '' : 's'} for it fall` : ''}. Remaining curses: ${Object.keys(RAID_CURSES).filter(c => !raid.vetoedCurses.includes(c)).join('|')}.`,
      ['.cursefusion pick', '.raiddraft']);
  }
  return R(`🏷️🌕🛑🌟 *CURSE VETOES / FUSION ULTIMATES* — vetoes by you ${n.curseVetoes} · fusion ultimates unleashed ${n.fusionUltimates}\n` +
    (raid?.draft
      ? `Draft: stage ${raid.draft.stage} · curse ${raid.draft.curse || 'unsealed'}${raid.draft.fusedCurse ? ' + fused ' + raid.draft.fusedCurse : ''} · picks ${[...new Set(Object.values(raid.cursePicks || {}))].join(', ') || 'none'} · vetoed ${(raid.vetoedCurses || []).join(', ') || 'none'} · ultimate charge ${raid.ultCharge || 0}/${ULTIMATE_CHARGE}\n`
      : 'No raid draft standing. S-tag leader: .guildraid open → .raiddraft open\n') +
    `Veto a curse in the pick phase (party, ${CURSE_VETO_LIMIT} each): .curseveto veto <id>\nFuse a second curse (.cursefusion fuse), charge synergy strikes, then .raiddraft ultimate spends the fused curse whole for +25% damage — its bite ends.`,
    ['.curseveto veto bloodmoon', '.raiddraft ultimate', '.cursefusion']);
}, ['pickveto', 'fusionultimate']);

// ── Regent recall elections + audit appeals ──────────────────────────────
cmd('regentrecall', 'Regent recall elections + audit appeals', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region;
  const town = (w.mayors[region] ??= { mayor: null, mayorName: null, termAt: 0, election: null, salaryAt: 0 });
  const treasury = (w.treasuries[region] ??= { balance: 0, ledger: [] });
  const tier = citizenTier(n.citizen.lifetime);
  if (sub === 'recall' || sub === 'vote') {
    if (tier < 1) return R('Visitors do not recall regents. Become a Resident first: .settlement serve');
    if (!town.regent)
      return R(`🏛️👑🗳️ No regent stands in ${REGIONS[region].name} to recall. Appointed: .mayortax regent appoint @resident · elected: .taxappeal election run`);
    if (town.regent === ctx.from)
      return R('🏛️👑🗳️ Regents do not recall themselves. Resign: .mayortax regent resign');
    if (!town.regentRecall || town.regentRecall.for !== town.regentSince)
      town.regentRecall = { for: town.regentSince, votes: {} };
    if (town.regentRecall.votes[ctx.from])
      return R(`🏛️👑🗳️ Your recall vote already stands against Regent ${town.regentName}.`);
    // Wave 14 whistleblower protection (.bondforfeit): a protected
    // whistleblower's recall voice weighs +1 — the town shields it.
    town.regentRecall.votes[ctx.from] = regencyVoteWeight(tier)
      + (whistleProtected(town, ctx.from) ? 1 : 0);
    const total = Object.values(town.regentRecall.votes).reduce((a, b) => a + b, 0);
    if (total < REGENT_RECALL_WEIGHT)
      return R(`🗳️👑 *RECALL VOTE — ${ctx.u.name} votes to recall Regent ${town.regentName}* of ${REGIONS[region].name} (weighted ${total}/${REGENT_RECALL_WEIGHT}). Citizens finish it: .regentrecall recall`,
        ['.regentrecall recall']);
    const fallen = town.regentName, fallenId = town.regent;
    // Wave 12 removal appeals (.regentappeal) answer this removal.
    town.lastRegentRemoval = { regent: fallenId, regentName: fallen,
      reason: 'recall', region, at: Date.now(), appealed: false, support: {} };
    town.regent = null; town.regentName = null; town.regentSince = 0;
    town.regentLedger = []; town.regentRecall = null;
    const fallenUser = ctx.peace.db.users[fallenId];
    if (fallenUser) { const fn = ensureNovel(fallenUser); fn.fame = Math.max(0, fn.fame - 5); }
    n.regentRecalls++; n.fame += 3;
    w.chronicle2.unshift(`🏛️👑🗳️ Regent ${fallen} recalled in ${REGIONS[region].name}`);
    return R(`🏛️👑🗳️✨ *REGENT RECALLED — ${fallen} is removed from the ${REGIONS[region].name} regency* (${total} weighted citizen votes). A recalled regency governs nothing (.mayorbudget/.decree compose the seat); fame -5 to the fallen. Seat the next hand: .mayortax regent appoint @resident · .taxappeal election run`,
      ['.mayortax regent', '.taxappeal election run']);
  }
  if (sub === 'appeal' || sub === 'support') {
    const audit = town.lastRegentAudit;
    if (!audit)
      return R('🏛️👑🔍⚖️ No regent audit finding stands to appeal. Citizens audit first: .regentaudit audit');
    if (sub === 'appeal') {
      if (audit.regent !== ctx.from)
        return R(`🏛️👑🔍⚖️ Only the audited regent (${audit.regentName}) appeals the ${fmt(audit.clawback)} clawback. Citizens support: .regentrecall support`);
      if (audit.appealed)
        return R(`🏛️👑🔍⚖️ Your audit appeal already stands (${Object.keys(audit.support || {}).length}/2 supporters). Citizens decide: .regentrecall support`);
      audit.appealed = true; audit.support ??= {};
      return R(`🏛️👑🔍⚖️📜 *AUDIT APPEAL FILED — Regent ${ctx.u.name} appeals the ${fmt(audit.clawback)} clawback* (ledgered ${fmt(audit.ledgerTotal)}). Two citizens supporting refunds half from the treasury: .regentrecall support`,
        ['.regentrecall support', '.regentaudit']);
    }
    if (!audit.appealed)
      return R(`🏛️👑🔍⚖️ Regent ${audit.regentName} has not appealed the audit finding. They file: .regentrecall appeal`);
    if (tier < 1) return R('Visitors do not judge audit appeals. Become a Resident first: .settlement serve');
    if (audit.regent === ctx.from)
      return R('🏛️👑🔍⚖️ Appellants do not support their own appeal. Citizens decide.');
    audit.support ??= {};
    if (audit.support[ctx.from])
      return R(`🏛️👑🔍⚖️ Already supporting ${audit.regentName}'s audit appeal.`);
    audit.support[ctx.from] = 1;
    const count = Object.keys(audit.support).length;
    if (count < 2)
      return R(`🗳️🔍 Support pledged to *${audit.regentName}'s* audit appeal (${count}/2). One more citizen: .regentrecall support`,
        ['.regentrecall support']);
    const refund = Math.min(treasury.balance,
      regentAuditAppealRefund(audit.clawback));
    treasury.balance -= refund;
    treasury.ledger.unshift(`🔍⚖️ Audit appeal refund ${fmt(refund)} to ${audit.regentName}`);
    const regentUser = ctx.peace.db.users[audit.regent];
    if (regentUser) {
      regentUser.wallet += refund;
      const rn = ensureNovel(regentUser);
      rn.regentAuditAppeals++; rn.fame += 3;
    }
    town.lastRegentAudit = null;
    w.chronicle2.unshift(`🏛️👑🔍⚖️ ${audit.regentName} won a regent audit appeal in ${REGIONS[region].name}`);
    return R(`🏛️👑🔍⚖️🏆 *AUDIT APPEAL UPHELD — ${audit.regentName} recovers ${fmt(refund)}* (half the clawback; treasury balance ${fmt(treasury.balance)}), fame restored +3. The audit stands on record; the citizens softened its teeth.`,
      ['.regentaudit', '.mayorbudget']);
  }
  const recallTotal = town.regentRecall && town.regentRecall.for === town.regentSince
    ? Object.values(town.regentRecall.votes).reduce((a, b) => a + b, 0) : 0;
  return R(`🏛️👑🗳️🔍⚖️ *REGENT RECALLS / AUDIT APPEALS — ${REGIONS[region].name}* · mayor ${town.mayor ? `*${town.mayorName}*` : 'none'} · regent ${town.regent ? `*${town.regentName}* (recall ${recallTotal}/${REGENT_RECALL_WEIGHT} weighted)` : 'none'} · treasury ${fmt(treasury.balance)} · recalls by you ${n.regentRecalls}\n` +
    (town.lastRegentAudit
      ? `🔍 Audit finding: ${town.lastRegentAudit.regentName} clawed back ${fmt(town.lastRegentAudit.clawback)}${town.lastRegentAudit.appealed ? ` — appeal stands (${Object.keys(town.lastRegentAudit.support || {}).length}/2 supporters): .regentrecall support` : ' — regent appeals: .regentrecall appeal'}\n`
      : 'No audit finding standing. Audit a heavy-handed regent: .regentaudit audit\n') +
    `Recall the regent (Resident+, tier-weighted to ${REGENT_RECALL_WEIGHT}): .regentrecall recall\nAudit appeal: regent files .regentrecall appeal · two citizens .regentrecall support (half the clawback refunds)`,
    ['.regentrecall recall', '.regentaudit audit', '.mayortax']);
}, ['recallregent', 'regentauditappeal']);

// ── League divisions + marriage dowries ──────────────────────────────────
cmd('leaguedivision', 'Stable league divisions + household marriage dowries', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const division = leagueDivisionFor(n.leaguePts);
  if (sub === 'dowry' || sub === 'pay') {
    const amount = parseInt(ctx.args[1]) || 0;
    if (!n.household?.spouse)
      return R('🧎💍💰 Dowries seal a household marriage. Marry houses first: .stableleague marry propose @householder');
    if (amount < 100)
      return R('Usage: .leaguedivision dowry <stones≥100> — pay a marriage dowry to your spouse house (500 stones a training tier, max 3)');
    if (j.stones < amount)
      return R(`Dowry pays ${amount} stones to ${n.household.spouse.houseName} (you hold ${j.stones}).`);
    const spouse = ctx.peace.db.users[n.household.spouse.id];
    if (!spouse) return R('🧎💍 Your spouse house has left the world.');
    j.stones -= amount;
    ensureJ(spouse).stones += amount;
    const total = (n.household.spouse.dowry || 0) + amount;
    n.household.spouse.dowry = total;
    const sn = ensureNovel(spouse);
    if (sn.household?.spouse?.id === ctx.from) sn.household.spouse.dowry = total;
    n.dowriesPaid++; n.fame += 4; sn.fame += 4;
    w.chronicle2.unshift(`🧎💍💰 ${n.household.name} paid a dowry to ${n.household.spouse.houseName}`);
    return R(`🧎💍💰✨ *MARRIAGE DOWRY PAID — ${n.household.name} settles ${amount} stones on ${n.household.spouse.houseName}* (dowry total ${total}, tier ${dowryTierFor(total)}/3). Both houses now drill servant-form beasts +${dowryTrainBonus(total)} deeper a training (.mountrace household train composes the dowry), fame +4 both. Alliance, endowed.`,
      ['.mountrace household train', '.stableleague']);
  }
  return R(`🐎🏆🏅🧎💍💰 *LEAGUE DIVISIONS / MARRIAGE DOWRIES* — your league pts ${n.leaguePts} · *${LEAGUE_DIVISIONS[division][1]}* (entry ${leagueEntryFor(n.leaguePts)} stones) · races ${n.leagueRaces}, wins ${n.leagueWins} · household ${n.household ? `${n.household.name}${n.household.spouse ? ` 💍 ${n.household.spouse.houseName} (dowry ${n.household.spouse.dowry || 0}, tier ${dowryTierFor(n.household.spouse.dowry || 0)})` : ' (unmarried)'}` : 'none'}\n` +
    LEAGUE_DIVISIONS.map(([need, label, entry], i) =>
      `${i === division ? '👉' : i < division ? '✅' : '▫️'} ${label} — ${need}+ league pts · entry ${entry} stones`).join('\n') +
    `\nDivisions price league entry (.stableleague join composes your division; race pts promote you). Enter: .stableleague join · race: .stableleague race\nPay a marriage dowry (≥100 stones, +5 training a 500-stone tier): .leaguedivision dowry <stones>`,
    ['.stableleague join', '.leaguedivision dowry 500', '.mountrace household train']);
}, ['marriagedowry', 'dowry']);

// ── Patent compulsory licensing + variant cross-resistance ───────────────
cmd('patentcompulsory', 'Patent compulsory licensing + variant cross-resistance', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'license' || sub === 'compulsory' || sub === 'grant') {
    const name = ctx.args.slice(1).join(' ').trim();
    const patent = name ? w.patents[name.toLowerCase()]
      : Object.values(w.patents).find(pt => pt.owner !== ctx.from && patentActive(pt));
    if (!patent)
      return R('Usage: .patentcompulsory license <patent name> — the court grants a license at ' + COMPULSORY_LICENSE_FEE + ' stones when the holder lists none');
    if (patent.owner === ctx.from)
      return R(`☠️📜⚖️ *${patent.name}* is your own patent — brew under it free.`);
    if (!patentActive(patent))
      return R(`☠️📜⚖️ *${patent.name}* expired — the formula is public, no license needed (.antidote brew).`);
    if ((n.licensedPatents || []).includes(patent.name.toLowerCase()))
      return R(`☠️📜⚖️ Already licensed under *${patent.name}*. Brew royalty-free: .antidote brew cleardew`);
    const listing = w.licenseListings
      .find(l => l.patent.toLowerCase() === patent.name.toLowerCase());
    if (listing && listing.price <= COMPULSORY_LICENSE_FEE)
      return R(`☠️📜⚖️ The holder lists *${patent.name}* at ${listing.price} stones — at or under the court fee, so the market answers first: .patentmarket buy ${listing.id}`);
    if (j.stones < COMPULSORY_LICENSE_FEE)
      return R(`A compulsory license costs ${COMPULSORY_LICENSE_FEE} stones (you hold ${j.stones}).`);
    j.stones -= COMPULSORY_LICENSE_FEE;
    const net = compulsoryLicenseNet(COMPULSORY_LICENSE_FEE);
    const holder = ctx.peace.db.users[patent.owner];
    if (holder) ensureJ(holder).stones += net;
    patent.royalties = (patent.royalties || 0) + net;
    // Wave 12 compulsory-royalty audits (.royaltyaudit) read this.
    patent.compulsoryCount = (patent.compulsoryCount || 0) + 1;
    patent.compulsoryFees = (patent.compulsoryFees || 0) + COMPULSORY_LICENSE_FEE;
    patent.compulsoryLicensees ??= {};
    patent.compulsoryLicensees[ctx.from] = ctx.u.name;
    if (patent.brews) patent.brews[ctx.from] = 0; // licensed: record cleared
    n.licensedPatents.push(patent.name.toLowerCase());
    n.compulsoryLicenses++; n.fame += 3;
    w.chronicle2.unshift(`☠️📜⚖️ Compulsory license granted under ${patent.name}`);
    return R(`☠️📜⚖️✨ *COMPULSORY LICENSE GRANTED — ${patent.name}* (${patent.ownerName}'s formula) at the court fee ${COMPULSORY_LICENSE_FEE} stones (holder nets ${net}). Every brew under it is now royalty-free with no infringement evidence (.antidote brew composes the license), fame +3. The formula serves the realm; the holder is paid, not obeyed.`,
      ['.antidote brew cleardew', '.patentmarket']);
  }
  const patents = Object.values(w.patents);
  return R(`☠️📜⚖️💉🧬 *COMPULSORY LICENSING / CROSS-RESISTANCE* — compulsory licenses taken ${n.compulsoryLicenses} · your licenses ${n.licensedPatents.join(' · ') || 'none'} · vaccine Lv${n.vaccine.level}/3\n` +
    (patents.length
      ? patents.map(pt => `📜 ${pt.name} — ${pt.ownerName} · ${patentActive(pt) ? 'live' : 'EXPIRED (public)'}`).join('\n') + '\n'
      : 'No patents standing. Register one: .poisonpatent patent <name>\n') +
    Object.entries(POISON_STRAINS).map(([id, [icon, label]]) =>
      `${icon} ${id} ${label} — variant ${(n.vaccine.variants?.[id] || 0)}/${VARIANT_BOOSTER_MAX} · resistance vs strain ${Math.round(poisonResistanceFor(n, id) * 100)}% (variant +${Math.round(variantResistance(n, id) * 100)}%${(n.vaccine.variants?.[id] || 0) >= VARIANT_BOOSTER_MAX ? ', completed course crosses +2% to other strains' : ''})`).join('\n') +
    `\nCourt license (${COMPULSORY_LICENSE_FEE} stones, holder nets ${compulsoryLicenseNet(COMPULSORY_LICENSE_FEE)}): .patentcompulsory license <patent>\nVariant boosters: .patentterm booster <strain> — a completed course cross-resists the other strains (.poisoncraft strike composes it).`,
    ['.patentcompulsory license', '.patentterm booster venom']);
}, ['compulsorylicense', 'crossresistance']);

// ── Gen10 origin-void fusion + dividend reinvestment ─────────────────────
cmd('petgen10', 'Pet tenth-generation origin-void beasts + dividend reinvestment', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'fuse') {
    const voidBeast = n.offspring.filter(o => o.gen === 9).at(-1);
    const origin = n.offspring.filter(o => o.gen === 6).at(-1);
    if (!voidBeast || !origin)
      return R(`🐾🌌🕳️ Origin-void fusion weds a gen9 VOID beast to a gen6 ORIGIN beast — you hold ${voidBeast ? 'void ✓' : 'no void (.petvoid fuse)'} and ${origin ? 'origin ✓' : 'no origin (.petorigin fuse)'}.`);
    if (n.beastCrystals < 200)
      return R(`Origin-void fusion burns 200 beast crystals (have ${n.beastCrystals}). Higher world: .higherworld explore`);
    const name = ctx.args.slice(1).join(' ') || 'OriginVoid';
    n.beastCrystals -= 200;
    n.offspring = n.offspring.filter(o => o !== voidBeast && o !== origin);
    const form = gen10Form(voidBeast.lineage, origin.lineage);
    const beast = { name, form, gen: 10,
      lineage: `${voidBeast.lineage}+${origin.lineage}`,
      parents: [voidBeast.name, origin.name],
      power: originVoidFusionPower(voidBeast.power, origin.power),
      xp: 0, evolutions: 1, branch2: 'originvoid',
      ...(voidBeast.mutation || origin.mutation
        ? { mutation: (voidBeast.mutation?.level || 0) >= (origin.mutation?.level || 0)
          ? voidBeast.mutation : origin.mutation }
        : {}) };
    n.offspring.push(beast); syncOffspring(j, n);
    n.originVoidBeasts++;
    const got = capStat(j, 'wil', 10);
    n.fame += 50;
    w.chronicle2.unshift(`🐾🌌🕳️👑 ${ctx.u.name} bred a tenth-generation origin-void beast`);
    return R(`🐾🌌🕳️👑✨ *TENTH-GENERATION ORIGIN-VOID BEAST — ${name}, the ${form}!* ${voidBeast.name} (void) and ${origin.name} (origin) close the first circle: power ${beast.power}, pedigree value ${pedigreeValue(beast)}, fighting beside you. Your WIL +${got} (bond, capped), fame +50. The line that began in a breeding pen now stands at both ends of creation.`,
      ['.petgen10', '.petvoid']);
  }
  if (sub === 'reinvest' || sub === 'dividend') {
    const argAt = sub === 'dividend' ? 2 : 1;
    const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[argAt]))
      || w.studSyndicates.find(x => x.members[ctx.from] && (x.dividendPool || 0) > 0);
    if (!lot)
      return R('Usage: .petgen10 reinvest <syndicateLot#> — turn your dividend share into hire-split weight. Syndicates: .petsource syndicate');
    if (!lot.members[ctx.from])
      return R(`🐾💎📈 You hold no share in syndicate #${lot.id}. Buy a seat: .petsource syndicate join ${lot.id}`);
    const members = Object.keys(lot.members);
    const share = syndicateDividendShare(lot.dividendPool || 0, members.length);
    if (share < 1)
      return R(`🐾💎📈 Syndicate #${lot.id}'s dividend pool holds ${lot.dividendPool || 0} stones — hires fill it (.petsource syndicate hire). Nothing to reinvest yet; draw instead: .petvoid dividend claim ${lot.id}`);
    lot.dividendPool -= share;
    lot.reinvested ??= {};
    lot.reinvested[ctx.from] = (lot.reinvested[ctx.from] || 0) + share;
    n.dividendsReinvested += share;
    return R(`🐾💎📈✨ *DIVIDEND REINVESTED — syndicate #${lot.id} (${lot.stud.name})*: your ${share}-stone dividend share rolls back into the stud (reinvested total ${lot.reinvested[ctx.from]}, hire-split weight ×${syndicateWeightFor(lot, ctx.from)} — .petsource syndicate hire composes the weight). Pool left ${lot.dividendPool} for the other shareholders to draw or reinvest.`,
      ['.petsource syndicate', '.petvoid dividend claim ' + lot.id]);
  }
  const gen9 = n.offspring.filter(o => o.gen === 9).length;
  const gen6 = n.offspring.filter(o => o.gen === 6).length;
  const myLots = w.studSyndicates.filter(l => l.members[ctx.from]);
  return R(`🐾🌌🕳️💎📈 *ORIGIN-VOID BEASTS / DIVIDEND REINVESTMENT* — beast crystals ${n.beastCrystals} · gen9 void ${gen9} + gen6 origin ${gen6} (fusion needs one of each + 200 crystals) · origin-void bred ${n.originVoidBeasts} · dividends reinvested ${n.dividendsReinvested} stones\n` +
    (myLots.length
      ? myLots.map(l => `💎 Syndicate #${l.id} ${l.stud.name} — dividend pool ${l.dividendPool || 0} · your weight ×${syndicateWeightFor(l, ctx.from)} · reinvest: .petgen10 reinvest ${l.id}`).join('\n') + '\n'
      : 'No syndicate shares held. Join one: .petsource syndicate join <lot>\n') +
    `Fuse origin-void: .petgen10 fuse <name> · reinvest dividends: .petgen10 reinvest <lot> · draw them instead: .petvoid dividend claim <lot>`,
    ['.petgen10 fuse OriginVoid', '.petsource syndicate']);
}, ['originvoid', 'dividendreinvest']);

// ── Hall upgrade tiers + pool reinsurance ────────────────────────────────
cmd('halltier', 'Hunter guild hall upgrade tiers + underwriting pool reinsurance', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const hall = w.hunterHall;
  hall.upgrades ??= {};
  const pool = w.underwritingPool;
  if (sub === 'upgrade' || sub === 'tier' || sub === 'build') {
    if (!n.hunterGuild) return R('🎯🏛️ Hall tiers are guild work. Join: .hunterguild join');
    const id = (ctx.args[1] || '').toLowerCase(), upgrade = HALL_UPGRADES[id];
    if (!upgrade)
      return R('Usage: .halltier upgrade <' + Object.keys(HALL_UPGRADES).join('|') + '> — deepen a built facility to tier 2');
    const [cost, level, icon, label, desc] = upgrade;
    const tier = hallUpgradeTier(hall, id);
    if (!tier)
      return R(`🎯🏛️ The ${label} is not built yet. Build tier 1 first: .hallpool upgrade ${id}`);
    if (tier >= 2)
      return R(`🎯🏛️ ${icon} *${label}* already stands at tier ${tier} — tier 3 is a capstone: .hallcapstone capstone ${id}. ${desc}, multiplied by tier (.vendettaboard claim composes the tier).`);
    if (hall.level < level + 1)
      return R(`🎯🏛️ ${label} tier 2 needs guild hall Lv${level + 1} (hall is Lv${hall.level}). Raise it: .hunterhall contribute <stones>`);
    const price = hallTierCost(id, tier);
    if (j.stones < price)
      return R(`Deepening the ${label} to tier 2 costs ${price} stones (you hold ${j.stones}).`);
    j.stones -= price;
    hall.upgrades[id] = tier + 1;
    n.hallTiersBought++; n.hunterPts += 5; w.hunterGuild.pts += 5;
    w.chronicle2.unshift(`🎯🏛️ Guild hall ${label} deepened to tier 2`);
    return R(`🎯🏛️⬆️✨ *HALL UPGRADE TIER 2 — ${icon} ${label}* deepens in the Lv${hall.level} guild hall for ${price} stones. Its claim effect doubles (${desc} — .vendettaboard claim composes the tier). Hunter standing +5.`,
      ['.halltier', '.hunterhall']);
  }
  if (sub === 'reinsure' || sub === 'reinsurance' || sub === 'cancel') {
    if (!n.hunterGuild) return R('🎯🛡️ Pool reinsurance is guild work. Join: .hunterguild join');
    if (sub === 'cancel' || (ctx.args[1] || '').toLowerCase() === 'cancel') {
      if (!pool.reinsurance || pool.reinsurance.by !== ctx.from)
        return R('🎯🛡️ You hold no standing reinsurance over the pool.');
      if (w.bounties.some(b => b.poolReinsured))
        return R('🎯🛡️ Reinsurance is drawn on a live hunt — it settles in the claim (.vendettaboard claim).');
      j.stones += pool.reinsurance.cover;
      const cover = pool.reinsurance.cover;
      pool.reinsurance = null;
      return R(`🎯🛡️ Reinsurance cancelled — ${cover} escrowed stones return (the pool keeps the premium it paid).`);
    }
    const cover = parseInt(ctx.args[1]) || 0;
    if (cover < 100)
      return R('Usage: .halltier reinsure <coverStones≥100> — escrow cover behind the underwriting pool; the pool pays you a 10% premium');
    if (pool.reinsurance)
      return R(`🎯🛡️ ${pool.reinsurance.name} already reinsures the pool (${pool.reinsurance.cover} stones cover). One backstop at a time.`);
    const premium = reinsurancePremium(cover);
    if (pool.balance < premium)
      return R(`The pool pays the ${premium}-stone reinsurance premium from its balance (pool holds ${pool.balance}). Fund it first: .hallpool pool contribute <stones>`);
    if (j.stones < cover)
      return R(`Reinsurance escrows ${cover} stones (you hold ${j.stones}).`);
    j.stones -= cover;
    pool.balance -= premium; j.stones += premium;
    pool.reinsurance = { by: ctx.from, name: ctx.u.name, cover, premium, at: Date.now() };
    n.poolReinsurance++; n.hunterPts += 3; w.hunterGuild.pts += 3;
    return R(`🎯🛡️📜✨ *POOL REINSURED — ${ctx.u.name} backstops the underwriting pool with ${cover} escrowed stones* (premium ${premium} paid by the pool, balance ${pool.balance}). Pool cover may now escrow past its balance (.hallpool pool underwrite composes the backstop): success returns your cover whole, failure burns the drawn slice in the claim. Standing +3.`,
      ['.hallpool', '.halltier']);
  }
  return R(`🎯🏛️⬆️🛡️📜 *HALL UPGRADE TIERS / POOL REINSURANCE* — hall Lv${hall.level}/5 · pool ${pool.balance} stones · reinsurance ${pool.reinsurance ? `${pool.reinsurance.name} covers ${pool.reinsurance.cover}` : 'none'} · tiers bought by you ${n.hallTiersBought}\n` +
    Object.entries(HALL_UPGRADES).map(([id, [cost, level, icon, label, desc]]) => {
      const tier = hallUpgradeTier(hall, id);
      return `${tier >= HALL_UPGRADE_MAX_TIER ? '👑' : tier ? '✅' : '▫️'} ${icon} ${label} — tier ${tier}/${HALL_UPGRADE_MAX_TIER} · ${desc}${tier === 1 ? ` · tier 2: ${hallTierCost(id, 1)} stones + hall Lv${level + 1}` : tier ? '' : ` · build: .hallpool upgrade ${id}`}`;
    }).join('\n') +
    `\nDeepen a facility: .halltier upgrade <id> · reinsure the pool (≥100 cover, pool pays 10% premium): .halltier reinsure <stones> · cancel: .halltier reinsure cancel`,
    ['.halltier upgrade infirmary', '.halltier reinsure 500', '.hallpool']);
}, ['poolreinsurance', 'reinsurance']);

// ── Treaty sunset clauses + auth rank trials ─────────────────────────────
cmd('treatysunset', 'Heir-war treaty sunset clauses + authentication rank trials', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'sunset' || sub === 'invoke') {
    const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
    if (!treaty)
      return R('👑🌑🕊️🌇 No live treaty to sunset. Propose and sign peace first: .heirpact treaty propose');
    if (!n.heirFaction)
      return R('👑🌑🕊️🌇 Sunset clauses are succession-camp business. Join: .heirfaction join true|rival');
    if (treaty.sunsetAt)
      return R(`👑🌑🕊️🌇 The treaty already sunsets ${new Date(treaty.until).toDateString()} (invoked by ${treaty.sunsetByName}). War may declare after: .heirwar declare`);
    treaty.sunsetVotes ??= {};
    if (treaty.sunsetVotes[n.heirFaction])
      return R(`👑🌑🕊️🌇 The ${HEIR_FACTIONS[n.heirFaction][1]} already invoked the sunset. ${treaty.ratified ? 'A ratified peace sunsets only when both camps invoke.' : ''}`);
    treaty.sunsetVotes[n.heirFaction] = { by: ctx.from, name: ctx.u.name, at: Date.now() };
    if (treaty.ratified && Object.keys(treaty.sunsetVotes).length < 2)
      return R(`👑🌑🕊️🌇🗳️ *SUNSET INVOKED BY THE ${HEIR_FACTIONS[n.heirFaction][1].toUpperCase()} — ${ctx.u.name} moves to end the ratified peace* (1/2 camps). Ratified peace sunsets only when both camps invoke: the other camp answers .treatysunset sunset`,
        ['.treatysunset sunset', '.treatyratify']);
    treaty.sunsetAt = Date.now();
    treaty.sunsetBy = n.heirFaction; treaty.sunsetByName = ctx.u.name;
    treaty.until = Math.min(treaty.until, Date.now() + TREATY_SUNSET_DAYS * DAY);
    for (const vote of Object.values(treaty.sunsetVotes)) {
      const voter = ctx.peace.db.users[vote.by];
      if (voter) { const vn = ensureNovel(voter); vn.treatySunsets++; vn.fame += 3; }
    }
    w.chronicle2.unshift(`👑🌑🕊️🌇 Heir-war treaty sunset invoked by ${ctx.u.name}`);
    return R(`👑🌑🕊️🌇✨ *TREATY SUNSET — the peace between ${treaty.trueName} and ${treaty.rivalName} now ends ${new Date(treaty.until).toDateString()}* (${TREATY_SUNSET_DAYS}-day notice; breaches still fine ${treatyFinePts(treaty)} pts until then — .treatylaw enforce). After the sunset either camp may declare: .heirwar declare composes the shortened peace.`,
      ['.heirwar declare', '.heirpact']);
  }
  if (sub === 'auth' || sub === 'trial' || sub === 'rank') {
    const action = sub === 'auth' ? (ctx.args[1] || '').toLowerCase() : sub;
    if (action === 'trial' || sub === 'trial') {
      if (!n.authGuild) return R('🕊️🔏🏅 Rank trials are for guild members. Join: .heirpact join');
      const next = n.authRankTier + 1;
      if (next >= AUTH_RANKS.length)
        return R(`🕊️🔏🏅👑 *${AUTH_RANKS[n.authRankTier][1]}* — the guild has no higher chair to trial for.`);
      if (n.authTrialCredit >= next)
        return R(`🕊️🔏🏅 Your trial credit for *${AUTH_RANKS[next][1]}* already stands. Promote (stamps ${AUTH_RANKS[next][0]}+): .treatyratify auth promote`);
      const need = authTrialScoreFor(next);
      const score = authenticationScore(j, n);
      if (score < need)
        return R(`🕊️🔏🏅 The ${AUTH_RANKS[next][1]} trial reads a guild score of ${need}+ (yours ${score}). Deepen memory guard, enlightenment and stamps: .heirpact authenticate <lot> · then .treatysunset auth trial`);
      if (!spendEnergy(j, 15)) return R(`⚡ Need 15 energy for the rank trial (have ${j.energy}).`);
      n.authTrialCredit = next; n.authTrialWins++; n.fame += 5;
      w.chronicle2.unshift(`🕊️🔏🏅 ${ctx.u.name} passed the ${AUTH_RANKS[next][1]} trial`);
      return R(`🕊️🔏🏅✨ *AUTH RANK TRIAL PASSED — ${ctx.u.name} reads true at score ${score}* (trial line ${need}) and banks trial credit for *${AUTH_RANKS[next][1]}*. Guild score deepens +2 a trial won (now ${authenticationScore(j, n)} — forgeries break harder). Promote when stamps reach ${AUTH_RANKS[next][0]}: .treatyratify auth promote`,
        ['.treatyratify auth promote', '.heirpact']);
    }
    return R(`🕊️🔏🏅 *AUTH RANK TRIALS* — ${n.authGuild ? `${AUTH_RANKS[n.authRankTier][1]} · stamps ${n.authentications} · score ${authenticationScore(j, n)} · trials won ${n.authTrialWins}` : 'not a member (.heirpact join)'}\n` +
      AUTH_RANKS.map(([need, label], i) =>
        `${i === n.authRankTier && n.authGuild ? '👉' : '▫️'} ${label} — ${need} stamps${i >= 2 ? ` · trial score ${authTrialScoreFor(i)}+` : ' · stamp-earned'} · fee ${authFeeFor(i)}`).join('\n') +
      `\nStand the next trial: .treatysunset auth trial · promote: .treatyratify auth promote`,
      ['.treatysunset auth trial', '.treatyratify auth']);
  }
  const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
  return R(`👑🌑🕊️🌇🔏🏅 *TREATY SUNSETS / AUTH RANK TRIALS* — camp ${n.heirFaction ? HEIR_FACTIONS[n.heirFaction][1] : 'none (.heirfaction join true|rival)'} · sunsets invoked by you ${n.treatySunsets} · auth guild ${n.authGuild ? `${AUTH_RANKS[n.authRankTier][1]} (score ${authenticationScore(j, n)}, trials won ${n.authTrialWins})` : 'not joined (.heirpact join)'}\n` +
    (treaty
      ? `🕊️ Treaty ${treaty.trueName} × ${treaty.rivalName} until ${new Date(treaty.until).toDateString()} — ${treaty.sunsetAt ? '🌇 SUNSETTING on notice' : treaty.ratified ? 'ratified (both camps must invoke sunset)' : 'provisional (one camp may sunset)'}; breach fine ${treatyFinePts(treaty)} pts\n`
      : 'No treaty live. Propose peace: .heirpact treaty propose\n') +
    `Invoke the sunset (${TREATY_SUNSET_DAYS}-day notice): .treatysunset sunset · auth trial: .treatysunset auth trial · ranks: .treatysunset auth`,
    ['.treatysunset sunset', '.treatysunset auth trial', '.heirpact']);
}, ['sunsetclause', 'authranktrial']);


// ── Wave 12: provenance, dissents, overrides, removal appeals, ──────────
// playoffs, royalty audits, gen10 syndicates, capstones, renewals.
// Relic provenance/set escrows + regency succession votes, precedent
// dissent opinions + chain-of-appeals, curse veto overrides + ultimate
// combos, regent removal appeals + public audit ledgers, league
// promotion playoffs + dowry escrows, compulsory-royalty audits +
// cross-strain booster courses, gen10 stud syndicates + dividend
// buybacks, hall tier-3 capstones + pool solvency reports, treaty
// renewal votes + auth trial panels. All composed into wave 1–11
// state: verified provenance deepens heir power, set pieces leave it
// while escrowed, succession votes extend/dismiss the abdication
// regency that decrees, dissents discount appeal bonds, chain appeals
// flip precedent, overrides restore vetoed curses to pick/seal,
// combos ride ultimates, removal appeals reseat regents, public
// ledgers lower the audit line, playoff pts promote divisions,
// escrowed dowries train nobody until released, royalty audits rebate
// licensees, cross-strain courses raise variant resistance, gen10
// hires birth gen10 young and buybacks leave the split, capstones
// triple claim effects, insolvent reports bar pool cover, renewals
// extend peace past sunsets, trial panels bank promotion credit.
// VIP dormant, gear combat-only (races/raids/duels grade the body),
// body levels.

// ── Relic provenance/set escrows + regency succession votes ──────────────
cmd('relicprovenance', 'Regalia relic provenance, set escrows + regency succession votes', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'stamp' || sub === 'verify') {
    const id = (ctx.args[1] || '').toLowerCase(), piece = REGALIA[id];
    if (!piece || !n.regalia.includes(id))
      return R('Usage: .relicprovenance stamp <' + Object.keys(REGALIA).join('|') + '> — stamp the provenance of a piece you wear (' + PROVENANCE_STAMP_COST + ' stones, heir power +10)');
    if ((n.provenanceVerified || []).includes(id))
      return R(`👑🏺📜 The ${piece[1]}'s provenance already stands verified (${(n.relicProvenance[id] || []).join(' → ') || 'unrecorded'}). Regalia power ${regaliaPower(n)}.`);
    if (j.stones < PROVENANCE_STAMP_COST)
      return R(`Stamping provenance costs ${PROVENANCE_STAMP_COST} stones (you hold ${j.stones}).`);
    j.stones -= PROVENANCE_STAMP_COST;
    recordProvenance(n, id, ctx.u.name);
    n.provenanceVerified.push(id); n.fame += 3;
    return R(`👑🏺📜✨ *PROVENANCE VERIFIED — the ${piece[1]}* (${n.relicProvenance[id].join(' → ')}). A chain no forger can fake: heir power +10 while you wear it (regalia power ${regaliaPower(n)} — duels and tournaments compose it, gear stays home), fame +3.`,
      ['.relicprovenance', '.sectregalia']);
  }
  if (sub === 'set' || sub === 'escrow') {
    const action = (ctx.args[1] || '').toLowerCase();
    if (action === 'list' || action === 'sell') {
      const reserve = parseInt(ctx.args[2]) || 0;
      if (n.regalia.length < 2 || reserve < 100)
        return R(`Usage: .relicprovenance set list <reserveStones≥100> — escrow your whole worn set (2+ pieces; you wear ${n.regalia.length}) as one lot`);
      if (w.relicSetAuctions.some(l => l.seller === ctx.from))
        return R('👑🏺 Your set already stands in escrow. Close it: .relicprovenance set close <lot>');
      const pieces = [...n.regalia];
      const provenance = Object.fromEntries(pieces.map(id =>
        [id, [...(n.relicProvenance[id] || [ctx.u.name])]]));
      n.regalia = []; // escrowed whole: heir power falls
      n.provenanceVerified = (n.provenanceVerified || [])
        .filter(id => !pieces.includes(id));
      const lot = { id: w.seq++, pieces, provenance, seller: ctx.from,
        sellerName: ctx.u.name, price: reserve, bidder: null,
        bidderName: null, at: Date.now() };
      w.relicSetAuctions.push(lot); n.setEscrows++;
      return R(`👑🏺🔨 *REGALIA SET ESCROW #${lot.id} — ${pieces.map(id => REGALIA[id][1]).join(' · ')}* stands escrowed whole by ${ctx.u.name} at ${reserve} stones (heir power now ${regaliaPower(n)} without the set). Bidders who wear none of it bid escrowed stones: .relicprovenance set bid ${lot.id} <stones> · seller closes: .relicprovenance set close ${lot.id}`,
        ['.relicprovenance set bid ' + lot.id, '.sectregalia']);
    }
    if (action === 'bid') {
      const lot = w.relicSetAuctions.find(x => x.id === parseInt(ctx.args[2]));
      const amount = parseInt(ctx.args[3]) || 0;
      if (!lot || !amount) return R('Usage: .relicprovenance set bid <lot#> <stones> — set escrows: .relicprovenance');
      if (lot.seller === ctx.from) return R('👑🏺 No bidding on your own set.');
      if (lot.pieces.some(id => n.regalia.includes(id)))
        return R(`👑🏺 You already wear part of that set (regalia power ${regaliaPower(n)}) — a second piece sings no louder.`);
      const min = lot.bidder ? Math.ceil(lot.price * 1.1) : lot.price;
      if (amount < min) return R(`Minimum bid ${min} stones (10% increments).`);
      if (j.stones < amount) return R(`You hold ${j.stones} stones; ${amount} escrows while you lead.`);
      if (lot.bidder) {
        const prev = ctx.peace.db.users[lot.bidder];
        if (prev) ensureJ(prev).stones += lot.price;
      }
      j.stones -= amount; lot.price = amount;
      lot.bidder = ctx.from; lot.bidderName = ctx.u.name;
      return R(`👑🏺 Leading set escrow #${lot.id} (${lot.pieces.map(id => REGALIA[id][1]).join(' · ')}) at ${amount} stones, escrowed. Seller closes: .relicprovenance set close ${lot.id}`,
        ['.relicprovenance']);
    }
    if (action === 'close') {
      const lot = w.relicSetAuctions.find(x => x.id === parseInt(ctx.args[2]));
      if (!lot || lot.seller !== ctx.from)
        return R('👑🏺 Only the seller closes a set escrow. Lots: .relicprovenance');
      w.relicSetAuctions = w.relicSetAuctions.filter(x => x !== lot);
      // Wave 13 reserve auctions (.provenancetrial): bidding that
      // never reached reserve sells nothing — bidder refunded, set
      // returns whole to the seller.
      if (lot.bidder && !reserveMet(lot)) {
        const bidder = ctx.peace.db.users[lot.bidder];
        if (bidder) ensureJ(bidder).stones += lot.price;
        for (const id of lot.pieces)
          if (!n.regalia.includes(id)) n.regalia.push(id);
        return R(`👑🏺🔨 *RESERVE NOT MET — set escrow #${lot.id} closes at ${lot.price} under its ${lot.reserve}-stone reserve.* ${lot.bidderName} is refunded whole and the set returns to ${ctx.u.name} (regalia power ${regaliaPower(n)}). Relist deeper: .provenancetrial reserve list <reserve>`);
      }
      if (!lot.bidder) {
        for (const id of lot.pieces)
          if (!n.regalia.includes(id)) n.regalia.push(id);
        return R(`👑🏺 Set escrow #${lot.id} unsold — the set returns whole to ${ctx.u.name} (regalia power ${regaliaPower(n)}).`);
      }
      const net = setEscrowNet(lot.price);
      j.stones += net; n.fame += 6;
      const buyer = ctx.peace.db.users[lot.bidder];
      let buyerPower = 0;
      if (buyer) {
        const bn = ensureNovel(buyer);
        bn.relicProvenance ??= {};
        for (const id of lot.pieces) {
          if (!bn.regalia.includes(id)) bn.regalia.push(id);
          const chain = [...(lot.provenance[id] || [lot.sellerName])];
          if (chain.at(-1) !== lot.bidderName) chain.push(lot.bidderName);
          bn.relicProvenance[id] = chain; // provenance passes with the set
        }
        bn.relicsWon += lot.pieces.length; bn.fame += 8;
        buyerPower = regaliaPower(bn);
      }
      w.chronicle2.unshift(`👑🏺 ${lot.bidderName} won a regalia set at escrow`);
      return R(`👑🏺🔨✨ *SET SOLD — ${lot.pieces.map(id => REGALIA[id][1]).join(' · ')} pass whole to ${lot.bidderName}* for ${lot.price} stones (seller nets ${net}, 5% set gate fee; winner regalia power ${buyerPower} with the set bonus — heir duels and tournaments compose it). Provenance chains pass with every piece: .relicprovenance provenance`,
        ['.sectregalia', '.heirduel']);
    }
    return R('Usage: .relicprovenance set list <reserve> · set bid <lot> <stones> · set close <lot>');
  }
  if (sub === 'vote' || sub === 'succession') {
    const side = (ctx.args[1] || '').toLowerCase();
    const sect = n.immortalSect.id;
    const regency = sect ? w.sectRegencies[sect] : null;
    if (!regency || regency.until <= Date.now())
      return R('👑📜🗳️ No abdication regency stands in your sect to vote on. Abdication seats one: .heirinherit abdicate');
    if (!['confirm', 'dismiss'].includes(side))
      return R(`Usage: .relicprovenance vote confirm|dismiss — the sect votes on ${regency.regentName}'s regency for Sect Heir ${regency.heirName} (rank-weighted to ${REGENCY_SUCCESSION_WEIGHT})`);
    if (regency.regent === ctx.from || regency.heir === ctx.from)
      return R('👑📜🗳️ Regent and heir do not vote on the succession. The sect decides.');
    regency.successionVotes ??= { confirm: {}, dismiss: {} };
    if (regency.successionVotes.confirm[ctx.from]
      || regency.successionVotes.dismiss[ctx.from])
      return R('👑📜🗳️ Your succession vote already stands.');
    regency.successionVotes[side][ctx.from] =
      successionVoteWeight(n.immortalSect.rank);
    n.successionVotes++;
    const total = Object.values(regency.successionVotes[side])
      .reduce((a, b) => a + b, 0);
    if (total < REGENCY_SUCCESSION_WEIGHT)
      return R(`🗳️📜 *SUCCESSION VOTE — ${ctx.u.name} votes to ${side} Regent ${regency.regentName}* (weighted ${total}/${REGENCY_SUCCESSION_WEIGHT}). Sectmates finish it: .relicprovenance vote ${side}`,
        ['.relicprovenance vote ' + side]);
    if (side === 'dismiss') {
      delete w.sectRegencies[sect];
      w.chronicle2.unshift(`👑📜 Sect dismissed abdication regent ${regency.regentName}`);
      return R(`👑📜🗳️✨ *SUCCESSION SETTLED — the sect dismisses Regent ${regency.regentName}* (${total} weighted votes). Sect Heir ${regency.heirName} governs alone now; the regent decrees no more (.regaliarelic decree composes the empty seat).`,
        ['.sectregalia decree tribute', '.regaliarelic regent']);
    }
    regency.until += 3 * DAY;
    regency.successionVotes = { confirm: {}, dismiss: {} };
    w.chronicle2.unshift(`👑📜 Sect confirmed abdication regent ${regency.regentName}`);
    return R(`👑📜🗳️✨ *SUCCESSION CONFIRMED — Regent ${regency.regentName} governs on for Sect Heir ${regency.heirName}* (${total} weighted votes, regency extended 3 days to ${new Date(regency.until).toDateString()}). The regent decrees: .regaliarelic decree <${Object.keys(SECT_DECREES).join('|')}>`,
      ['.regaliarelic decree tribute', '.regaliarelic regent']);
  }
  const sectRegency = n.immortalSect.id
    ? w.sectRegencies[n.immortalSect.id] : null;
  return R(`👑🏺📜🗳️ *RELIC PROVENANCE / SET ESCROWS / SUCCESSION VOTES* — your regalia ${n.regalia.map(id => REGALIA[id][1]).join(' · ') || 'none'} (power ${regaliaPower(n)}) · set escrows by you ${n.setEscrows} · succession votes ${n.successionVotes}\n` +
    (n.regalia.length
      ? n.regalia.map(id => `${REGALIA[id][0]} ${REGALIA[id][1]} — ${(n.relicProvenance[id] || []).join(' → ') || 'unrecorded'}${(n.provenanceVerified || []).includes(id) ? ' ✅ verified (+10)' : ` · stamp: .relicprovenance stamp ${id}`}`).join('\n') + '\n'
      : 'No pieces worn. Forge (crowned heir): .sectregalia forge <piece>\n') +
    (w.relicSetAuctions.length
      ? w.relicSetAuctions.map(l => `#${l.id} SET ${l.pieces.map(id => REGALIA[id][1]).join(' · ')} · ${l.price} stones${l.bidderName ? ` · leading ${l.bidderName}` : ''} · seller ${l.sellerName} — bid: .relicprovenance set bid ${l.id} <stones>`).join('\n') + '\n'
      : 'No sets in escrow. Escrow your whole set: .relicprovenance set list <reserve>\n') +
    (sectRegency && sectRegency.until > Date.now()
      ? `📜 Abdication regency: ${sectRegency.regentName} for Sect Heir ${sectRegency.heirName} until ${new Date(sectRegency.until).toDateString()} — sect votes confirm/dismiss (rank-weighted ${REGENCY_SUCCESSION_WEIGHT}): .relicprovenance vote confirm|dismiss\n`
      : 'No abdication regency in your sect (.heirinherit abdicate seats one).\n') +
    `Stamp provenance (${PROVENANCE_STAMP_COST} stones, +10 heir power): .relicprovenance stamp <piece> · set escrow: .relicprovenance set list|bid|close`,
    ['.relicprovenance set list 300', '.relicprovenance vote confirm', '.regaliarelic']);
}, ['setescrow', 'successionvote']);

// ── Precedent dissent opinions + chain-of-appeals ─────────────────────────
cmd('precedentdissent', 'Precedent dissent opinions + chain-of-appeals', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'dissent' || sub === 'opinion') {
    const lotId = parseInt(ctx.args[1]);
    const ruling = w.arbitrationRulings[lotId];
    if (!ruling)
      return R('Usage: .precedentdissent dissent <lot#> — a minority panelist files a dissent against a standing ruling. Rulings: .precedentdissent');
    if (!(ruling.dissenters || []).includes(ctx.from))
      return R(`👑⚖️📜 Only a minority panelist dissents on lot #${lotId} (the panel ruled for ${ruling.winnerName}). Majority and parties write no dissent.`);
    if (ruling.dissent)
      return R(`👑⚖️📜 A dissent already stands on lot #${lotId} (${ruling.dissent.name}). The appeal bond already carries its discount.`);
    ruling.dissent = { by: ctx.from, name: ctx.u.name, at: Date.now() };
    n.dissentOpinions++; n.fame += 2;
    w.chronicle2.unshift(`👑⚖️📜 Dissent filed on lot #${lotId} by ${ctx.u.name}`);
    return R(`👑⚖️📜✨ *DISSENT OPINION FILED — ${ctx.u.name} dissents from the lot #${lotId} ruling* for ${ruling.winnerName}. The dissent is law's memory of the other road: ${ruling.loserName}'s appeal bond falls ${DISSENT_BOND_DISCOUNT} stones (.sectregalia appeal composes the dissent), dissenter fame +2.`,
      ['.sectregalia appeal ' + lotId, '.precedentchain']);
  }
  if (sub === 'chain' || sub === 'appeal') {
    const lotId = parseInt(ctx.args[1]);
    const outcome = w.appealOutcomes[lotId];
    if (!outcome)
      return R('Usage: .precedentdissent chain <lot#> — the loser of a decided appeal chains one further appeal at double bond. Outcomes: .precedentdissent');
    if (outcome.outcomeLoser !== ctx.from)
      return R(`👑⚖️⛓️ Lot #${lotId}'s appeal was decided for ${outcome.outcomeWinnerName}; only its loser (${outcome.outcomeLoserName}) chains it.`);
    if (w.chainAppeals[lotId])
      return R(`👑⚖️⛓️ A chain appeal already stands on lot #${lotId}. Fresh neutrals vote: .precedentdissent vote ${lotId} appellant|uphold`);
    if (outcome.chained)
      return R(`👑⚖️⛓️ Lot #${lotId} already rode the chain — two appeals is where the law stops.`);
    const bond = chainAppealBond(outcome.bond);
    if (j.stones < bond)
      return R(`Chaining lot #${lotId} bonds ${bond} stones (double the appeal bond; you hold ${j.stones}).`);
    j.stones -= bond; n.chainAppeals++;
    w.chainAppeals[lotId] = { lot: lotId, appellant: ctx.from,
      appellantName: ctx.u.name, winner: outcome.outcomeWinner,
      winnerName: outcome.outcomeWinnerName, bond, votes: {},
      chain: (outcome.chain || 0) + 1, at: Date.now() };
    return R(`👑⚖️⛓️📜 *CHAIN-OF-APPEALS FILED — ${ctx.u.name} chains the lot #${lotId} appeal* (decided for ${outcome.outcomeWinnerName}; chain bond ${bond} escrowed, chain depth ${(outcome.chain || 0) + 1}). Three fresh neutrals decide the last word: .precedentdissent vote ${lotId} appellant|uphold. Overturn returns the bond + equal compensation and flips the precedent; uphold forfeits it.`,
      ['.precedentdissent vote ' + lotId + ' appellant', '.precedentchain']);
  }
  if (sub === 'vote') {
    const lotId = parseInt(ctx.args[1]), side = (ctx.args[2] || '').toLowerCase();
    const appeal = w.chainAppeals[lotId];
    if (!appeal) return R('👑⚖️⛓️ No chain appeal stands on that lot. The appeal loser chains: .precedentdissent chain <lot>');
    if (appeal.appellant === ctx.from || appeal.winner === ctx.from)
      return R('👑⚖️⛓️ Parties do not vote on their own chain appeal. Three fresh neutrals decide.');
    if (!['appellant', 'uphold'].includes(side))
      return R(`Usage: .precedentdissent vote ${lotId} appellant|uphold (${appeal.appellantName} chains, ${appeal.winnerName} holds the appeal outcome)`);
    if (!n.immortalSect.id && citizenTier(n.citizen.lifetime) < 1)
      return R('👑⚖️⛓️ Chain jurors are native-sect heirs or Resident+ citizens, same as panelists.');
    if (appeal.votes[ctx.from]) return R(`👑⚖️⛓️ Already voted on chain appeal #${lotId}.`);
    appeal.votes[ctx.from] = side;
    const votes = Object.values(appeal.votes);
    if (votes.length < APPEAL_PANEL)
      return R(`🗳️⚖️⛓️ Chain vote recorded (${side}) on lot #${lotId}: ${votes.length}/${APPEAL_PANEL}. Fresh neutrals: .precedentdissent vote ${lotId} appellant|uphold`,
        ['.precedentdissent vote ' + lotId + ' appellant']);
    delete w.chainAppeals[lotId];
    const overturned = votes.filter(v => v === 'appellant').length > APPEAL_PANEL / 2;
    w.precedents.push({ lot: lotId,
      outcome: overturned ? 'overturned' : 'upheld',
      appellant: appeal.appellant, // wave 14 citation royalties
      appellantName: appeal.appellantName, winnerName: appeal.winnerName,
      chain: appeal.chain, citations: 0, chained: true, at: Date.now() });
    if (w.appealOutcomes[lotId]) w.appealOutcomes[lotId].chained = true;
    const appellant = ctx.peace.db.users[appeal.appellant];
    const winner = ctx.peace.db.users[appeal.winner];
    if (overturned) {
      const pay = winner ? Math.min(ensureJ(winner).stones, appeal.bond) : 0;
      if (winner) ensureJ(winner).stones -= pay;
      if (appellant) { ensureJ(appellant).stones += appeal.bond + pay; ensureNovel(appellant).fame += 6; }
      w.chronicle2.unshift(`👑⚖️⛓️ Chain appeal overturned lot #${lotId} for ${appeal.appellantName}`);
      return R(`👑⚖️⛓️🏆 *CHAIN APPEAL OVERTURNED — ${appeal.appellantName} takes lot #${lotId} at the end of the chain* (${votes.filter(v => v === 'appellant').length}/${APPEAL_PANEL} fresh neutrals, chain depth ${appeal.chain}). Chain bond ${appeal.bond} returned + ${pay} compensation from ${appeal.winnerName}, fame +6; the flipped outcome is precedent now (.precedentchain). Panel, appeal, chain — the law heard everyone.`,
        ['.precedentchain', '.heirset precedent']);
    }
    if (winner) { ensureJ(winner).stones += appeal.bond; ensureNovel(winner).fame += 3; }
    w.chronicle2.unshift(`👑⚖️⛓️ Chain appeal upheld lot #${lotId} for ${appeal.winnerName}`);
    return R(`👑⚖️⛓️ *CHAIN APPEAL UPHELD — lot #${lotId} stays with ${appeal.winnerName}* (${votes.filter(v => v === 'uphold').length}/${APPEAL_PANEL} uphold, chain depth ${appeal.chain}). ${appeal.appellantName}'s chain bond ${appeal.bond} forfeits. Three hearings, one answer — the chain ends here.`,
      ['.precedentchain', '.heirset precedent']);
  }
  const rulings = Object.values(w.arbitrationRulings);
  const outcomes = Object.values(w.appealOutcomes);
  return R(`👑⚖️📜⛓️ *DISSENT OPINIONS / CHAIN-OF-APPEALS* — dissents by you ${n.dissentOpinions} · chain appeals filed ${n.chainAppeals}\n` +
    (rulings.length
      ? rulings.map(r => `⚖️ Lot #${r.lot} ruled for ${r.winnerName} over ${r.loserName}${r.dissent ? ` · 📜 dissent by ${r.dissent.name} (appeal bond -${DISSENT_BOND_DISCOUNT})` : (r.dissenters || []).length ? ` · minority may dissent: .precedentdissent dissent ${r.lot}` : ' · unanimous, no dissent lies'}`).join('\n') + '\n'
      : 'No panel ruling standing. Panels rule answered disputes: .heirtourney panel seat <lot>\n') +
    (outcomes.length
      ? outcomes.slice(-5).map(o => `⛓️ Lot #${o.lot} appeal ${o.outcome} for ${o.outcomeWinnerName}${o.chained ? ' · chain spent' : ` · loser chains at ${chainAppealBond(o.bond)}: .precedentdissent chain ${o.lot}`}`).join('\n') + '\n'
      : 'No appeal decided yet — outcomes open the chain (.sectregalia appeal).\n') +
    `File a dissent (minority panelist): .precedentdissent dissent <lot> · chain an appeal (appeal loser, double bond): .precedentdissent chain <lot> · neutrals: .precedentdissent vote <lot> appellant|uphold`,
    ['.precedentdissent dissent', '.precedentchain', '.sectregalia']);
}, ['dissentopinion', 'chainappeal']);

// ── Curse veto overrides + ultimate combos ───────────────────────────────
cmd('curseoverride', 'Raid curse veto overrides + ultimate combos', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const raid = w.guildRaid;
  if (sub === 'override' || sub === 'restore') {
    if (!raid) return R('🏷️🌕↩️ No raid open. S-tag leader: .guildraid open, then draft: .raiddraft open');
    if (!raid.draft || raid.draft.sealed)
      return R('🏷️🌕↩️ Overrides land in the curse pick phase — after .raiddraft open, before the leader seals a curse.');
    if (raid.party[ctx.from] === undefined) return R('🏷️🌕↩️ Only party members override vetoes. Join: .guildraid join');
    const id = (ctx.args[1] || '').toLowerCase(), curse = RAID_CURSES[id];
    if (!curse) return R('Usage: .curseoverride override <' + Object.keys(RAID_CURSES).join('|') + '> — restore a vetoed curse to the pick phase');
    if (!(raid.vetoedCurses || []).includes(id))
      return R(`🏷️🌕↩️ The ${curse[1]} stands unvetoed — it can already be picked (.cursefusion pick ${id}) and sealed.`);
    const vetoer = Object.entries(raid.curseVetoes || {})
      .find(([, v]) => v === id)?.[0];
    if (vetoer === ctx.from)
      return R('🏷️🌕↩️ The vetoer does not override their own veto. The party overrules, or the veto stands.');
    raid.vetoOverrides ??= {};
    raid.vetoOverrides[id] ??= {};
    if (raid.vetoOverrides[id][ctx.from])
      return R(`🏷️🌕↩️ Your override voice already stands on the ${curse[1]} (${Object.keys(raid.vetoOverrides[id]).length}/${CURSE_OVERRIDE_VOTES}).`);
    raid.vetoOverrides[id][ctx.from] = ctx.u.name;
    const votes = Object.keys(raid.vetoOverrides[id]).length;
    if (votes < CURSE_OVERRIDE_VOTES)
      return R(`🗳️🌕↩️ *VETO OVERRIDE VOICE — ${ctx.u.name} moves to restore the ${curse[1]}* (${votes}/${CURSE_OVERRIDE_VOTES}). One more party member overrules the veto: .curseoverride override ${id}`,
        ['.curseoverride override ' + id, '.curseveto']);
    raid.vetoedCurses = raid.vetoedCurses.filter(c => c !== id);
    delete raid.vetoOverrides[id];
    raid.overriddenCurses ??= []; // wave 13 counter-vetoes (.counterveto)
    if (!raid.overriddenCurses.includes(id)) raid.overriddenCurses.push(id);
    n.curseOverrides++; n.fame += 2;
    w.chronicle2.unshift(`🏷️🌕↩️ Veto overridden: the ${curse[1]} restored`);
    return R(`🏷️🌕↩️✨ *CURSE VETO OVERRIDDEN — the ${curse[1]} returns to the pick phase!* ${CURSE_OVERRIDE_VOTES} party voices overruled the veto: it can be picked (.cursefusion pick ${id}) and sealed (.raiddraft curse ${id} composes the restored list) again, overrider fame +2. One veto strikes; the party answers.`,
      ['.cursefusion pick ' + id, '.raiddraft']);
  }
  if (sub === 'combo' || sub === 'prime') {
    if (!raid) return R('🏷️🌟🎼 No raid open. S-tag leader: .guildraid open');
    if (raid.party[ctx.from] === undefined) return R('🏷️🌟🎼 Only party members prime ultimate combos. Join: .guildraid join');
    const id = (ctx.args[1] || '').toLowerCase(), ult = RAID_ULTIMATES[id];
    if (!ult) return R('Usage: .curseoverride combo <' + Object.keys(RAID_ULTIMATES).join('|') + '> — prime a second synergy kind to ride the ultimate (+15%)\n' +
      Object.entries(RAID_ULTIMATES).map(([k, [icon, label, syn]]) => `${icon} ${k} — ${label} (${syn} synergy)`).join('\n'));
    if ((raid.bannedUltimates || []).includes(id))
      return R(`🏷️🌟🎼🚫 ${ult[1]} was banned in the draft ban phase (.raidbanphase) — a banned kind primes no combo.`);
    const synergies = raidSynergies(raid.roles || {}).map(([s]) => s);
    if (!synergies.includes(ult[2]))
      return R(`🏷️🌟🎼 A ${ult[1]} combo needs the ${ult[2]} synergy live (roles: ${Object.values(raid.roles || {}).join(', ') || 'none'}). Compose roles first: .raidrole`);
    if (raid.ultimateCombo)
      return R(`🏷️🌟🎼 The ${raid.ultimateCombo.label} combo already stands primed by ${raid.ultimateCombo.byName}. Unleash it: .raiddraft ultimate`);
    raid.ultimateCombo = { ultId: id, label: ult[1], synergy: ult[2],
      by: ctx.from, byName: ctx.u.name, at: Date.now() };
    return R(`🏷️🌟🎼✨ *ULTIMATE COMBO PRIMED — ${ult[0]} ${ult[1]}* rides the party's next synergy ultimate (+15%, stacking with a fused curse — .raiddraft ultimate composes the combo). Charge ${raid.ultCharge || 0}/${ULTIMATE_CHARGE}: synergy strikes charge it (.guildraid strike), then unleash.`,
      ['.raiddraft ultimate', '.guildraid strike']);
  }
  return R(`🏷️🌕↩️🌟🎼 *CURSE VETO OVERRIDES / ULTIMATE COMBOS* — overrides by you ${n.curseOverrides} · combos unleashed ${n.ultimateCombos}\n` +
    (raid?.draft
      ? `Draft: stage ${raid.draft.stage} · curse ${raid.draft.curse || 'unsealed'}${raid.draft.fusedCurse ? ' + fused ' + raid.draft.fusedCurse : ''} · vetoed ${(raid.vetoedCurses || []).join(', ') || 'none'} · combo ${raid.ultimateCombo ? raid.ultimateCombo.label + ' primed' : 'none'} · ultimate charge ${raid.ultCharge || 0}/${ULTIMATE_CHARGE}\n`
      : 'No raid draft standing. S-tag leader: .guildraid open → .raiddraft open\n') +
    `Override a veto (${CURSE_OVERRIDE_VOTES} party voices restore the curse): .curseoverride override <id>\nPrime an ultimate combo (live synergy kind, +15%): .curseoverride combo <${Object.keys(RAID_ULTIMATES).join('|')}> · unleash: .raiddraft ultimate`,
    ['.curseoverride override bloodmoon', '.curseoverride combo bulwarkslam', '.curseveto']);
}, ['vetooverride', 'ultimatecombo']);

// ── Regent removal appeals + public audit ledgers ────────────────────────
cmd('regentappeal', 'Regent removal appeals + public audit ledgers', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region;
  const town = (w.mayors[region] ??= { mayor: null, mayorName: null, termAt: 0, election: null, salaryAt: 0 });
  const treasury = (w.treasuries[region] ??= { balance: 0, ledger: [] });
  const tier = citizenTier(n.citizen.lifetime);
  if (sub === 'ledger' || sub === 'publish' || sub === 'public') {
    const action = sub === 'ledger' ? (ctx.args[1] || '').toLowerCase() : sub;
    if (action === 'publish' || sub === 'publish') {
      if (tier < 1) return R('Visitors do not publish town ledgers. Become a Resident first: .settlement serve');
      if (!town.regent && !(town.regentLedger || []).length)
        return R(`🏛️👑📖 No regent ledger stands in ${REGIONS[region].name} to publish. A governing regent ledgers every act (.regentaudit).`);
      if (town.ledgerPublic)
        return R(`🏛️👑📖 The ${REGIONS[region].name} regent ledger already stands public (audit line ${fmt(PUBLIC_LEDGER_AUDIT_THRESHOLD)}). Read it: .regentappeal ledger`);
      town.ledgerPublic = true; town.ledgerPublishedBy = ctx.u.name;
      n.ledgersPublished++; n.fame += 3;
      w.chronicle2.unshift(`🏛️👑📖 Regent ledger published in ${REGIONS[region].name}`);
      return R(`🏛️👑📖✨ *AUDIT LEDGER PUBLISHED — ${REGIONS[region].name}'s regent books stand open to every citizen* (published by ${ctx.u.name}, fame +3). Sunlight lowers the audit line to ${fmt(PUBLIC_LEDGER_AUDIT_THRESHOLD)} (.regentaudit audit composes the public ledger). Read the books: .regentappeal ledger`,
        ['.regentappeal ledger', '.regentaudit audit']);
    }
    const acts = town.regentLedger || [];
    const total = acts.reduce((sum, x) => sum + x.amount, 0);
    return R(`🏛️👑📖 *PUBLIC AUDIT LEDGER — ${REGIONS[region].name}* · regent ${town.regent ? `*${town.regentName}*` : 'none'} · ledger ${town.ledgerPublic ? `PUBLIC (by ${town.ledgerPublishedBy}, audit line ${fmt(PUBLIC_LEDGER_AUDIT_THRESHOLD)})` : `closed (audit line ${fmt(REGENT_AUDIT_THRESHOLD)}; a Resident publishes: .regentappeal ledger publish)`} · treasury ${fmt(treasury.balance)}\n` +
      (acts.length
        ? acts.map(x => `📖 ${x.kind} — ${fmt(x.amount)} · ${new Date(x.at).toDateString()}`).join('\n')
          + `\nLedgered total ${fmt(total)} over ${acts.length} acts.\n`
        : 'No ledgered regent acts this term.\n') +
      (treasury.ledger.length
        ? `Treasury book:\n${treasury.ledger.slice(0, 5).join('\n')}\n` : '') +
      `Publish the ledger (Resident+): .regentappeal ledger publish · audit it: .regentaudit audit`,
      ['.regentappeal ledger publish', '.regentaudit audit']);
  }
  if (sub === 'appeal' || sub === 'support') {
    const removal = town.lastRegentRemoval;
    if (!removal)
      return R('🏛️👑⚖️ No regent removal stands to appeal. Recalls (.regentrecall recall) and term ends (.regentaudit term) record removals here.');
    if (sub === 'appeal') {
      if (removal.regent !== ctx.from)
        return R(`🏛️👑⚖️ Only the removed regent (${removal.regentName}, removed by ${removal.reason}) appeals the removal. Citizens support: .regentappeal support`);
      if (town.regent)
        return R(`🏛️👑⚖️ ${town.regentName} already holds the ${REGIONS[region].name} regency — a removal appeal reseats nobody over a seated regent.`);
      if (removal.appealed)
        return R(`🏛️👑⚖️ Your removal appeal already stands (${Object.keys(removal.support || {}).length}/${REGENT_REMOVAL_APPEAL_SUPPORTERS} supporters). Citizens decide: .regentappeal support`);
      removal.appealed = true; removal.support ??= {};
      return R(`🏛️👑⚖️📜 *REMOVAL APPEAL FILED — ${ctx.u.name} appeals the ${removal.reason} removal from the ${REGIONS[region].name} regency.* ${REGENT_REMOVAL_APPEAL_SUPPORTERS} citizens supporting reseats the regent while the seat stands vacant: .regentappeal support`,
        ['.regentappeal support', '.regentappeal ledger']);
    }
    if (!removal.appealed)
      return R(`🏛️👑⚖️ ${removal.regentName} has not appealed the removal. They file: .regentappeal appeal`);
    if (tier < 1) return R('Visitors do not judge removal appeals. Become a Resident first: .settlement serve');
    if (removal.regent === ctx.from)
      return R('🏛️👑⚖️ Appellants do not support their own appeal. Citizens decide.');
    removal.support ??= {};
    if (removal.support[ctx.from])
      return R(`🏛️👑⚖️ Already supporting ${removal.regentName}'s removal appeal.`);
    removal.support[ctx.from] = 1;
    const count = Object.keys(removal.support).length;
    if (count < REGENT_REMOVAL_APPEAL_SUPPORTERS)
      return R(`🗳️⚖️ Support pledged to *${removal.regentName}'s* removal appeal (${count}/${REGENT_REMOVAL_APPEAL_SUPPORTERS}). One more citizen: .regentappeal support`,
        ['.regentappeal support']);
    if (town.regent) {
      town.lastRegentRemoval = null;
      return R(`🏛️👑⚖️ The appeal carried, but ${town.regentName} already holds the regency — ${removal.regentName} is vindicated, not reseated.`);
    }
    seatRegent(town, removal.regent, removal.regentName);
    const restored = ctx.peace.db.users[removal.regent];
    // Wave 13 removal-appeal bonds (.removalbond): reseating
    // returns the posted bond +10%.
    const bondBack = removal.bond ? removalBondReturn(removal.bond) : 0;
    if (restored) {
      const rn = ensureNovel(restored);
      rn.regentRemovalAppeals++; rn.fame += 5;
      if (bondBack) ensureJ(restored).stones += bondBack;
    }
    town.lastRegentRemoval = null;
    w.chronicle2.unshift(`🏛️👑⚖️ ${removal.regentName} reseated as regent in ${REGIONS[region].name}`);
    return R(`🏛️👑⚖️🏆 *REMOVAL APPEAL UPHELD — ${removal.regentName} is reseated as Regent of ${REGIONS[region].name}* (${count} citizens; fresh ${REGENT_TERM_DAYS}-day term, fame +5${bondBack ? `; appeal bond returns ${bondBack} stones (+10% — .removalbond)` : ''}). A governing regent again: budgets and decrees compose the seat (.mayorbudget/.decree), and the ledger starts clean — publish it and keep it clean: .regentappeal ledger publish`,
      ['.regentaudit', '.mayorbudget']);
  }
  const removal = town.lastRegentRemoval;
  return R(`🏛️👑⚖️📖 *REGENT REMOVAL APPEALS / PUBLIC LEDGERS — ${REGIONS[region].name}* · mayor ${town.mayor ? `*${town.mayorName}*` : 'none'} · regent ${town.regent ? `*${town.regentName}*` : 'none'} · ledger ${town.ledgerPublic ? 'PUBLIC' : 'closed'} (audit line ${fmt(auditThresholdFor(town))}) · treasury ${fmt(treasury.balance)}\n` +
    (removal
      ? `⚖️ Removal on record: ${removal.regentName} removed by ${removal.reason}${removal.appealed ? ` — appeal stands (${Object.keys(removal.support || {}).length}/${REGENT_REMOVAL_APPEAL_SUPPORTERS} supporters): .regentappeal support` : ' — the removed regent appeals: .regentappeal appeal'}\n`
      : 'No removal on record. Recall a regent: .regentrecall recall · term clock: .regentaudit term\n') +
    `Read/publish the audit ledger: .regentappeal ledger [publish] · removal appeal: .regentappeal appeal · citizens: .regentappeal support`,
    ['.regentappeal ledger', '.regentaudit audit', '.regentrecall']);
}, ['removalappeal', 'auditledger']);

// ── League promotion playoffs + dowry escrows ─────────────────────────────
cmd('leagueplayoff', 'Stable league promotion playoffs + marriage dowry escrows', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const playoff = w.leaguePlayoff;
  const myMount = () => n.offspring.filter(o => o.mount)
    .sort((a, b) => mountRaceSpeed(b, j) - mountRaceSpeed(a, j))[0];
  if (sub === 'join' || sub === 'enter') {
    const mount = myMount();
    if (!mount) return R('🐎🏆 No mount in your stable. A mutated beast takes saddle form: .mutlineage mount');
    if (playoff.entries[ctx.from])
      return R(`🐎🏆 Already entered in the promotion playoff (${Object.keys(playoff.entries).length} riders, pool ${playoff.pool} stones). Race it: .leagueplayoff race`);
    const entry = playoffEntryFor(n.leaguePts);
    const division = LEAGUE_DIVISIONS[leagueDivisionFor(n.leaguePts)][1];
    if (j.stones < entry)
      return R(`Playoff entry escrows ${entry} stones (${division} + 100 playoff stake; you hold ${j.stones}).`);
    j.stones -= entry; playoff.pool += entry;
    playoff.entries[ctx.from] = { name: ctx.u.name, mountName: mount.name,
      division, entry, pts: n.leaguePts, at: Date.now() };
    return R(`🐎🏆⬆️ *PROMOTION PLAYOFF ENTRY — ${ctx.u.name} on ${mount.name}* (speed ${mountRaceSpeed(mount, j)}, ${division}, ${n.leaguePts} league pts) enters playoff ${playoff.season} for ${entry} escrowed stones (${Object.keys(playoff.entries).length} riders, pool ${playoff.pool}). The winner banks +${playoffPromotionPts(n.leaguePts)} league pts — promotion pace (.leaguedivision composes the pts). Any entrant starts: .leagueplayoff race`,
      ['.leagueplayoff race', '.leaguedivision']);
  }
  if (sub === 'race' || sub === 'run') {
    const ids = Object.keys(playoff.entries).filter(id => ctx.peace.db.users[id]);
    if (ids.length < 2)
      return R(`🐎🏆 A promotion playoff needs two riders (entered ${ids.length}). Riders join: .leagueplayoff join`);
    if (!playoff.entries[ctx.from])
      return R('🐎🏆 Only entered riders start the playoff. Join: .leagueplayoff join');
    const rows = ids.map(id => {
      const u = ctx.peace.db.users[id], uj = ensureJ(u), un = ensureNovel(u);
      const mount = un.offspring.filter(o => o.mount)
        .sort((a, b) => mountRaceSpeed(b, uj) - mountRaceSpeed(a, uj))[0];
      return { id, name: playoff.entries[id].name, mount,
        speed: mount ? Math.round(mountRaceSpeed(mount, uj) * (0.9 + ctx.peace.rng() * 0.2)) : 0 };
    }).sort((a, b) => b.speed - a.speed);
    const winner = rows[0];
    const wn = ensureNovel(ctx.peace.db.users[winner.id]);
    const before = LEAGUE_DIVISIONS[leagueDivisionFor(wn.leaguePts)][1];
    const gain = playoffPromotionPts(wn.leaguePts);
    const prize = leagueRacePrize(playoff.pool);
    for (const row of rows) {
      const un = ensureNovel(ctx.peace.db.users[row.id]);
      un.playoffRaces++; un.leagueRaces++; un.mountRaces++;
      un.leaguePts += row.id === winner.id ? gain : 1;
    }
    wn.playoffWins++; wn.leagueWins++; wn.mountRaceWins++; wn.fame += 10;
    ensureJ(ctx.peace.db.users[winner.id]).stones += prize;
    if (winner.mount) {
      winner.mount.power += 25;
      syncOffspring(ensureJ(ctx.peace.db.users[winner.id]), wn);
    }
    const after = LEAGUE_DIVISIONS[leagueDivisionFor(wn.leaguePts)][1];
    const season = playoff.season;
    playoff.entries = {}; playoff.pool = 0; playoff.season++;
    w.chronicle2.unshift(`🐎🏆⬆️ ${winner.name} won promotion playoff ${season}`);
    return R(`🐎🏆⬆️🏁 *PROMOTION PLAYOFF ${season} — ${winner.name}${winner.mount ? `'s ${winner.mount.name}` : ''} takes the course!*\n${rows.map((r, i) => `${i + 1}. ${r.name} — speed ${r.speed}`).join('\n')}\nPrize ${prize} stones (90% pool), fame +10, mount power +25, league pts +${gain} (field +1)${after !== before ? ` — *PROMOTED: ${before} → ${after}* (entry now ${leagueEntryFor(wn.leaguePts)} stones — .stableleague join composes the division)` : ` (${after}, ${wn.leaguePts} pts)`}. Playoff ${playoff.season} entries open: .leagueplayoff join`,
      ['.leagueplayoff join', '.stableleague join']);
  }
  if (sub === 'dowry' || sub === 'escrow') {
    const action = (ctx.args[1] || '').toLowerCase();
    if (action === 'escrow' || action === 'pay' || sub === 'escrow') {
      const amount = parseInt(ctx.args[2] || ctx.args[1]) || 0;
      if (!n.household?.spouse)
        return R('🧎💍💰 Dowry escrows seal a household marriage. Marry houses first: .stableleague marry propose @householder');
      if (amount < 100)
        return R('Usage: .leagueplayoff dowry escrow <stones≥100> — escrow a dowry until your spouse house releases it');
      if (w.dowryEscrows[ctx.from])
        return R(`🧎💍💰 Your dowry escrow already stands (${w.dowryEscrows[ctx.from].amount} stones to ${w.dowryEscrows[ctx.from].toHouse}). ${n.household.spouse.houseName} releases: .leagueplayoff dowry release · or cancel: .leagueplayoff dowry cancel`);
      if (j.stones < amount)
        return R(`Dowry escrow holds ${amount} stones (you hold ${j.stones}).`);
      j.stones -= amount;
      w.dowryEscrows[ctx.from] = { amount, from: ctx.from,
        fromName: ctx.u.name, fromHouse: n.household.name,
        to: n.household.spouse.id, toName: n.household.spouse.name,
        toHouse: n.household.spouse.houseName, at: Date.now() };
      n.dowryEscrows++;
      return R(`🧎💍💰🔒 *DOWRY ESCROWED — ${n.household.name} escrows ${amount} stones for ${n.household.spouse.houseName}.* Escrowed dowry trains nobody yet (.mountrace household train composes only released dowry). ${n.household.spouse.houseName} releases it into the marriage: .leagueplayoff dowry release`,
        ['.leagueplayoff dowry release', '.mountrace household train']);
    }
    if (action === 'release' || action === 'claim') {
      const esc = Object.values(w.dowryEscrows).find(e => e.to === ctx.from);
      if (!esc)
        return R('🧎💍💰 No dowry escrow waits on your house. A spouse escrows: .leagueplayoff dowry escrow <stones>');
      delete w.dowryEscrows[esc.from];
      // Wave 13 dowry escrow interest (.playoffrelegation): 1% a
      // day held, capped 10%, pays into the released dowry.
      // Wave 14 compounding (.reprieve): a compound-marked escrow
      // earns compounded interest instead of simple.
      const interest = esc.compound
        // Wave 15 compound tiers (.reprievebond): tier 2 compounds
        // at 1.5%/day capped 25%.
        ? dowryCompoundTierInterest(esc.amount, esc.at,
            esc.compoundTier || 1)
        : dowryEscrowInterest(esc.amount, esc.at);
      const payout = esc.amount + interest;
      j.stones += payout;
      const payer = ctx.peace.db.users[esc.from];
      const total = (n.household?.spouse?.dowry || 0) + payout;
      if (n.household?.spouse) n.household.spouse.dowry = total;
      if (payer) {
        const pn = ensureNovel(payer);
        if (pn.household?.spouse?.id === ctx.from)
          pn.household.spouse.dowry = total;
        pn.dowriesPaid++; pn.fame += 4;
      }
      n.fame += 4;
      w.chronicle2.unshift(`🧎💍💰 Dowry escrow released to ${esc.toHouse}`);
      return R(`🧎💍💰✨ *DOWRY ESCROW RELEASED — ${esc.toHouse} takes ${payout} stones from ${esc.fromHouse}*${interest ? ` (${esc.amount} escrow + ${interest} interest for the days held — .playoffrelegation)` : ''} (dowry total ${total}, tier ${dowryTierFor(total)}/3). Both houses now drill servant-form beasts +${dowryTrainBonus(total)} deeper a training (.mountrace household train composes the released dowry), fame +4 both.`,
        ['.mountrace household train', '.leaguedivision']);
    }
    if (action === 'cancel') {
      const esc = w.dowryEscrows[ctx.from];
      if (!esc) return R('🧎💍💰 You hold no dowry escrow to cancel.');
      delete w.dowryEscrows[ctx.from];
      j.stones += esc.amount;
      return R(`🧎💍💰 Dowry escrow cancelled — ${esc.amount} stones return to ${ctx.u.name}. The marriage stands; the endowment waits.`);
    }
    return R('Usage: .leagueplayoff dowry escrow <stones> · dowry release (spouse house) · dowry cancel (payer)');
  }
  const division = leagueDivisionFor(n.leaguePts);
  const myEscrow = w.dowryEscrows[ctx.from];
  const waiting = Object.values(w.dowryEscrows).find(e => e.to === ctx.from);
  return R(`🐎🏆⬆️🧎💍💰 *PROMOTION PLAYOFFS / DOWRY ESCROWS* — playoff ${playoff.season} · pool ${playoff.pool} stones · riders ${Object.keys(playoff.entries).length} · your ${n.leaguePts} league pts (*${LEAGUE_DIVISIONS[division][1]}*, playoff entry ${playoffEntryFor(n.leaguePts)}, win banks +${playoffPromotionPts(n.leaguePts)} pts) · playoffs ${n.playoffRaces} (wins ${n.playoffWins})\n` +
    (Object.values(playoff.entries).length
      ? Object.values(playoff.entries).map(e => `🐎 ${e.name} on ${e.mountName} (${e.division})`).join('\n') + '\n'
      : 'No riders entered this playoff.\n') +
    `Household ${n.household ? `${n.household.name}${n.household.spouse ? ` 💍 ${n.household.spouse.houseName} (released dowry ${n.household.spouse.dowry || 0}, tier ${dowryTierFor(n.household.spouse.dowry || 0)})` : ' (unmarried)'}` : 'none'}${myEscrow ? ` · 🔒 your escrow ${myEscrow.amount} to ${myEscrow.toHouse} awaiting release` : ''}${waiting ? ` · 🔒 ${waiting.amount} escrowed for your house — release: .leagueplayoff dowry release` : ''}\n` +
    `Enter the playoff: .leagueplayoff join · race: .leagueplayoff race\nEscrow a dowry (≥100, trains only once released): .leagueplayoff dowry escrow <stones> · spouse releases: .leagueplayoff dowry release`,
    ['.leagueplayoff join', '.leagueplayoff dowry escrow 500', '.stableleague']);
}, ['promotionplayoff', 'dowryescrow']);

// ── Compulsory-royalty audits + cross-strain booster courses ─────────────
cmd('royaltyaudit', 'Patent compulsory-royalty audits + cross-strain booster courses', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'audit') {
    const name = ctx.args.slice(1).join(' ').trim();
    const patent = name ? w.patents[name.toLowerCase()]
      : Object.values(w.patents).find(pt =>
          pt.compulsoryLicensees?.[ctx.from]);
    if (!patent)
      return R('Usage: .royaltyaudit audit <patent name> — a compulsory licensee audits the holder\'s royalty ledger for a rebate. Licenses: .patentcompulsory');
    if (!patent.compulsoryLicensees?.[ctx.from])
      return R(`☠️📜🔍 Only a compulsory licensee audits *${patent.name}*'s royalties. Take the court license first: .patentcompulsory license ${patent.name}`);
    patent.royaltyAudits ??= {};
    if (patent.royaltyAudits[ctx.from])
      return R(`☠️📜🔍 Your royalty audit of *${patent.name}* already stands (rebate ${patent.royaltyAudits[ctx.from]} stones recovered). The ledger balances now.`);
    const rebate = royaltyAuditRebate(patent.royalties);
    if (rebate < 1)
      return R(`☠️📜🔍 *${patent.name}*'s royalty ledger holds ${patent.royalties || 0} stones — nothing to rebate yet. Licensed brews stay royalty-free (.antidote brew); compulsory fees fill the ledger.`);
    patent.royaltyAudits[ctx.from] = rebate;
    patent.royalties -= rebate;
    const holder = ctx.peace.db.users[patent.owner];
    if (holder) ensureJ(holder).stones =
      Math.max(0, ensureJ(holder).stones - rebate);
    j.stones += rebate;
    n.royaltyAudits++; n.fame += 3;
    w.chronicle2.unshift(`☠️📜🔍 Royalty audit rebated a licensee under ${patent.name}`);
    return R(`☠️📜🔍✨ *COMPULSORY-ROYALTY AUDIT — ${patent.name}*'s ledger reconciled: ${patent.compulsoryCount || 0} compulsory licenses, ${patent.compulsoryFees || 0} stones in court fees, royalties recorded. Auditor ${ctx.u.name} recovers a ${rebate}-stone rebate (10% of recorded royalties) from ${patent.ownerName}; ledger left ${patent.royalties}, fame +3. Licensed brews remain royalty-free with no evidence (.antidote brew composes the license).`,
      ['.antidote brew cleardew', '.patentcompulsory']);
  }
  if (sub === 'course' || sub === 'cross') {
    const strain = (ctx.args[1] || '').toLowerCase(), variant = POISON_STRAINS[strain];
    if (!variant)
      return R('Usage: .royaltyaudit course <' + Object.keys(POISON_STRAINS).join('|') + '> — a cross-strain booster course schools one strain from a completed course in another');
    if (!n.vaccine.level)
      return R('💉🧬 Cross-strain courses deepen a started vaccine course. Vaccinate first: .patentsuit vaccine');
    n.vaccine.variants ??= {};
    const teacher = Object.entries(n.vaccine.variants)
      .find(([id, lvl]) => id !== strain && lvl >= VARIANT_BOOSTER_MAX);
    if (!teacher)
      return R(`💉🧬 A cross-strain course needs a COMPLETED variant course in another strain to teach from (yours: ${Object.entries(n.vaccine.variants).map(([id, lvl]) => `${id} ${lvl}/${VARIANT_BOOSTER_MAX}`).join(' · ') || 'none'}). Complete one: .patentterm booster <strain>`);
    if ((n.vaccine.variants[strain] || 0) >= VARIANT_BOOSTER_MAX)
      return R(`💉🧬 ${variant[1]} variant course already complete (${VARIANT_BOOSTER_MAX}/${VARIANT_BOOSTER_MAX}). Resistance vs strain ${Math.round(poisonResistanceFor(n, strain) * 100)}%.`);
    if (j.mats.herbs < CROSS_STRAIN_COURSE_HERBS)
      return R(`A cross-strain course burns ${CROSS_STRAIN_COURSE_HERBS} herbs (have ${j.mats.herbs}).`);
    if (!spendEnergy(j, 15)) return R(`⚡ Need 15 energy for the course (have ${j.energy}).`);
    j.mats.herbs -= CROSS_STRAIN_COURSE_HERBS;
    n.vaccine.variants[strain] = (n.vaccine.variants[strain] || 0) + 1;
    n.impurity = Math.min(150, n.impurity + 5);
    n.crossStrainCourses++;
    const cleansed = noteCleansing(n);
    return R(`💉🧬🎓✨ *CROSS-STRAIN BOOSTER COURSE — ${POISON_STRAINS[teacher[0]][1]} mastery schools ${variant[1]} to variant ${n.vaccine.variants[strain]}/${VARIANT_BOOSTER_MAX}* (impurity +5 → ${n.impurity}). Resistance against ${variant[1]}-coated weapons now ${Math.round(poisonResistanceFor(n, strain) * 100)}% total (variant +${Math.round(variantResistance(n, strain) * 100)}% incl. cross-resistance — .poisoncraft strike composes the strain).${cleansed}`,
      ['.royaltyaudit', '.poisoncraft']);
  }
  const patents = Object.values(w.patents);
  return R(`☠️📜🔍💉🧬🎓 *COMPULSORY-ROYALTY AUDITS / CROSS-STRAIN COURSES* — audits by you ${n.royaltyAudits} · courses taken ${n.crossStrainCourses} · vaccine Lv${n.vaccine.level}/3\n` +
    (patents.length
      ? patents.map(pt => `📜 ${pt.name} — ${pt.ownerName} · royalties ${pt.royalties || 0} · compulsory licenses ${pt.compulsoryCount || 0}${pt.compulsoryLicensees?.[ctx.from] ? ` · you may audit (rebate ${royaltyAuditRebate(pt.royalties)}): .royaltyaudit audit ${pt.name}` : ''}`).join('\n') + '\n'
      : 'No patents standing. Register one: .poisonpatent patent <name>\n') +
    Object.entries(POISON_STRAINS).map(([id, [icon, label]]) =>
      `${icon} ${id} ${label} — variant ${(n.vaccine.variants?.[id] || 0)}/${VARIANT_BOOSTER_MAX} · resistance vs strain ${Math.round(poisonResistanceFor(n, id) * 100)}%`).join('\n') +
    `\nAudit a compulsory license's royalties (10% rebate): .royaltyaudit audit <patent>\nCross-strain course (${CROSS_STRAIN_COURSE_HERBS} herbs, completed course teaches): .royaltyaudit course <strain>`,
    ['.royaltyaudit audit', '.royaltyaudit course rot', '.patentcompulsory']);
}, ['compulsoryroyalty', 'boostercourse']);

// ── Gen10 stud syndicates + dividend buybacks ────────────────────────────
cmd('gen10syndicate', 'Pet gen10 origin-void stud syndicates + dividend buybacks', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'list') {
    const price = parseInt(ctx.args[1]) || 0;
    const o = n.offspring.filter(x => x.gen === 10).at(-1);
    if (!o) return R('🐾🌌🕳️ Only gen10 origin-void blood stands in a gen10 syndicate. Fuse void + origin: .petgen10 fuse <name>');
    const floor = pedigreeStudFloor(o);
    if (price < floor)
      return R(`🐾 Pedigree prices this blood: ${o.name} is worth ${pedigreeValue(o)}, gen10 syndicate hire floor ${floor} stones (you asked ${price}).`);
    if (w.studSyndicates.some(l => l.owner === ctx.from && l.stud.name === o.name))
      return R(`🐾 ${o.name} already stands in a syndicate. Close: .petsource syndicate close <lot>`);
    const lot = { id: w.seq++, owner: ctx.from, ownerName: ctx.u.name, price,
      members: { [ctx.from]: ctx.u.name }, hires: 0, gen10: true,
      stud: { name: o.name, form: o.form, gen: 10, lineage: o.lineage,
        power: o.power, parents: o.parents, mutation: o.mutation || null,
        pedigree: pedigreeValue(o) },
      at: Date.now() };
    w.studSyndicates.push(lot); n.gen10Syndicates++;
    return R(`🐾🌌🕳️🤝 *GEN10 STUD SYNDICATE lot #${lot.id} — ${o.name}* (${o.form}, gen 10, power ${o.power}, pedigree ${lot.stud.pedigree}) stands at stud for ${price} stones a hire. Shareholders buy in (${GEN10_SYNDICATE_SHARE} stones) and split every hire weighted: .gen10syndicate join ${lot.id} · buyers mate a gen9 void beast: .gen10syndicate hire ${lot.id}`,
      ['.gen10syndicate']);
  }
  if (sub === 'join') {
    const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[1]));
    if (!lot) return R('Usage: .gen10syndicate join <lot> — syndicates: .gen10syndicate');
    if (lot.members[ctx.from]) return R(`🐾🤝 Already a shareholder in syndicate #${lot.id} (${Object.keys(lot.members).length} members, ${lot.hires} hires).`);
    if (j.stones < GEN10_SYNDICATE_SHARE)
      return R(`A syndicate share costs ${GEN10_SYNDICATE_SHARE} stones (you hold ${j.stones}).`);
    j.stones -= GEN10_SYNDICATE_SHARE;
    const owner = ctx.peace.db.users[lot.owner];
    if (owner) ensureJ(owner).stones += GEN10_SYNDICATE_SHARE;
    lot.members[ctx.from] = ctx.u.name; n.syndicateShares++;
    return R(`🐾🤝 *SYNDICATE SHARE BOUGHT — ${ctx.u.name} joins syndicate #${lot.id}* (${lot.stud.name}, ${Object.keys(lot.members).length} shareholders). Paid ${GEN10_SYNDICATE_SHARE} stones to ${lot.ownerName}; hire fees split by weight (yours ×${syndicateWeightFor(lot, ctx.from)}). Buyers: .gen10syndicate hire ${lot.id}`,
      ['.gen10syndicate']);
  }
  if (sub === 'hire') {
    const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[1]));
    if (!lot) return R('Usage: .gen10syndicate hire <lot> — syndicates: .gen10syndicate');
    if (!lot.gen10 && lot.stud.gen !== 10)
      return R(`🐾 Syndicate #${lot.id} stands gen${lot.stud.gen} blood — hire it through .petsource syndicate hire ${lot.id}. Gen10 lots hire here.`);
    if (lot.members[ctx.from]) return R('🐾🤝 Shareholders do not hire their own syndicate stud. Fuse your own circle: .petgen10 fuse <name>');
    const mate = n.offspring.filter(o => o.gen === 9).at(-1);
    if (!mate)
      return R('🐾🌌🕳️ Gen10 syndicate breeding needs your own gen9 void beast to mate. Fuse gen8 dao beasts: .petvoid fuse <name>');
    if (j.stones < lot.price)
      return R(`Gen10 syndicate hire #${lot.id} costs ${lot.price} stones (pedigree ${lot.stud.pedigree}; you hold ${j.stones}).`);
    j.stones -= lot.price; lot.hires++;
    const members = Object.keys(lot.members);
    const shares = Object.fromEntries(members.map(id =>
      [id, syndicateWeightedShare(lot.price, lot, id, members)]));
    lot.dividendPool = (lot.dividendPool || 0)
      + (lot.price - Object.values(shares).reduce((a, b) => a + b, 0));
    for (const id of members) {
      // Wave 14 seat lending (.syndicatesplit): a lent seat's
      // split pays the borrower once, then the loan closes.
      const payee = syndicateSeatPayee(lot, id);
      const mu = ctx.peace.db.users[payee];
      // Wave 15 seat-lending fees (.splitreunion): a fee-marked
      // loan skims 10% of the split back to the lender.
      const fee = payee !== id && lot.seatLoans?.[id]?.fee
        ? seatLendingFee(shares[id]) : 0;
      if (mu) ensureJ(mu).stones += shares[id] - fee;
      if (fee) {
        const lender = ctx.peace.db.users[id];
        if (lender) {
          ensureJ(lender).stones += fee;
          ensureNovel(lender).seatLendingFees += fee;
        }
      }
      if (lot.seatLoans?.[id]) delete lot.seatLoans[id];
    }
    const child = { name: `${mate.name}×${lot.stud.name}`,
      form: gen10Form(mate.lineage, lot.stud.lineage), gen: 10,
      lineage: `${mate.lineage}+${lot.stud.lineage}`,
      parents: [mate.name, lot.stud.name],
      power: gen10StudPower(mate.power, lot.stud.power),
      xp: 0, evolutions: 0, branch2: 'originvoid',
      ...(mate.mutation || lot.stud.mutation
        ? { mutation: mate.mutation || lot.stud.mutation } : {}) };
    n.offspring.push(child); syncOffspring(j, n);
    n.originVoidBeasts++; n.fame += 15;
    w.chronicle2.unshift(`🐾🌌🕳️ Gen10 syndicate breeding birthed ${child.name}`);
    return R(`🐾🌌🕳️🤝👑 *GEN10 SYNDICATE BREEDING — a tenth-generation origin-void beast is born: ${child.name}, the ${child.form}!* Power ${child.power} (stud-bred: parents survive), pedigree ${pedigreeValue(child)}. Paid ${lot.price} stones split ${members.map(id => shares[id]).join('/')} to ${members.length} shareholders (hire #${lot.hires}; dividend pool ${lot.dividendPool} — draw: .petvoid dividend claim ${lot.id} · buyback: .gen10syndicate buyback ${lot.id}), fame +15.`,
      ['.gen10syndicate', '.petgen10']);
  }
  if (sub === 'buyback' || sub === 'sell') {
    const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[1]))
      || w.studSyndicates.find(x => x.members[ctx.from]
          && x.owner !== ctx.from && (x.dividendPool || 0) > 0);
    if (!lot)
      return R('Usage: .gen10syndicate buyback <syndicateLot#> — the syndicate buys your share out of its dividend pool. Syndicates: .gen10syndicate');
    if (!lot.members[ctx.from])
      return R(`🐾💎 You hold no share in syndicate #${lot.id} to buy back.`);
    if (lot.owner === ctx.from)
      return R('🐾💎 The syndicate owner is not bought back — close the lot instead: .petsource syndicate close ' + lot.id);
    const price = dividendBuybackPrice(lot, ctx.from);
    if ((lot.dividendPool || 0) < price)
      return R(`🐾💎 Buyback of your syndicate #${lot.id} share prices ${price} stones (share ${GEN10_SYNDICATE_SHARE} + dividend share + reinvested weight); the dividend pool holds ${lot.dividendPool || 0}. Hires fill it: .gen10syndicate hire ${lot.id}`);
    lot.dividendPool -= price;
    delete lot.members[ctx.from];
    if (lot.reinvested) delete lot.reinvested[ctx.from];
    j.stones += price;
    n.dividendBuybacks++; n.syndicateShares = Math.max(0, n.syndicateShares - 1);
    return R(`🐾💎↩️✨ *DIVIDEND BUYBACK — syndicate #${lot.id} (${lot.stud.name}) buys ${ctx.u.name} out for ${price} stones* from its dividend pool (left ${lot.dividendPool}). Your seat and hire-split weight leave every later split (.petsource syndicate hire composes the remaining members); ${Object.keys(lot.members).length} shareholders remain.`,
      ['.gen10syndicate', '.petsource syndicate']);
  }
  const lots = w.studSyndicates.filter(l => l.gen10 || l.stud.gen === 10);
  const myLots = w.studSyndicates.filter(l => l.members[ctx.from]);
  return R(`🐾🌌🕳️🤝💎 *GEN10 SYNDICATES / DIVIDEND BUYBACKS* — gen10 beasts of yours ${n.offspring.filter(o => o.gen === 10).length} · syndicates listed by you ${n.gen10Syndicates} · buybacks taken ${n.dividendBuybacks} · shares held ${n.syndicateShares}\n` +
    (lots.length
      ? lots.map(l => `#${l.id} ${l.stud.name} — ${l.stud.form} · gen 10 · power ${l.stud.power} · pedigree ${l.stud.pedigree} · ${l.price} stones/hire · ${Object.keys(l.members).length} shareholders · ${l.hires} hires · dividend pool ${l.dividendPool || 0} · owner ${l.ownerName}`).join('\n') + '\n'
      : 'No gen10 syndicates standing. Origin-void blood pools first: .gen10syndicate list <stones>\n') +
    (myLots.length
      ? myLots.map(l => `💎 Your seat #${l.id} ${l.stud.name} — weight ×${syndicateWeightFor(l, ctx.from)} · buyback prices ${dividendBuybackPrice(l, ctx.from)} (pool ${l.dividendPool || 0}): .gen10syndicate buyback ${l.id}`).join('\n') + '\n'
      : '') +
    `List gen10 blood (floor = pedigree/5): .gen10syndicate list <stones> · share (${GEN10_SYNDICATE_SHARE}): .gen10syndicate join <lot> · hire (your gen9 mates): .gen10syndicate hire <lot> · buyback: .gen10syndicate buyback <lot>`,
    ['.gen10syndicate list 5000', '.petgen10']);
}, ['originvoidsyndicate', 'dividendbuyback']);

// ── Hall tier-3 capstones + pool solvency reports ────────────────────────
cmd('hallcapstone', 'Hunter guild hall tier-3 capstones + pool solvency reports', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const hall = w.hunterHall;
  hall.upgrades ??= {};
  const pool = w.underwritingPool;
  if (sub === 'capstone' || sub === 'build' || sub === 'tier') {
    if (!n.hunterGuild) return R('🎯🏛️👑 Hall capstones are guild work. Join: .hunterguild join');
    const id = (ctx.args[1] || '').toLowerCase(), upgrade = HALL_UPGRADES[id];
    if (!upgrade)
      return R('Usage: .hallcapstone capstone <' + Object.keys(HALL_UPGRADES).join('|') + '> — crown a tier-2 facility with its tier-3 capstone');
    const [cost, level, icon, label, desc] = upgrade;
    const tier = hallUpgradeTier(hall, id);
    if (tier >= HALL_CAPSTONE_TIER)
      return R(`🎯🏛️👑 ${icon} *${label}* already wears its tier-3 capstone. ${desc}, tripled (.vendettaboard claim composes the tier).`);
    if (tier < 2)
      return R(`🎯🏛️👑 The ${label} capstone crowns tier 2 (it stands tier ${tier}). Build/deepen first: .hallpool upgrade ${id} · .halltier upgrade ${id}`);
    if (hall.level < level + 2)
      return R(`🎯🏛️👑 The ${label} capstone needs guild hall Lv${level + 2} (hall is Lv${hall.level}). Raise it: .hunterhall contribute <stones>`);
    const price = capstoneCost(id);
    if (j.stones < price)
      return R(`The ${label} capstone costs ${price} stones (you hold ${j.stones}).`);
    j.stones -= price;
    hall.upgrades[id] = HALL_CAPSTONE_TIER;
    n.hallCapstones++; n.hunterPts += 8; w.hunterGuild.pts += 8;
    w.chronicle2.unshift(`🎯🏛️👑 Guild hall ${label} crowned with its capstone`);
    return R(`🎯🏛️👑✨ *HALL CAPSTONE — ${icon} ${label} tier 3* crowns the Lv${hall.level} guild hall for ${price} stones. Its claim effect triples (${desc} — .vendettaboard claim composes the tier). Hunter standing +8. The hall builds no deeper; it builds prouder.`,
      ['.hallcapstone', '.hunterhall']);
  }
  if (sub === 'solvency' || sub === 'report') {
    const action = (ctx.args[1] || '').toLowerCase();
    const ratio = poolSolvencyRatio(pool, w.bounties);
    const grade = poolSolvencyGrade(ratio);
    const assets = poolSolvencyAssets(pool);
    const obligations = poolSolvencyObligations(w.bounties);
    if (action === 'file') {
      if (!n.hunterGuild) return R('🎯🛡️📊 Solvency reports are guild work. Join: .hunterguild join');
      // Wave 15: report stamps stay monotonic so a same-ms refile
      // still opens a fresh dividend round.
      pool.solvencyReport = { ratio, grade, assets, obligations,
        by: ctx.from, byName: ctx.u.name,
        at: Math.max(Date.now(), (pool.solvencyReport?.at || 0) + 1) };
      n.solvencyReports++; n.hunterPts += 2; w.hunterGuild.pts += 2;
      w.chronicle2.unshift(`🎯🛡️📊 Pool solvency report filed: ${grade} (${ratio})`);
      return R(`🎯🛡️📊${grade === 'insolvent' ? '📉' : '✨'} *POOL SOLVENCY REPORT FILED — ${grade.toUpperCase()} (ratio ${ratio})* by ${ctx.u.name}: assets ${assets} stones (pool ${pool.balance}${pool.reinsurance ? ` + reinsurance cover ${pool.reinsurance.cover}` : ''}) against outstanding cover ${obligations}. ${grade === 'insolvent'
        ? 'An insolvent report bars new pool cover (.hallpool pool underwrite composes it) until the pool is funded and a solvent report filed.'
        : 'The pool may underwrite on (.hallpool pool underwrite composes the report).'} Standing +2.`,
        ['.hallpool', '.hallcapstone solvency']);
    }
    const filed = pool.solvencyReport;
    return R(`🎯🛡️📊 *POOL SOLVENCY — assets ${assets} stones* (pool ${pool.balance}${pool.reinsurance ? ` + reinsurance ${pool.reinsurance.cover} by ${pool.reinsurance.name}` : ', no reinsurance'}) *against outstanding cover ${obligations}* · live ratio ${ratio} (${grade})${filed ? ` · filed report: ${filed.grade} (${filed.ratio}) by ${filed.byName}${filed.ratio < 1 ? ' 📉 new pool cover BARRED until a solvent report replaces it' : ''}` : ' · no report filed'}\n` +
      `File the report (guild): .hallcapstone solvency file · fund the pool: .hallpool pool contribute <stones> · reinsure: .halltier reinsure <stones>`,
      ['.hallcapstone solvency file', '.hallpool']);
  }
  return R(`🎯🏛️👑🛡️📊 *HALL CAPSTONES / POOL SOLVENCY* — hall Lv${hall.level}/5 · pool ${pool.balance} stones · solvency ratio ${poolSolvencyRatio(pool, w.bounties)} (${poolSolvencyGrade(poolSolvencyRatio(pool, w.bounties))})${pool.solvencyReport ? ` · filed ${pool.solvencyReport.grade} (${pool.solvencyReport.ratio})` : ''} · capstones built by you ${n.hallCapstones} · reports filed ${n.solvencyReports}\n` +
    Object.entries(HALL_UPGRADES).map(([id, [cost, level, icon, label, desc]]) => {
      const tier = hallUpgradeTier(hall, id);
      return `${tier >= HALL_CAPSTONE_TIER ? '👑' : tier === 2 ? '⬆️' : tier ? '✅' : '▫️'} ${icon} ${label} — tier ${tier}/${HALL_CAPSTONE_TIER} · ${desc}${tier === 2 ? ` · capstone: ${capstoneCost(id)} stones + hall Lv${level + 2}` : tier >= HALL_CAPSTONE_TIER ? ' · capstone worn' : ` · deepen: .halltier upgrade ${id}`}`;
    }).join('\n') +
    `\nCrown a tier-2 facility: .hallcapstone capstone <id> · solvency: .hallcapstone solvency [file]`,
    ['.hallcapstone capstone infirmary', '.hallcapstone solvency file', '.halltier']);
}, ['tier3capstone', 'poolsolvency']);

// ── Treaty renewal votes + auth trial panels ─────────────────────────────
cmd('treatyrenewal', 'Heir-war treaty renewal votes + authentication trial panels', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'renew' || sub === 'vote') {
    const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
    if (!treaty)
      return R('👑🌑🕊️🔄 No live treaty to renew. Propose and sign peace first: .heirpact treaty propose → other camp accepts');
    if (!n.heirFaction)
      return R('👑🌑🕊️🔄 Renewal is succession-camp business. Join: .heirfaction join true|rival');
    treaty.renewalVotes ??= {};
    if (treaty.renewalVotes[n.heirFaction])
      return R(`👑🌑🕊️🔄 The ${HEIR_FACTIONS[n.heirFaction][1]} already voted to renew (by ${treaty.renewalVotes[n.heirFaction].name}). The other camp seals it: .treatyrenewal renew`);
    treaty.renewalVotes[n.heirFaction] = { by: ctx.from, name: ctx.u.name, at: Date.now() };
    const camps = Object.keys(treaty.renewalVotes);
    if (camps.length < 2)
      return R(`👑🌑🕊️🔄🗳️ *RENEWAL VOTED BY THE ${HEIR_FACTIONS[n.heirFaction][1].toUpperCase()} — ${ctx.u.name} moves to renew the peace* (1/2 camps). The ${HEIR_FACTIONS[n.heirFaction === 'true' ? 'rival' : 'true'][1]} renews to extend it +${TREATY_RENEWAL_DAYS} days${treaty.sunsetAt ? ' and clear the sunset' : ''}: .treatyrenewal renew`,
        ['.treatyrenewal renew', '.heirpact']);
    const wasSunsetting = !!treaty.sunsetAt;
    treaty.until += TREATY_RENEWAL_DAYS * DAY;
    treaty.renewals = (treaty.renewals || 0) + 1;
    treaty.sunsetAt = null; treaty.sunsetVotes = {};
    treaty.sunsetBy = null; treaty.sunsetByName = null;
    for (const camp of camps) {
      const voter = ctx.peace.db.users[treaty.renewalVotes[camp].by];
      if (voter) {
        const vn = ensureNovel(voter);
        vn.treatyRenewals++; vn.fame += 4; vn.legacyPts += 2;
      }
    }
    treaty.renewalVotes = {};
    w.chronicle2.unshift('👑🌑🕊️🔄 Heir-war treaty renewed by both camps');
    return R(`👑🌑🕊️🔄✨ *TREATY RENEWED — both camps vote the peace onward!* ${treaty.trueName} × ${treaty.rivalName} now holds until ${new Date(treaty.until).toDateString()} (+${TREATY_RENEWAL_DAYS} days, renewal #${treaty.renewals}${wasSunsetting ? ', sunset cleared' : ''}), breaches fine ${treatyFinePts(treaty)} camp pts (.treatylaw enforce), renewers fame +4 and legacy +2. War stays barred (.heirwar declare composes the renewed peace).`,
      ['.heirpact', '.treatyratify']);
  }
  if (sub === 'auth' || sub === 'panel') {
    const action = sub === 'auth' ? (ctx.args[1] || '').toLowerCase() : 'panel';
    const argAt = sub === 'auth' ? 2 : 1;
    if (action === 'panel' || action === 'open') {
      if (!n.authGuild) return R('🕊️🔏⚖️ Trial panels judge guild members. Join: .heirpact join');
      const next = n.authRankTier + 1;
      if (next >= AUTH_RANKS.length)
        return R(`🕊️🔏⚖️👑 *${AUTH_RANKS[n.authRankTier][1]}* — the guild has no higher chair to panel for.`);
      if (n.authTrialCredit >= next)
        return R(`🕊️🔏⚖️ Your trial credit for *${AUTH_RANKS[next][1]}* already stands. Promote: .treatyratify auth promote`);
      if (w.authTrialPanels[ctx.from])
        return R(`🕊️🔏⚖️ Your trial panel already stands (${Object.keys(w.authTrialPanels[ctx.from].votes).length}/${AUTH_TRIAL_PANEL} judges voted). Guild judges: .treatyrenewal auth judge @you approve|reject`);
      w.authTrialPanels[ctx.from] = { candidate: ctx.from,
        candidateName: ctx.u.name, next, votes: {}, at: Date.now() };
      return R(`🕊️🔏⚖️📜 *AUTH TRIAL PANEL OPEN — ${ctx.u.name} stands for ${AUTH_RANKS[next][1]}* (stamps ${n.authentications}, guild score ${authenticationScore(j, n)}, solo trial line ${authTrialScoreFor(next)}). ${AUTH_TRIAL_PANEL} guild judges vote, ${AUTH_TRIAL_PANEL_APPROVALS} approvals bank the trial credit promotion reads (.treatyratify auth promote): .treatyrenewal auth judge @${ctx.u.name} approve|reject`,
        ['.treatyrenewal auth judge approve', '.treatysunset auth trial']);
    }
    if (action === 'judge' || action === 'vote') {
      const verdict = (ctx.args[argAt] || ctx.args[argAt + 1] || '').toLowerCase();
      const targetId = ctx.mentions[0]
        || Object.keys(w.authTrialPanels).find(id => id !== ctx.from);
      const panel = targetId ? w.authTrialPanels[targetId] : null;
      if (!panel)
        return R('Usage: .treatyrenewal auth judge @candidate approve|reject — a candidate opens their panel first: .treatyrenewal auth panel');
      if (!n.authGuild) return R('🕊️🔏⚖️ Trial judges are guild members. Join: .heirpact join');
      if (panel.candidate === ctx.from)
        return R('🕊️🔏⚖️ Candidates do not judge their own trial panel.');
      if (!['approve', 'reject'].includes(verdict))
        return R(`Usage: .treatyrenewal auth judge @${panel.candidateName} approve|reject`);
      if (panel.votes[ctx.from])
        return R(`🕊️🔏⚖️ Already judged ${panel.candidateName}'s panel (${Object.keys(panel.votes).length}/${AUTH_TRIAL_PANEL}).`);
      panel.votes[ctx.from] = verdict;
      const votes = Object.values(panel.votes);
      if (votes.length < AUTH_TRIAL_PANEL)
        return R(`🗳️🔏⚖️ Panel verdict recorded (${verdict}) for ${panel.candidateName}: ${votes.length}/${AUTH_TRIAL_PANEL} judges in. Guild judges: .treatyrenewal auth judge @${panel.candidateName} approve|reject`,
          ['.treatyrenewal auth judge approve']);
      delete w.authTrialPanels[panel.candidate];
      const approvals = votes.filter(v => v === 'approve').length;
      const candidate = ctx.peace.db.users[panel.candidate];
      if (approvals >= AUTH_TRIAL_PANEL_APPROVALS && candidate) {
        const cn = ensureNovel(candidate);
        cn.authTrialCredit = panel.next; cn.authTrialWins++;
        cn.authPanelWins++; cn.fame += 5;
        for (const id of Object.keys(panel.votes)) {
          const judge = ctx.peace.db.users[id];
          if (judge) ensureNovel(judge).fame += 2;
        }
        w.chronicle2.unshift(`🕊️🔏⚖️ ${panel.candidateName} passed the ${AUTH_RANKS[panel.next][1]} trial panel`);
        return R(`🕊️🔏⚖️🏆 *AUTH TRIAL PANEL PASSED — ${panel.candidateName} banks trial credit for ${AUTH_RANKS[panel.next][1]}* (${approvals}/${AUTH_TRIAL_PANEL} approvals; guild score deepens +2 a trial won, now ${authenticationScore(ensureJ(candidate), cn)}). Judges fame +2. Promote when stamps reach ${AUTH_RANKS[panel.next][0]}: .treatyratify auth promote`,
          ['.treatyratify auth promote', '.heirpact']);
      }
      if (candidate) ensureNovel(candidate).fame =
        Math.max(0, ensureNovel(candidate).fame - 2);
      // Wave 13 auth panel appeals (.renewalratify) answer this.
      w.authPanelRejections[panel.candidate] = {
        candidate: panel.candidate, candidateName: panel.candidateName,
        next: panel.next, approvals, at: Date.now() };
      return R(`🕊️🔏⚖️ *AUTH TRIAL PANEL REJECTED — ${panel.candidateName} does not take ${AUTH_RANKS[panel.next][1]}* (${approvals}/${AUTH_TRIAL_PANEL} approvals, needed ${AUTH_TRIAL_PANEL_APPROVALS}). The solo trial still stands at score ${authTrialScoreFor(panel.next)}+: .treatysunset auth trial · or deepen stamps and panel again.`,
        ['.treatysunset auth trial', '.heirpact']);
    }
    return R(`🕊️🔏⚖️ *AUTH TRIAL PANELS* — ${n.authGuild ? `${AUTH_RANKS[n.authRankTier][1]} · stamps ${n.authentications} · score ${authenticationScore(j, n)} · panel wins ${n.authPanelWins}` : 'not a member (.heirpact join)'}\nOpen your panel: .treatyrenewal auth panel · judge a candidate: .treatyrenewal auth judge @candidate approve|reject (${AUTH_TRIAL_PANEL} judges, ${AUTH_TRIAL_PANEL_APPROVALS} approvals bank trial credit)`,
      ['.treatyrenewal auth panel', '.treatysunset auth trial']);
  }
  const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
  const panels = Object.values(w.authTrialPanels);
  return R(`👑🌑🕊️🔄🔏⚖️ *TREATY RENEWALS / AUTH TRIAL PANELS* — camp ${n.heirFaction ? HEIR_FACTIONS[n.heirFaction][1] : 'none (.heirfaction join true|rival)'} · renewals by you ${n.treatyRenewals} · auth guild ${n.authGuild ? `${AUTH_RANKS[n.authRankTier][1]} (score ${authenticationScore(j, n)}, panel wins ${n.authPanelWins})` : 'not joined (.heirpact join)'}\n` +
    (treaty
      ? `🕊️ Treaty ${treaty.trueName} × ${treaty.rivalName} until ${new Date(treaty.until).toDateString()} — ${treaty.ratified ? 'ratified' : 'provisional'}${treaty.sunsetAt ? ' 🌇 sunsetting (renewal clears it)' : ''}${treaty.renewals ? ` · renewals ${treaty.renewals}` : ''}; breach fine ${treatyFinePts(treaty)} pts\n`
      : 'No treaty live. Propose peace: .heirpact treaty propose\n') +
    (panels.length
      ? panels.map(pn => `⚖️ Panel: ${pn.candidateName} for ${AUTH_RANKS[pn.next][1]} (${Object.keys(pn.votes).length}/${AUTH_TRIAL_PANEL} judged) — judge: .treatyrenewal auth judge @${pn.candidateName} approve|reject`).join('\n') + '\n'
      : '') +
    `Renew the peace (both camps, +${TREATY_RENEWAL_DAYS} days): .treatyrenewal renew · auth panel: .treatyrenewal auth panel`,
    ['.treatyrenewal renew', '.treatyrenewal auth panel', '.heirpact']);
}, ['renewaltreaty', 'authtrialpanel']);


// ── Wave 13: forgery trials, dissent overruling, counter-vetoes, ────────
// removal bonds, relegation, royalty suits, syndicate mergers,
// capstone synergies, renewal ratification. Provenance forgery
// trials + set-escrow reserve auctions, dissent overruling +
// chain-appeal precedent citations, override counter-vetoes +
// triple combos, removal-appeal bonds + ledger whistleblower
// bounties, playoff relegation + dowry escrow interest,
// royalty-audit suits + cross-strain master courses, gen10
// syndicate mergers + buyback auctions, hall capstone synergies +
// solvency dividends, treaty renewal ratification + auth panel
// appeals. All composed into wave 1–12 state: struck provenance
// loses heir power, unmet reserves return sets whole, overruled
// dissents stop discounting appeal bonds, cited chain law
// discounts them further, counter-vetoes re-strike restored curses
// from pick/seal, triple combos ride ultimates, appeal bonds
// return with interest on reseating, whistleblowers are paid from
// the treasury the audit defends, relegation pts drop divisions,
// escrow interest fattens released dowries, royalty suits collect
// audited damages, master courses deepen strain resistance,
// merged syndicates split hires as one, auctioned seats transfer
// their split weight, capstone synergies fatten claim bonds,
// solvency dividends pay contributors from proven surplus,
// ratified renewals fine breaches harder, panel appeals bank the
// trial credit promotion reads. VIP dormant, gear combat-only
// (races/raids/duels grade the body), body levels.

// ── Provenance forgery trials + set-escrow reserve auctions ──────────────
cmd('provenancetrial', 'Regalia provenance forgery trials + set-escrow reserve auctions', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'trial' || sub === 'challenge') {
    const id = ctx.args.map(a => a.toLowerCase()).find(a => REGALIA[a]);
    const holderId = ctx.mentions[0];
    const holder = holderId ? ctx.peace.db.users[holderId] : null;
    if (!id || !holder || holderId === ctx.from)
      return R('Usage: .provenancetrial trial @holder <' + Object.keys(REGALIA).join('|') + '> — bond ' + FORGERY_TRIAL_BOND + ' stones to put a worn piece\'s provenance on trial');
    const hn = ensureNovel(holder), hj = ensureJ(holder);
    if (!hn.regalia.includes(id))
      return R(`👑🏺⚖️ ${holder.name} does not wear the ${REGALIA[id][1]} — no chain to try. Their regalia: ${hn.regalia.map(x => REGALIA[x][1]).join(' · ') || 'none'}`);
    if (j.stones < FORGERY_TRIAL_BOND)
      return R(`A forgery trial bonds ${FORGERY_TRIAL_BOND} stones (you hold ${j.stones}).`);
    j.stones -= FORGERY_TRIAL_BOND; n.forgeryTrials++;
    const chain = hn.relicProvenance[id] || [];
    const verified = (hn.provenanceVerified || []).includes(id);
    if (forgeryProven(chain, verified)) {
      hn.provenanceVerified = (hn.provenanceVerified || []).filter(x => x !== id);
      const comp = Math.min(hj.stones, FORGERY_TRIAL_BOND);
      hj.stones -= comp; j.stones += FORGERY_TRIAL_BOND + comp;
      hn.fame = Math.max(0, hn.fame - 5);
      n.forgeryTrialsWon++; n.fame += 5;
      // Wave 14 forgery-trial appeals (.forgeryappeal) answer this.
      w.forgeryVerdicts[`${holderId}:${id}`] = { holder: holderId,
        holderName: holder.name, piece: id, challenger: ctx.from,
        challengerName: ctx.u.name, chain: [...chain], at: Date.now() };
      w.chronicle2.unshift(`👑🏺⚖️ Forged provenance struck: ${holder.name}'s ${REGALIA[id][1]}`);
      return R(`👑🏺⚖️🔨 *PROVENANCE FORGERY PROVEN — ${holder.name}'s ${REGALIA[id][1]} chain (${chain.join(' → ') || 'unrecorded'}) cannot bear scrutiny.* The stamp is struck${verified ? ' and its +10 heir power with it' : ''} (their regalia power now ${regaliaPower(hn)} — duels compose the struck chain), fame -5. ${ctx.u.name} takes the ${FORGERY_TRIAL_BOND}-stone bond back + ${comp} compensation, fame +5. A real chain is earned holder by holder: .relicprovenance stamp ${id}`,
        ['.relicprovenance', '.sectregalia']);
    }
    hj.stones += FORGERY_TRIAL_BOND; hn.fame += 3;
    return R(`👑🏺⚖️✅ *FORGERY TRIAL FAILED — ${holder.name}'s ${REGALIA[id][1]} provenance stands* (${chain.join(' → ')}, verified). The chain is real: heir power keeps its +10 (regalia power ${regaliaPower(hn)}), holder fame +3, and ${ctx.u.name}'s ${FORGERY_TRIAL_BOND}-stone trial bond forfeits to the holder.`,
      ['.relicprovenance']);
  }
  if (sub === 'reserve' || sub === 'auction') {
    const action = (ctx.args[1] || '').toLowerCase();
    if (action === 'list' || action === 'sell') {
      const reserve = parseInt(ctx.args[2]) || 0;
      if (n.regalia.length < 2 || reserve < 200)
        return R(`Usage: .provenancetrial reserve list <reserveStones≥200> — escrow your whole worn set (2+ pieces; you wear ${n.regalia.length}) at a reserve the bidding must reach`);
      if (w.relicSetAuctions.some(l => l.seller === ctx.from))
        return R('👑🏺 Your set already stands in escrow. Close it: .relicprovenance set close <lot>');
      const pieces = [...n.regalia];
      const provenance = Object.fromEntries(pieces.map(id =>
        [id, [...(n.relicProvenance[id] || [ctx.u.name])]]));
      n.regalia = [];
      n.provenanceVerified = (n.provenanceVerified || [])
        .filter(id => !pieces.includes(id));
      const lot = { id: w.seq++, pieces, provenance, seller: ctx.from,
        sellerName: ctx.u.name, price: reserveOpening(reserve), reserve,
        bidder: null, bidderName: null, at: Date.now() };
      w.relicSetAuctions.push(lot); n.reserveAuctions++; n.setEscrows++;
      return R(`👑🏺🔨 *SET-ESCROW RESERVE AUCTION #${lot.id} — ${pieces.map(id => REGALIA[id][1]).join(' · ')}* opens at ${lot.price} stones under a ${reserve}-stone reserve (heir power now ${regaliaPower(n)} without the set). Bidding under reserve sells nothing — close refunds the bidder and returns the set whole (.relicprovenance set close composes the reserve). Bid: .relicprovenance set bid ${lot.id} <stones> · seller closes: .relicprovenance set close ${lot.id}`,
        ['.relicprovenance set bid ' + lot.id, '.relicprovenance']);
    }
    return R('Usage: .provenancetrial reserve list <reserve> — then bid/close through the set escrow: .relicprovenance set bid|close <lot>');
  }
  return R(`👑🏺⚖️🔨 *PROVENANCE FORGERY TRIALS / RESERVE AUCTIONS* — trials by you ${n.forgeryTrials} (won ${n.forgeryTrialsWon}) · reserve auctions listed ${n.reserveAuctions} · your regalia power ${regaliaPower(n)}\n` +
    (w.relicSetAuctions.length
      ? w.relicSetAuctions.map(l => `#${l.id} SET ${l.pieces.map(id => REGALIA[id][1]).join(' · ')} · ${l.price} stones${l.reserve ? ` · reserve ${l.reserve}${reserveMet(l) ? ' ✅ met' : ' unmet'}` : ''}${l.bidderName ? ` · leading ${l.bidderName}` : ''} · seller ${l.sellerName}`).join('\n') + '\n'
      : 'No sets in escrow.\n') +
    `Try a chain (bond ${FORGERY_TRIAL_BOND}, short/unstamped chains strike): .provenancetrial trial @holder <piece>\nReserve auction (whole set, unmet reserve returns it): .provenancetrial reserve list <reserve>`,
    ['.provenancetrial reserve list 500', '.relicprovenance']);
}, ['forgerytrial', 'reserveauction']);

// ── Dissent overruling + chain-appeal precedent citations ────────────────
cmd('dissentoverrule', 'Precedent dissent overruling + chain-appeal precedent citations', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'overrule' || sub === 'strike') {
    const lotId = parseInt(ctx.args[1]);
    const ruling = w.arbitrationRulings[lotId];
    if (!ruling?.dissent)
      return R('Usage: .dissentoverrule overrule <lot#> — two eligible voices strike a standing dissent opinion. Dissents: .precedentdissent');
    if (ruling.dissent.overruled)
      return R(`👑⚖️📜🚫 The lot #${lotId} dissent already stands overruled — its appeal-bond discount is dead (.sectregalia appeal composes live dissents only).`);
    if (ruling.dissent.by === ctx.from || ruling.loser === ctx.from || ruling.winner === ctx.from)
      return R('👑⚖️📜 Dissenter and parties do not overrule the dissent. Eligible voices decide.');
    if (!n.immortalSect.id && citizenTier(n.citizen.lifetime) < 1)
      return R('👑⚖️📜 Dissent overrulers are native-sect heirs or Resident+ citizens, same as panelists.');
    ruling.dissent.overruleVotes ??= {};
    if (ruling.dissent.overruleVotes[ctx.from])
      return R(`👑⚖️📜 Your overruling voice already stands on lot #${lotId} (${Object.keys(ruling.dissent.overruleVotes).length}/${DISSENT_OVERRULE_VOTES}).`);
    ruling.dissent.overruleVotes[ctx.from] = ctx.u.name;
    const votes = Object.keys(ruling.dissent.overruleVotes).length;
    if (votes < DISSENT_OVERRULE_VOTES)
      return R(`🗳️⚖️📜 *DISSENT OVERRULING VOICE — ${ctx.u.name} moves to strike ${ruling.dissent.name}'s lot #${lotId} dissent* (${votes}/${DISSENT_OVERRULE_VOTES}). One more eligible voice ends its appeal-bond discount: .dissentoverrule overrule ${lotId}`,
        ['.dissentoverrule overrule ' + lotId, '.precedentdissent']);
    ruling.dissent.overruled = true;
    n.dissentsOverruled++; n.fame += 4;
    w.chronicle2.unshift(`👑⚖️📜🚫 Lot #${lotId} dissent overruled`);
    return R(`👑⚖️📜🚫✨ *DISSENT OVERRULED — ${ruling.dissent.name}'s minority opinion on lot #${lotId} is struck from the law* by ${Object.values(ruling.dissent.overruleVotes).join(' and ')}. ${ruling.loserName}'s appeal bond loses its ${DISSENT_BOND_DISCOUNT}-stone dissent discount (.sectregalia appeal composes the struck dissent), overruler fame +4. A dissent persuades, or it falls.`,
      ['.sectregalia appeal ' + lotId, '.precedentdissent']);
  }
  if (sub === 'cite' || sub === 'citation') {
    const lotId = parseInt(ctx.args[1]);
    const precedent = [...w.precedents].reverse().find(x =>
      x.outcome === 'overturned' && !x.overruled && x.chained
      && (!lotId || x.lot === lotId));
    if (!precedent)
      return R('👑⚖️⛓️📜 No overturned chain precedent stands to cite. Chain appeals write it: .precedentdissent chain <lot>');
    // Wave 14 chain-citation royalties (.dissentappeal): citing
    // chain law pays its appellant a royalty into the pool.
    // Wave 15 royalty-pool compounding (.dissentprecedent): a
    // compound-marked pool grows 10% on the citation, paid by the
    // citer on top of the flat royalty.
    const growth = precedent.royaltyCompound
      ? royaltyPoolCompound(precedent.royaltyPool || 0) : 0;
    if (j.stones < CHAIN_CITATION_ROYALTY + growth)
      return R(`Citing chain law pays a ${CHAIN_CITATION_ROYALTY}-stone royalty${growth ? ` + ${growth} compounding growth` : ''} to its appellant (you hold ${j.stones}).`);
    j.stones -= CHAIN_CITATION_ROYALTY + growth;
    precedent.royaltyPool = (precedent.royaltyPool || 0)
      + CHAIN_CITATION_ROYALTY + growth;
    precedent.citations = (precedent.citations || 0) + 1;
    n.chainCitations++; n.precedentCitations++; n.fame += 2;
    w.chronicle2.unshift(`👑⚖️⛓️📜 Chain precedent lot #${precedent.lot} cited by ${ctx.u.name}`);
    return R(`👑⚖️⛓️📜✨ *CHAIN PRECEDENT CITED — ${ctx.u.name} cites the lot #${precedent.lot} chain overturn* (chain depth ${precedent.chain || 0}, citations ${precedent.citations}). Cited chain law discounts the next appeal bond a further 5 stones (a 200 bond now reads ${precedentBond(200, w.precedents)} — .sectregalia appeal composes the citation), fame +2. The chain remembers being heard.`,
      ['.precedentchain', '.dissentoverrule']);
  }
  const dissents = Object.values(w.arbitrationRulings).filter(r => r.dissent);
  const chainLaw = w.precedents.filter(x =>
    x.outcome === 'overturned' && !x.overruled && x.chained);
  return R(`👑⚖️📜🚫⛓️ *DISSENT OVERRULING / CHAIN CITATIONS* — dissents overruled by you ${n.dissentsOverruled} · chain citations ${n.chainCitations} · chain-citation discount standing ${chainCitationDiscount(w.precedents)} stones\n` +
    (dissents.length
      ? dissents.map(r => `📜 Lot #${r.lot} dissent by ${r.dissent.name}${r.dissent.overruled ? ' 🚫 OVERRULED (no discount)' : ` (appeal bond -${DISSENT_BOND_DISCOUNT}) — overrule: .dissentoverrule overrule ${r.lot}`}`).join('\n') + '\n'
      : 'No dissent standing. Minority panelists file them: .precedentdissent dissent <lot>\n') +
    (chainLaw.length
      ? chainLaw.map(x => `⛓️ Chain law lot #${x.lot} (depth ${x.chain || 0}, citations ${x.citations || 0}) — cite: .dissentoverrule cite ${x.lot}`).join('\n') + '\n'
      : 'No chain precedent yet — chain appeals write it (.precedentdissent chain).\n') +
    `Overrule a dissent (${DISSENT_OVERRULE_VOTES} eligible voices): .dissentoverrule overrule <lot> · cite chain law: .dissentoverrule cite [lot]`,
    ['.dissentoverrule cite', '.precedentdissent']);
}, ['dissentstrike', 'chaincite']);

// ── Override counter-vetoes + triple combos ──────────────────────────────
cmd('counterveto', 'Raid override counter-vetoes + triple ultimate combos', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const raid = w.guildRaid;
  if (sub === 'counter' || sub === 'revoke') {
    if (!raid) return R('🏷️🌕↩️🚫 No raid open. S-tag leader: .guildraid open, then draft: .raiddraft open');
    if (!raid.draft || raid.draft.sealed)
      return R('🏷️🌕↩️🚫 Counter-vetoes land in the curse pick phase — after .raiddraft open, before the leader seals a curse.');
    if (raid.party[ctx.from] === undefined) return R('🏷️🌕↩️🚫 Only party members counter-veto. Join: .guildraid join');
    const id = (ctx.args[1] || '').toLowerCase(), curse = RAID_CURSES[id];
    if (!curse) return R('Usage: .counterveto counter <' + Object.keys(RAID_CURSES).join('|') + '> — re-veto a curse an override restored');
    if ((raid.lockedCurses || []).includes(id))
      return R(`🏷️🌕↩️🔒 The ${curse[1]} stands LOCKED by counter-override law (.overridelock) — no counter-veto strikes it.`);
    if (!(raid.overriddenCurses || []).includes(id) || (raid.vetoedCurses || []).includes(id))
      return R(`🏷️🌕↩️🚫 The ${curse[1]} was not restored by an override — there is nothing to counter. Veto it plainly: .curseveto veto ${id}`);
    raid.counterVetoes ??= {};
    raid.counterVetoes[id] ??= {};
    if (raid.counterVetoes[id][ctx.from])
      return R(`🏷️🌕↩️🚫 Your counter-veto voice already stands on the ${curse[1]} (${Object.keys(raid.counterVetoes[id]).length}/${COUNTER_VETO_VOTES}).`);
    raid.counterVetoes[id][ctx.from] = ctx.u.name;
    const votes = Object.keys(raid.counterVetoes[id]).length;
    if (votes < COUNTER_VETO_VOTES)
      return R(`🗳️🌕↩️🚫 *COUNTER-VETO VOICE — ${ctx.u.name} moves to re-strike the restored ${curse[1]}* (${votes}/${COUNTER_VETO_VOTES}). One more party member answers the override: .counterveto counter ${id}`,
        ['.counterveto counter ' + id, '.curseoverride']);
    raid.vetoedCurses ??= [];
    raid.vetoedCurses.push(id);
    raid.counterVetoedCurses ??= []; // wave 14 (.counteroverride)
    if (!raid.counterVetoedCurses.includes(id)) raid.counterVetoedCurses.push(id);
    raid.overriddenCurses = raid.overriddenCurses.filter(c => c !== id);
    delete raid.counterVetoes[id];
    let fallen = 0;
    for (const [member, pick] of Object.entries(raid.cursePicks || {}))
      if (pick === id) { delete raid.cursePicks[member]; fallen++; }
    n.counterVetoes++; n.fame += 2;
    w.chronicle2.unshift(`🏷️🌕↩️🚫 Counter-veto: the ${curse[1]} re-struck`);
    return R(`🏷️🌕↩️🚫✨ *OVERRIDE COUNTER-VETOED — the ${curse[1]} is struck from the pick phase again!* ${COUNTER_VETO_VOTES} party voices answered the override${fallen ? `; ${fallen} standing pick${fallen === 1 ? '' : 's'} for it fall` : ''}. It cannot be picked (.cursefusion pick) or sealed (.raiddraft curse composes the re-struck list), counter-vetoer fame +2. Veto, override, counter — the party argues in law.`,
      ['.cursefusion pick', '.raiddraft']);
  }
  if (sub === 'triple' || sub === 'prime') {
    if (!raid) return R('🏷️🌟🎼🎼 No raid open. S-tag leader: .guildraid open');
    if (raid.party[ctx.from] === undefined) return R('🏷️🌟🎼🎼 Only party members prime triple combos. Join: .guildraid join');
    if (!raid.ultimateCombo)
      return R('🏷️🌟🎼🎼 A triple combo stands behind a primed combo. Prime the second kind first: .curseoverride combo <kind>');
    const id = (ctx.args[1] || '').toLowerCase(), ult = RAID_ULTIMATES[id];
    if (!ult) return R('Usage: .counterveto triple <' + Object.keys(RAID_ULTIMATES).join('|') + '> — prime a third synergy kind behind the combo (+10% more)\n' +
      Object.entries(RAID_ULTIMATES).map(([k, [icon, label, syn]]) => `${icon} ${k} — ${label} (${syn} synergy)`).join('\n'));
    if (raid.ultimateCombo.ultId === id)
      return R(`🏷️🌟🎼🎼 ${ult[1]} already rides as the combo — the triple is a THIRD kind.`);
    if ((raid.bannedUltimates || []).includes(id))
      return R(`🏷️🌟🎼🎼🚫 ${ult[1]} was banned in the draft ban phase (.raidbanphase) — a banned kind primes no triple.`);
    const synergies = raidSynergies(raid.roles || {}).map(([s]) => s);
    if (!synergies.includes(ult[2]))
      return R(`🏷️🌟🎼🎼 A ${ult[1]} triple needs the ${ult[2]} synergy live (roles: ${Object.values(raid.roles || {}).join(', ') || 'none'}). Compose roles first: .raidrole`);
    if (raid.tripleCombo)
      return R(`🏷️🌟🎼🎼 The ${raid.tripleCombo.label} triple already stands primed by ${raid.tripleCombo.byName}. Unleash it: .raiddraft ultimate`);
    raid.tripleCombo = { ultId: id, label: ult[1], synergy: ult[2],
      by: ctx.from, byName: ctx.u.name, at: Date.now() };
    return R(`🏷️🌟🎼🎼✨ *TRIPLE COMBO PRIMED — ${ult[0]} ${ult[1]}* stands third behind the ${raid.ultimateCombo.label} combo (+10% more, stacking with combo and fusion — .raiddraft ultimate composes all three). Charge ${raid.ultCharge || 0}/${ULTIMATE_CHARGE}: synergy strikes charge it (.guildraid strike), then unleash.`,
      ['.raiddraft ultimate', '.guildraid strike']);
  }
  return R(`🏷️🌕↩️🚫🌟🎼🎼 *COUNTER-VETOES / TRIPLE COMBOS* — counter-vetoes by you ${n.counterVetoes} · triple combos unleashed ${n.tripleCombos}\n` +
    (raid?.draft
      ? `Draft: stage ${raid.draft.stage} · curse ${raid.draft.curse || 'unsealed'}${raid.draft.fusedCurse ? ' + fused ' + raid.draft.fusedCurse : ''} · vetoed ${(raid.vetoedCurses || []).join(', ') || 'none'} · override-restored ${(raid.overriddenCurses || []).join(', ') || 'none'} · combo ${raid.ultimateCombo ? raid.ultimateCombo.label + ' primed' : 'none'} · triple ${raid.tripleCombo ? raid.tripleCombo.label + ' primed' : 'none'} · charge ${raid.ultCharge || 0}/${ULTIMATE_CHARGE}\n`
      : 'No raid draft standing. S-tag leader: .guildraid open → .raiddraft open\n') +
    `Counter an override (${COUNTER_VETO_VOTES} party voices re-veto): .counterveto counter <id>\nPrime a triple (behind a combo, +10%): .counterveto triple <${Object.keys(RAID_ULTIMATES).join('|')}> · unleash: .raiddraft ultimate`,
    ['.counterveto triple spearheadpierce', '.curseoverride']);
}, ['revokeoverride', 'triplecombo']);

// ── Removal-appeal bonds + ledger whistleblower bounties ─────────────────
cmd('removalbond', 'Regent removal-appeal bonds + audit-ledger whistleblower bounties', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region;
  const town = (w.mayors[region] ??= { mayor: null, mayorName: null, termAt: 0, election: null, salaryAt: 0 });
  const treasury = (w.treasuries[region] ??= { balance: 0, ledger: [] });
  if (sub === 'bond' || sub === 'post') {
    const removal = town.lastRegentRemoval;
    const amount = parseInt(ctx.args[1]) || 0;
    if (!removal?.appealed || removal.regent !== ctx.from)
      return R('🏛️👑⚖️💎 Only a removed regent with a standing removal appeal bonds it. File first: .regentappeal appeal');
    if (removal.bond)
      return R(`🏛️👑⚖️💎 Your appeal bond already stands (${removal.bond} stones, returns ${removalBondReturn(removal.bond)} on reseating). Citizens decide: .regentappeal support`);
    if (amount < REMOVAL_APPEAL_BOND_MIN)
      return R(`Usage: .removalbond bond <stones≥${REMOVAL_APPEAL_BOND_MIN}> — escrow stones behind your removal appeal; reseating returns bond +10%`);
    if (j.stones < amount)
      return R(`Appeal bond escrows ${amount} stones (you hold ${j.stones}).`);
    j.stones -= amount; removal.bond = amount; n.removalBonds++;
    return R(`🏛️👑⚖️💎✨ *REMOVAL APPEAL BOND POSTED — ${ctx.u.name} escrows ${amount} stones behind the appeal* of the ${removal.reason} removal. Reseating returns ${removalBondReturn(amount)} (bond +10% — .regentappeal support composes the bond); the town sees a regent who stakes stones on their own name. Citizens: .regentappeal support`,
      ['.regentappeal support', '.regentappeal ledger']);
  }
  if (sub === 'whistle' || sub === 'blow') {
    if (citizenTier(n.citizen.lifetime) < 1)
      return R('Visitors do not blow town whistles. Become a Resident first: .settlement serve');
    if (!town.ledgerPublic)
      return R(`🏛️👑📖🔔 The ${REGIONS[region].name} ledger stands closed — no public books, no whistle. A Resident publishes: .regentappeal ledger publish`);
    const total = (town.regentLedger || []).reduce((sum, x) => sum + x.amount, 0);
    const threshold = auditThresholdFor(town);
    if (total <= threshold)
      return R(`🏛️👑📖🔔 The public ledger reads ${fmt(total)}, under the ${fmt(threshold)} audit line — nothing to blow the whistle on. Read it: .regentappeal ledger`);
    if (town.whistleRegentSince === town.regentSince && (town.whistleTotal || 0) >= total)
      return R(`🏛️👑📖🔔 The whistle already blew on this ledger (${town.whistleblower}, bounty paid). Audit it home: .regentaudit audit`);
    const bounty = whistleBounty(total, threshold);
    const paid = Math.min(bounty, Math.max(0, treasury.balance));
    treasury.balance -= paid;
    ctx.u.wallet += paid;
    town.whistleRegentSince = town.regentSince;
    town.whistleTotal = total; town.whistleblower = ctx.u.name;
    town.whistleblowerId = ctx.from; // wave 14 protection (.bondforfeit)
    n.whistleBounties++; n.fame += 5; n.citizen.pts += 5; n.citizen.lifetime += 5;
    w.chronicle2.unshift(`🏛️👑📖🔔 Whistleblower bounty paid in ${REGIONS[region].name}`);
    return R(`🏛️👑📖🔔✨ *WHISTLEBLOWER BOUNTY — ${ctx.u.name} calls out the ${REGIONS[region].name} public ledger:* ${fmt(total)} of regent business over the ${fmt(threshold)} audit line. The treasury pays a ${fmt(paid)} bounty (10% of the excess; treasury left ${fmt(treasury.balance)}), fame +5, citizen pts +5. The audit still claws the regent back: .regentaudit audit composes the blown whistle's ledger.`,
      ['.regentaudit audit', '.regentappeal ledger']);
  }
  const removal = town.lastRegentRemoval;
  const total = (town.regentLedger || []).reduce((sum, x) => sum + x.amount, 0);
  return R(`🏛️👑⚖️💎📖🔔 *REMOVAL BONDS / WHISTLEBLOWER BOUNTIES — ${REGIONS[region].name}* · regent ${town.regent ? `*${town.regentName}*` : 'none'} · ledger ${town.ledgerPublic ? 'PUBLIC' : 'closed'} (${fmt(total)} over a ${fmt(auditThresholdFor(town))} line) · treasury ${fmt(treasury.balance)} · bonds posted by you ${n.removalBonds} · bounties taken ${n.whistleBounties}\n` +
    (removal
      ? `⚖️ Removal: ${removal.regentName} by ${removal.reason}${removal.appealed ? ` · appeal stands${removal.bond ? ` · bond ${removal.bond} (returns ${removalBondReturn(removal.bond)})` : ` · bond it: .removalbond bond <stones>`}` : ' · appeal: .regentappeal appeal'}\n`
      : 'No removal on record.\n') +
    `Bond your appeal (≥${REMOVAL_APPEAL_BOND_MIN}, +10% back on reseating): .removalbond bond <stones>\nBlow the whistle (public ledger over the line, 10% of excess): .removalbond whistle`,
    ['.removalbond whistle', '.regentappeal ledger']);
}, ['appealbond', 'whistleblower']);

// ── Playoff relegation + dowry escrow interest ───────────────────────────
cmd('playoffrelegation', 'Stable league playoff relegation + dowry escrow interest', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const playoff = w.relegationPlayoff;
  const myMount = () => n.offspring.filter(o => o.mount)
    .sort((a, b) => mountRaceSpeed(b, j) - mountRaceSpeed(a, j))[0];
  if (sub === 'join' || sub === 'enter') {
    const mount = myMount();
    if (!mount) return R('🐎⬇️ No mount in your stable. A mutated beast takes saddle form: .mutlineage mount');
    if (playoff.entries[ctx.from])
      return R(`🐎⬇️ Already entered in the relegation playoff (${Object.keys(playoff.entries).length} riders, pool ${playoff.pool} stones). Race it: .playoffrelegation race`);
    const entry = leagueEntryFor(n.leaguePts);
    const division = LEAGUE_DIVISIONS[leagueDivisionFor(n.leaguePts)][1];
    if (j.stones < entry)
      return R(`Relegation entry escrows ${entry} stones (${division}; you hold ${j.stones}).`);
    j.stones -= entry; playoff.pool += entry;
    playoff.entries[ctx.from] = { name: ctx.u.name, mountName: mount.name,
      division, entry, pts: n.leaguePts, at: Date.now() };
    return R(`🐎⬇️ *RELEGATION PLAYOFF ENTRY — ${ctx.u.name} on ${mount.name}* (speed ${mountRaceSpeed(mount, j)}, ${division}, ${n.leaguePts} league pts) enters relegation playoff ${playoff.season} for ${entry} escrowed stones (${Object.keys(playoff.entries).length} riders, pool ${playoff.pool}). The slowest rider loses ${RELEGATION_PTS} league pts — relegation pace (.leaguedivision composes the pts); the winner takes the pool. Any entrant starts: .playoffrelegation race`,
      ['.playoffrelegation race', '.leaguedivision']);
  }
  if (sub === 'race' || sub === 'run') {
    const ids = Object.keys(playoff.entries).filter(id => ctx.peace.db.users[id]);
    if (ids.length < 2)
      return R(`🐎⬇️ A relegation playoff needs two riders (entered ${ids.length}). Riders join: .playoffrelegation join`);
    if (!playoff.entries[ctx.from])
      return R('🐎⬇️ Only entered riders start the relegation playoff. Join: .playoffrelegation join');
    const rows = ids.map(id => {
      const u = ctx.peace.db.users[id], uj = ensureJ(u), un = ensureNovel(u);
      const mount = un.offspring.filter(o => o.mount)
        .sort((a, b) => mountRaceSpeed(b, uj) - mountRaceSpeed(a, uj))[0];
      return { id, name: playoff.entries[id].name, mount,
        speed: mount ? Math.round(mountRaceSpeed(mount, uj) * (0.9 + ctx.peace.rng() * 0.2)) : 0 };
    }).sort((a, b) => b.speed - a.speed);
    const winner = rows[0], loser = rows.at(-1);
    const wn = ensureNovel(ctx.peace.db.users[winner.id]);
    const ln = ensureNovel(ctx.peace.db.users[loser.id]);
    const loserBefore = LEAGUE_DIVISIONS[leagueDivisionFor(ln.leaguePts)][1];
    const prize = leagueRacePrize(playoff.pool);
    for (const row of rows) {
      const un = ensureNovel(ctx.peace.db.users[row.id]);
      un.relegationRaces++; un.leagueRaces++; un.mountRaces++;
    }
    wn.leaguePts += 1; wn.leagueWins++; wn.mountRaceWins++; wn.fame += 6;
    ensureJ(ctx.peace.db.users[winner.id]).stones += prize;
    ln.leaguePts = Math.max(0, ln.leaguePts - RELEGATION_PTS);
    const loserAfter = LEAGUE_DIVISIONS[leagueDivisionFor(ln.leaguePts)][1];
    const relegated = loserAfter !== loserBefore;
    if (relegated) { ln.relegations++; ln.fame = Math.max(0, ln.fame - 3);
      ln.reprievePending = REPRIEVE_PTS; // wave 14 reprieves (.reprieve)
      w.lastRelegation = { id: loser.id, name: loser.name,
        pts: REPRIEVE_PTS, season: playoff.season, at: Date.now() }; }
    const season = playoff.season;
    playoff.entries = {}; playoff.pool = 0; playoff.season++;
    w.chronicle2.unshift(`🐎⬇️ ${loser.name} relegated in playoff ${season}`);
    return R(`🐎⬇️🏁 *RELEGATION PLAYOFF ${season} — ${winner.name}${winner.mount ? `'s ${winner.mount.name}` : ''} escapes; ${loser.name} trails the field!*\n${rows.map((r, i) => `${i + 1}. ${r.name} — speed ${r.speed}`).join('\n')}\nWinner prize ${prize} stones (90% pool), league pts +1, fame +6. ${loser.name} league pts -${RELEGATION_PTS} (now ${ln.leaguePts})${relegated ? ` — *RELEGATED: ${loserBefore} → ${loserAfter}* (entry now ${leagueEntryFor(ln.leaguePts)} stones — .stableleague join composes the dropped division)` : ` (${loserAfter} holds)`}. Relegation playoff ${playoff.season} entries open: .playoffrelegation join`,
      ['.playoffrelegation join', '.leagueplayoff join']);
  }
  if (sub === 'dowry' || sub === 'interest') {
    const mine = w.dowryEscrows[ctx.from];
    const waiting = Object.values(w.dowryEscrows).find(e => e.to === ctx.from);
    const line = esc => esc
      ? `🔒 ${esc.amount} stones escrowed by ${esc.fromHouse} for ${esc.toHouse} · interest accrued ${dowryEscrowInterest(esc.amount, esc.at)} stones (1%/day, cap 10% — release pays ${esc.amount + dowryEscrowInterest(esc.amount, esc.at)} into the dowry total household training reads)`
      : null;
    return R(`🧎💍💰📈 *DOWRY ESCROW INTEREST* — escrowed dowries earn 1% a day held, capped 10%, paid on release (.leagueplayoff dowry release composes the interest).\n` +
      ([line(mine), line(waiting)].filter(Boolean).join('\n') || 'No dowry escrow touches your house. Escrow one: .leagueplayoff dowry escrow <stones>') +
      `\nSpouse releases: .leagueplayoff dowry release · train on the fattened dowry: .mountrace household train`,
      ['.leagueplayoff dowry release', '.mountrace household train']);
  }
  const division = leagueDivisionFor(n.leaguePts);
  return R(`🐎⬇️🧎💍💰📈 *RELEGATION PLAYOFFS / DOWRY INTEREST* — relegation playoff ${playoff.season} · pool ${playoff.pool} stones · riders ${Object.keys(playoff.entries).length} · your ${n.leaguePts} league pts (*${LEAGUE_DIVISIONS[division][1]}*, entry ${leagueEntryFor(n.leaguePts)}, slowest loses ${RELEGATION_PTS} pts) · relegation races ${n.relegationRaces} (relegated ${n.relegations})\n` +
    (Object.values(playoff.entries).length
      ? Object.values(playoff.entries).map(e => `🐎 ${e.name} on ${e.mountName} (${e.division})`).join('\n') + '\n'
      : 'No riders entered this relegation playoff.\n') +
    `Enter: .playoffrelegation join · race: .playoffrelegation race\nDowry interest accrued: .playoffrelegation dowry (1%/day in escrow, paid on .leagueplayoff dowry release)`,
    ['.playoffrelegation join', '.playoffrelegation dowry', '.leagueplayoff']);
}, ['relegationplayoff', 'dowryinterest']);

// ── Royalty-audit suits + cross-strain master courses ────────────────────
cmd('royaltysuit', 'Patent royalty-audit suits + cross-strain master courses', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'suit' || sub === 'sue') {
    const name = ctx.args.slice(1).join(' ').trim();
    const patent = name ? w.patents[name.toLowerCase()]
      : Object.values(w.patents).find(pt => pt.royaltyAudits?.[ctx.from]);
    if (!patent)
      return R('Usage: .royaltysuit suit <patent name> — a royalty-audited licensee sues the holder for double the audited rebate. Audit first: .royaltyaudit audit <patent>');
    const rebate = patent.royaltyAudits?.[ctx.from];
    if (!rebate)
      return R(`☠️📜⚖️ No royalty audit of *${patent.name}* stands in your name — suits follow audits. Audit the ledger first: .royaltyaudit audit ${patent.name}`);
    patent.royaltySuits ??= {};
    if (patent.royaltySuits[ctx.from])
      return R(`☠️📜⚖️ Your royalty suit under *${patent.name}* already settled (${patent.royaltySuits[ctx.from]} stones damages). The ledger and the court both balance now.`);
    const damages = royaltySuitDamages(rebate);
    patent.royaltySuits[ctx.from] = damages;
    const holder = ctx.peace.db.users[patent.owner];
    const paid = holder ? Math.min(ensureJ(holder).stones, damages) : 0;
    if (holder) ensureJ(holder).stones -= paid;
    j.stones += paid;
    n.royaltySuits++; n.fame += 4;
    w.chronicle2.unshift(`☠️📜⚖️ Royalty suit settled under ${patent.name}`);
    return R(`☠️📜⚖️✨ *ROYALTY-AUDIT SUIT SETTLED — ${patent.name}*: the audited ${rebate}-stone rebate proves the ledger, and the court awards ${ctx.u.name} ${paid} stones damages (double the rebate) from ${patent.ownerName}, fame +4. Compulsory licenses stay royalty-free in the furnace (.antidote brew composes the license); holders who pad royalties pay twice.`,
      ['.royaltyaudit', '.patentcompulsory']);
  }
  if (sub === 'master' || sub === 'course') {
    const strain = (ctx.args[1] || '').toLowerCase(), variant = POISON_STRAINS[strain];
    if (!variant)
      return R('Usage: .royaltysuit master <' + Object.keys(POISON_STRAINS).join('|') + '> — a master course crowns a completed variant course in that strain');
    if (!n.vaccine.level)
      return R('💉🧬👑 Master courses crown a started vaccine course. Vaccinate first: .patentsuit vaccine');
    n.vaccine.variants ??= {}; n.vaccine.masters ??= {};
    if (n.vaccine.masters[strain])
      return R(`💉🧬👑 ${variant[1]} mastery already stands. Resistance vs strain ${Math.round(poisonResistanceFor(n, strain) * 100)}%.`);
    if ((n.vaccine.variants[strain] || 0) < VARIANT_BOOSTER_MAX)
      return R(`💉🧬👑 A ${variant[1]} master course needs its variant course COMPLETED (${n.vaccine.variants[strain] || 0}/${VARIANT_BOOSTER_MAX}). Deepen it: .patentterm booster ${strain} · cross-school it: .royaltyaudit course ${strain}`);
    if (j.mats.herbs < MASTER_COURSE_HERBS)
      return R(`A master course burns ${MASTER_COURSE_HERBS} herbs (have ${j.mats.herbs}).`);
    if (!spendEnergy(j, 15)) return R(`⚡ Need 15 energy for the master course (have ${j.energy}).`);
    j.mats.herbs -= MASTER_COURSE_HERBS;
    n.vaccine.masters[strain] = true;
    n.impurity = Math.min(150, n.impurity + 5);
    n.masterCourses++;
    const cleansed = noteCleansing(n);
    return R(`💉🧬👑✨ *CROSS-STRAIN MASTER COURSE — ${variant[1]} mastery sealed* (impurity +5 → ${n.impurity}). Resistance against ${variant[1]}-coated weapons now ${Math.round(poisonResistanceFor(n, strain) * 100)}% total (mastery +3% — .poisoncraft strike composes the mastered strain). The course that taught other strains now teaches the body itself.${cleansed}`,
      ['.royaltysuit', '.poisoncraft']);
  }
  const patents = Object.values(w.patents);
  return R(`☠️📜⚖️💉🧬👑 *ROYALTY SUITS / MASTER COURSES* — suits won by you ${n.royaltySuits} · master courses ${n.masterCourses} · vaccine Lv${n.vaccine.level}/3\n` +
    (patents.length
      ? patents.map(pt => `📜 ${pt.name} — ${pt.ownerName} · royalties ${pt.royalties || 0}${pt.royaltyAudits?.[ctx.from] ? ` · your audit rebate ${pt.royaltyAudits[ctx.from]}${pt.royaltySuits?.[ctx.from] ? ' · suit settled' : ` · sue for ${royaltySuitDamages(pt.royaltyAudits[ctx.from])}: .royaltysuit suit ${pt.name}`}` : ''}`).join('\n') + '\n'
      : 'No patents standing. Register one: .poisonpatent patent <name>\n') +
    Object.entries(POISON_STRAINS).map(([id, [icon, label]]) =>
      `${icon} ${id} ${label} — variant ${(n.vaccine.variants?.[id] || 0)}/${VARIANT_BOOSTER_MAX}${n.vaccine.masters?.[id] ? ' 👑 mastered' : ''} · resistance vs strain ${Math.round(poisonResistanceFor(n, id) * 100)}%`).join('\n') +
    `\nSue on an audit (double the rebate): .royaltysuit suit <patent>\nMaster a completed strain (${MASTER_COURSE_HERBS} herbs, +3% resistance): .royaltysuit master <strain>`,
    ['.royaltysuit suit', '.royaltyaudit']);
}, ['royaltydamages', 'mastercourse']);

// ── Gen10 syndicate mergers + buyback auctions ───────────────────────────
cmd('syndicatemerger', 'Pet gen10 syndicate mergers + shareholder buyback auctions', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'merge' || sub === 'merger') {
    const a = w.studSyndicates.find(x => x.id === parseInt(ctx.args[1]));
    const b = w.studSyndicates.find(x => x.id === parseInt(ctx.args[2]));
    if (!a || !b || a === b)
      return R('Usage: .syndicatemerger merge <lotA> <lotB> — fold two of your gen10 syndicates into one. Syndicates: .gen10syndicate');
    if (a.owner !== ctx.from || b.owner !== ctx.from)
      return R('🐾🤝🔀 Only the owner of BOTH gen10 lots merges them. List your blood: .gen10syndicate list <stones>');
    if (!(a.gen10 || a.stud.gen === 10) || !(b.gen10 || b.stud.gen === 10))
      return R('🐾🤝🔀 Mergers fold gen10 origin-void syndicates. Lower blood pools through .petsource syndicate.');
    const membersBefore = Object.keys(a.members).length;
    for (const [id, name] of Object.entries(b.members)) a.members[id] ??= name;
    a.dividendPool = (a.dividendPool || 0) + (b.dividendPool || 0);
    a.hires = (a.hires || 0) + (b.hires || 0);
    a.price = syndicateMergerPrice(a.price, b.price);
    a.reinvested ??= {};
    for (const [id, amt] of Object.entries(b.reinvested || {}))
      a.reinvested[id] = (a.reinvested[id] || 0) + amt;
    if (b.stud.power > a.stud.power) a.stud = b.stud;
    a.mergedFrom = [...(a.mergedFrom || []), b.id];
    w.studSyndicates = w.studSyndicates.filter(x => x !== b);
    n.syndicateMergers++; n.fame += 6;
    w.chronicle2.unshift(`🐾🤝🔀 Gen10 syndicates merged into lot #${a.id}`);
    return R(`🐾🤝🔀✨ *GEN10 SYNDICATE MERGER — lot #${b.id} folds into lot #${a.id} (${a.stud.name})!* ${Object.keys(a.members).length} shareholders (was ${membersBefore}), dividend pool ${a.dividendPool}, hires ${a.hires}, hire price ${a.price} stones — every later hire splits across the merged seats and weights (.gen10syndicate hire composes the union), fame +6. Two circles, one bloodline.`,
      ['.gen10syndicate', '.syndicatemerger']);
  }
  if (sub === 'auction' || sub === 'buyback') {
    const action = (ctx.args[1] || '').toLowerCase();
    if (action === 'list' || action === 'sell') {
      const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[2]));
      const reserve = parseInt(ctx.args[3]) || 0;
      if (!lot || reserve < 100)
        return R('Usage: .syndicatemerger auction list <syndicateLot#> <reserveStones≥100> — auction your shareholder seat to a non-member');
      if (!lot.members[ctx.from])
        return R(`🐾💎🔨 You hold no seat in syndicate #${lot.id} to auction. Buy in: .gen10syndicate join ${lot.id}`);
      if (lot.owner === ctx.from)
        return R('🐾💎🔨 The syndicate owner does not auction the founding seat — close the lot: .petsource syndicate close ' + lot.id);
      if (w.buybackAuctions.some(x => x.lotId === lot.id && x.seller === ctx.from))
        return R('🐾💎🔨 Your seat already stands at auction. Close it: .syndicatemerger auction close <auction#>');
      const auction = { id: w.seq++, lotId: lot.id, seller: ctx.from,
        sellerName: ctx.u.name, reserve, price: reserve,
        bidder: null, bidderName: null, at: Date.now() };
      w.buybackAuctions.push(auction); n.buybackAuctions++;
      return R(`🐾💎🔨 *BUYBACK AUCTION #${auction.id} — ${ctx.u.name}'s seat in syndicate #${lot.id} (${lot.stud.name})* stands at a ${reserve}-stone reserve (weight ×${syndicateWeightFor(lot, ctx.from)}, dividend pool ${lot.dividendPool || 0}). Non-members bid escrowed stones: .syndicatemerger auction bid ${auction.id} <stones> · seller closes: .syndicatemerger auction close ${auction.id}. The seat and its hire-split weight transfer whole.`,
        ['.syndicatemerger auction bid ' + auction.id, '.gen10syndicate']);
    }
    if (action === 'bid') {
      const auction = w.buybackAuctions.find(x => x.id === parseInt(ctx.args[2]));
      const amount = parseInt(ctx.args[3]) || 0;
      if (!auction || !amount)
        return R('Usage: .syndicatemerger auction bid <auction#> <stones> — auctions: .syndicatemerger');
      const lot = w.studSyndicates.find(x => x.id === auction.lotId);
      if (!lot) return R('🐾💎🔨 That syndicate no longer stands — the auction is void.');
      if (auction.seller === ctx.from) return R('🐾💎🔨 No bidding on your own seat.');
      if (lot.members[ctx.from])
        return R(`🐾💎🔨 You already hold a seat in syndicate #${lot.id} — a second seat splits no deeper.`);
      const min = auction.bidder ? Math.ceil(auction.price * 1.1) : auction.reserve;
      if (amount < min) return R(`Minimum bid ${min} stones (10% increments over reserve).`);
      if (j.stones < amount) return R(`You hold ${j.stones} stones; ${amount} escrows while you lead.`);
      if (auction.bidder) {
        const prev = ctx.peace.db.users[auction.bidder];
        if (prev) ensureJ(prev).stones += auction.price;
      }
      j.stones -= amount; auction.price = amount;
      auction.bidder = ctx.from; auction.bidderName = ctx.u.name;
      return R(`🐾💎🔨 Leading buyback auction #${auction.id} (seat in syndicate #${lot.id}, ${lot.stud.name}) at ${amount} stones, escrowed. Seller closes: .syndicatemerger auction close ${auction.id}`,
        ['.syndicatemerger']);
    }
    if (action === 'close') {
      const auction = w.buybackAuctions.find(x => x.id === parseInt(ctx.args[2]));
      if (!auction || auction.seller !== ctx.from)
        return R('🐾💎🔨 Only the seat seller closes a buyback auction. Auctions: .syndicatemerger');
      const lot = w.studSyndicates.find(x => x.id === auction.lotId);
      w.buybackAuctions = w.buybackAuctions.filter(x => x !== auction);
      if (!auction.bidder || !lot) {
        if (auction.bidder) {
          const bidder = ctx.peace.db.users[auction.bidder];
          if (bidder) ensureJ(bidder).stones += auction.price;
        }
        return R(`🐾💎🔨 Buyback auction #${auction.id} unsold — ${ctx.u.name} keeps the seat${lot ? ` in syndicate #${lot.id}` : ''}.`);
      }
      const net = buybackAuctionNet(auction.price);
      j.stones += net; n.fame += 4;
      n.syndicateShares = Math.max(0, n.syndicateShares - 1);
      delete lot.members[ctx.from];
      lot.members[auction.bidder] = auction.bidderName;
      if (lot.reinvested?.[ctx.from]) {
        lot.reinvested[auction.bidder] =
          (lot.reinvested[auction.bidder] || 0) + lot.reinvested[ctx.from];
        delete lot.reinvested[ctx.from];
      }
      const buyer = ctx.peace.db.users[auction.bidder];
      if (buyer) { const bn = ensureNovel(buyer); bn.syndicateShares++; bn.fame += 4; }
      w.chronicle2.unshift(`🐾💎🔨 Syndicate seat auctioned to ${auction.bidderName}`);
      return R(`🐾💎🔨✨ *BUYBACK AUCTION SOLD — ${auction.bidderName} takes ${ctx.u.name}'s seat in syndicate #${lot.id} (${lot.stud.name})* for ${auction.price} stones (seller nets ${net}, 5% gate fee). The seat and its ×${syndicateWeightFor(lot, auction.bidder)} hire-split weight transfer whole — later hires split to the new holder (.gen10syndicate hire composes the transferred seat), fame +4 both.`,
        ['.gen10syndicate', '.syndicatemerger']);
    }
    return R('Usage: .syndicatemerger auction list <lot> <reserve> · auction bid <auction#> <stones> · auction close <auction#>');
  }
  const lots = w.studSyndicates.filter(l => l.gen10 || l.stud.gen === 10);
  return R(`🐾🌌🕳️🤝🔀💎🔨 *SYNDICATE MERGERS / BUYBACK AUCTIONS* — mergers by you ${n.syndicateMergers} · seats auctioned ${n.buybackAuctions} · shares held ${n.syndicateShares}\n` +
    (lots.length
      ? lots.map(l => `#${l.id} ${l.stud.name} · ${l.price} stones/hire · ${Object.keys(l.members).length} shareholders · pool ${l.dividendPool || 0} · owner ${l.ownerName}${l.mergedFrom ? ` · merged from ${l.mergedFrom.map(x => '#' + x).join(',')}` : ''}`).join('\n') + '\n'
      : 'No gen10 syndicates standing. Pool origin-void blood: .gen10syndicate list <stones>\n') +
    (w.buybackAuctions.length
      ? w.buybackAuctions.map(x => `🔨 Auction #${x.id} seat in syndicate #${x.lotId} · ${x.price} stones${x.bidderName ? ` · leading ${x.bidderName}` : ''} · seller ${x.sellerName} — bid: .syndicatemerger auction bid ${x.id} <stones>`).join('\n') + '\n'
      : '') +
    `Merge two of your gen10 lots: .syndicatemerger merge <lotA> <lotB>\nAuction your seat: .syndicatemerger auction list <lot> <reserve> · bid/close: .syndicatemerger auction bid|close <auction#>`,
    ['.gen10syndicate', '.syndicatemerger auction list']);
}, ['gen10merger', 'buybackauction']);

// ── Hall capstone synergies + solvency dividends ─────────────────────────
cmd('capstonesynergy', 'Hunter guild hall capstone synergies + pool solvency dividends', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const hall = w.hunterHall;
  hall.upgrades ??= {};
  const pool = w.underwritingPool;
  if (sub === 'synergy' || sub === 'activate' || sub === 'wake') {
    if (!n.hunterGuild) return R('🎯🏛️👑🎼 Capstone synergies are guild work. Join: .hunterguild join');
    const count = capstoneCount(hall);
    if (hall.capstoneSynergy)
      return R(`🎯🏛️👑🎼 The capstone synergy already sings (${count} tier-3 facilities) — claimed hunts bank +5% bond bonus (.vendettaboard claim composes it).`);
    if (count < CAPSTONE_SYNERGY_FACILITIES)
      return R(`🎯🏛️👑🎼 A capstone synergy needs ${CAPSTONE_SYNERGY_FACILITIES} tier-3 capstones singing together (hall wears ${count}). Crown another facility: .hallcapstone capstone <id>`);
    hall.capstoneSynergy = true;
    n.capstoneSynergies++; n.hunterPts += 6; w.hunterGuild.pts += 6;
    w.chronicle2.unshift('🎯🏛️👑🎼 Guild hall capstone synergy awakened');
    return R(`🎯🏛️👑🎼✨ *CAPSTONE SYNERGY — ${count} tier-3 facilities sing together in the Lv${hall.level} guild hall!* Claimed hunts now bank a further +5% bond bonus on top of each capstone's tripled effect (.vendettaboard claim composes the synergy). Hunter standing +6. The hall is more than its rooms.`,
      ['.hallcapstone', '.hunterhall']);
  }
  if (sub === 'dividend' || sub === 'draw') {
    if (!n.hunterGuild) return R('🎯🛡️💎 Solvency dividends are guild work. Join: .hunterguild join');
    const stake = pool.contributors?.[ctx.from] || 0;
    if (!stake)
      return R('🎯🛡️💎 Only pool contributors draw solvency dividends. Fund the pool: .hallpool pool contribute <stones>');
    const filed = pool.solvencyReport;
    if (!filed || filed.grade !== 'sound')
      return R(`🎯🛡️💎 Dividends pay from a SOUND filed solvency report (ratio ≥1.5; filed: ${filed ? `${filed.grade} ${filed.ratio}` : 'none'}). Fund the pool and file: .hallcapstone solvency file`);
    pool.dividendClaims ??= {};
    if (pool.dividendClaims[ctx.from] === filed.at)
      return R('🎯🛡️💎 Your dividend on this solvency report already paid. A fresh sound report opens the next draw: .hallcapstone solvency file');
    const totalStake = Object.values(pool.contributors).reduce((a, b) => a + b, 0);
    const baseDividend = poolSolvencyDividend(pool, w.bounties, stake, totalStake);
    // Wave 15 reinvestment yields (.synergyresonance): a prior
    // reinvestment yields +10% on this dividend, from the pool.
    const yieldBonus = Math.min(Math.max(0, pool.balance - baseDividend),
      reinvestmentYield(baseDividend, pool.reinvestedBy?.[ctx.from] || 0,
        !!pool.yieldCompoundBy?.[ctx.from]));
    const dividend = baseDividend + yieldBonus;
    if (dividend < 1)
      return R(`🎯🛡️💎 The pool surplus over outstanding cover pays no dividend yet (pool ${pool.balance}, cover ${poolSolvencyObligations(w.bounties)}). Fees fatten it: .vendettaboard claim settles pool cover.`);
    pool.dividendClaims[ctx.from] = filed.at;
    pool.balance -= dividend;
    j.stones += dividend;
    if (yieldBonus) n.reinvestmentYields += yieldBonus;
    n.solvencyDividends++; n.hunterPts += 2; w.hunterGuild.pts += 2;
    w.chronicle2.unshift(`🎯🛡️💎 Solvency dividend drawn by ${ctx.u.name}`);
    return R(`🎯🛡️💎✨ *SOLVENCY DIVIDEND — ${ctx.u.name} draws ${dividend} stones* (your ${stake}/${totalStake} stake share of a quarter of the surplus the sound report proved; pool left ${pool.balance}, ratio still ${poolSolvencyRatio(pool, w.bounties)}). Standing +2. The pool pays its funders only while it can prove it should (.hallpool pool underwrite composes the report).`,
      ['.hallpool', '.hallcapstone solvency']);
  }
  const ratio = poolSolvencyRatio(pool, w.bounties);
  return R(`🎯🏛️👑🎼🛡️💎 *CAPSTONE SYNERGIES / SOLVENCY DIVIDENDS* — hall Lv${hall.level}/5 · capstones worn ${capstoneCount(hall)}/${Object.keys(HALL_UPGRADES).length} · synergy ${hall.capstoneSynergy ? 'SINGING (+5% claim bond bonus)' : 'silent'} · pool ${pool.balance} stones · solvency ${ratio} (${poolSolvencyGrade(ratio)})${pool.solvencyReport ? ` · filed ${pool.solvencyReport.grade}` : ''} · your stake ${pool.contributors?.[ctx.from] || 0} · synergies woken by you ${n.capstoneSynergies} · dividends drawn ${n.solvencyDividends}\n` +
    Object.entries(HALL_UPGRADES).map(([id, [, , icon, label]]) =>
      `${hallUpgradeTier(hall, id) >= HALL_CAPSTONE_TIER ? '👑' : '▫️'} ${icon} ${label} — tier ${hallUpgradeTier(hall, id)}/${HALL_CAPSTONE_TIER}`).join(' · ') +
    `\nWake the synergy (${CAPSTONE_SYNERGY_FACILITIES} capstones): .capstonesynergy synergy · draw a dividend (sound report, contributors): .capstonesynergy dividend`,
    ['.capstonesynergy synergy', '.capstonesynergy dividend', '.hallcapstone']);
}, ['hallsynergy', 'solvencydividend']);

// ── Treaty renewal ratification + auth panel appeals ─────────────────────
cmd('renewalratify', 'Heir-war treaty renewal ratification + authentication panel appeals', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'ratify' || sub === 'vote') {
    const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
    if (!treaty)
      return R('👑🌑🕊️🔄📜 No live treaty to ratify a renewal of. Propose, sign and renew peace first: .heirpact treaty propose → .treatyrenewal renew');
    if (!treaty.renewals)
      return R('👑🌑🕊️🔄📜 This peace was never renewed — renewal ratification ratifies a RENEWAL. Both camps renew first: .treatyrenewal renew');
    if (treaty.renewalRatified)
      return R(`👑🌑🕊️🔄📜 The renewal already stands ratified (breaches fine ${treatyFinePts(treaty)} camp pts until ${new Date(treaty.until).toDateString()}).`);
    if (!n.heirFaction)
      return R('👑🌑🕊️🔄📜 Renewal ratification is succession-camp business. Join: .heirfaction join true|rival');
    treaty.renewalRatifyVotes ??= {};
    if (treaty.renewalRatifyVotes[n.heirFaction])
      return R(`👑🌑🕊️🔄📜 The ${HEIR_FACTIONS[n.heirFaction][1]} already ratified the renewal (by ${treaty.renewalRatifyVotes[n.heirFaction].name}). The other camp seals it: .renewalratify ratify`);
    treaty.renewalRatifyVotes[n.heirFaction] = { by: ctx.from, name: ctx.u.name, at: Date.now() };
    const camps = Object.keys(treaty.renewalRatifyVotes);
    if (camps.length < 2)
      return R(`👑🌑🕊️🔄📜🗳️ *RENEWAL RATIFICATION VOTED BY THE ${HEIR_FACTIONS[n.heirFaction][1].toUpperCase()} — ${ctx.u.name} ratifies the renewed peace* (1/2 camps). The ${HEIR_FACTIONS[n.heirFaction === 'true' ? 'rival' : 'true'][1]} ratifies to extend it +${TREATY_RENEWAL_RATIFY_DAYS} days and harden the breach fine: .renewalratify ratify`,
        ['.renewalratify ratify', '.treatyrenewal']);
    treaty.renewalRatified = true;
    treaty.until += TREATY_RENEWAL_RATIFY_DAYS * DAY;
    for (const camp of camps) {
      const voter = ctx.peace.db.users[treaty.renewalRatifyVotes[camp].by];
      if (voter) {
        const vn = ensureNovel(voter);
        vn.renewalRatifications++; vn.fame += 4; vn.legacyPts += 2;
      }
    }
    treaty.renewalRatifyVotes = {};
    w.chronicle2.unshift('👑🌑🕊️🔄📜 Heir-war treaty renewal ratified by both camps');
    return R(`👑🌑🕊️🔄📜✨ *TREATY RENEWAL RATIFIED — both camps seal the renewed peace in law!* ${treaty.trueName} × ${treaty.rivalName} now holds until ${new Date(treaty.until).toDateString()} (+${TREATY_RENEWAL_RATIFY_DAYS} days, renewal #${treaty.renewals} ratified), breaches fine ${treatyFinePts(treaty)} camp pts (.treatylaw enforce composes the ratified renewal), ratifiers fame +4 and legacy +2. War stays barred (.heirwar declare composes the sealed peace).`,
      ['.heirpact', '.treatyrenewal']);
  }
  if (sub === 'auth' || sub === 'panel' || sub === 'appeal') {
    const action = sub === 'auth' ? (ctx.args[1] || '').toLowerCase() : sub;
    const argAt = sub === 'auth' ? 2 : 1;
    if (action === 'appeal' || sub === 'appeal') {
      const rejection = w.authPanelRejections[ctx.from];
      if (!rejection)
        return R('🕊️🔏⚖️↩️ No rejected trial panel stands in your name to appeal. Stand a panel first: .treatyrenewal auth panel');
      if (w.authPanelAppeals[ctx.from])
        return R(`🕊️🔏⚖️↩️ Your panel appeal already stands (${Object.keys(w.authPanelAppeals[ctx.from].votes).length} judges voted). Guild judges: .renewalratify auth judge @you approve|reject`);
      // Wave 14 panel-appeal precedents (.renewalsunset): upheld
      // appeals discount the next candidate's bond.
      const appealBond = authPanelAppealBondFor(w, n.authPrecedentCited);
      n.authPrecedentCited = false;
      if (j.stones < appealBond)
        return R(`A panel appeal bonds ${appealBond} stones (you hold ${j.stones}).`);
      j.stones -= appealBond;
      w.authPanelAppeals[ctx.from] = { candidate: ctx.from,
        candidateName: ctx.u.name, next: rejection.next,
        bond: appealBond, votes: {}, at: Date.now() };
      n.authPanelAppeals++;
      return R(`🕊️🔏⚖️↩️📜 *AUTH PANEL APPEAL FILED — ${ctx.u.name} appeals the rejected ${AUTH_RANKS[rejection.next][1]} panel* (${rejection.approvals}/${AUTH_TRIAL_PANEL} approvals; appeal bond ${appealBond} escrowed). ${AUTH_PANEL_APPEAL_APPROVALS} guild judges approving banks the trial credit promotion reads and returns the bond: .renewalratify auth judge @${ctx.u.name} approve|reject`,
        ['.renewalratify auth judge approve', '.treatyrenewal auth panel']);
    }
    if (action === 'judge' || action === 'vote') {
      const verdict = ctx.args.map(a => a.toLowerCase())
        .find(a => ['approve', 'reject'].includes(a)) || '';
      const targetId = ctx.mentions[0]
        || Object.keys(w.authPanelAppeals).find(id => id !== ctx.from);
      const appeal = targetId ? w.authPanelAppeals[targetId] : null;
      if (!appeal)
        return R('Usage: .renewalratify auth judge @candidate approve|reject — a rejected candidate appeals first: .renewalratify auth appeal');
      if (!n.authGuild) return R('🕊️🔏⚖️↩️ Panel appeal judges are guild members. Join: .heirpact join');
      if (appeal.candidate === ctx.from)
        return R('🕊️🔏⚖️↩️ Candidates do not judge their own panel appeal.');
      if (!['approve', 'reject'].includes(verdict))
        return R(`Usage: .renewalratify auth judge @${appeal.candidateName} approve|reject`);
      if (appeal.votes[ctx.from])
        return R(`🕊️🔏⚖️↩️ Already judged ${appeal.candidateName}'s panel appeal.`);
      appeal.votes[ctx.from] = verdict;
      const votes = Object.values(appeal.votes);
      const approvals = votes.filter(v => v === 'approve').length;
      const rejects = votes.filter(v => v === 'reject').length;
      const candidate = ctx.peace.db.users[appeal.candidate];
      if (approvals >= AUTH_PANEL_APPEAL_APPROVALS) {
        delete w.authPanelAppeals[appeal.candidate];
        delete w.authPanelRejections[appeal.candidate];
        if (candidate) {
          const cn = ensureNovel(candidate);
          cn.authTrialCredit = appeal.next; cn.authTrialWins++;
          cn.authPanelWins++; cn.fame += 5;
          ensureJ(candidate).stones += appeal.bond;
        }
        // Wave 14: the upheld appeal becomes precedent law.
        w.authPanelPrecedents.push({ candidate: appeal.candidate,
          candidateName: appeal.candidateName, next: appeal.next,
          royaltyPool: 0, at: Date.now() });
        w.chronicle2.unshift(`🕊️🔏⚖️↩️ ${appeal.candidateName} won the ${AUTH_RANKS[appeal.next][1]} panel appeal`);
        return R(`🕊️🔏⚖️↩️🏆 *AUTH PANEL APPEAL UPHELD — ${appeal.candidateName} banks trial credit for ${AUTH_RANKS[appeal.next][1]}* (${approvals} guild judges approve; appeal bond ${appeal.bond} returned, guild score deepens +2 a trial won). Promote when stamps reach ${AUTH_RANKS[appeal.next][0]}: .treatyratify auth promote composes the appealed credit.`,
          ['.treatyratify auth promote', '.heirpact']);
      }
      if (rejects >= AUTH_PANEL_APPEAL_APPROVALS) {
        delete w.authPanelAppeals[appeal.candidate];
        delete w.authPanelRejections[appeal.candidate];
        return R(`🕊️🔏⚖️↩️ *AUTH PANEL APPEAL REJECTED — ${appeal.candidateName} does not take ${AUTH_RANKS[appeal.next][1]}* (${rejects} judges reject; appeal bond ${appeal.bond} forfeits to the guild). The solo trial still stands: .treatysunset auth trial · or deepen stamps and panel again: .treatyrenewal auth panel`,
          ['.treatysunset auth trial', '.treatyrenewal auth panel']);
      }
      return R(`🗳️🔏⚖️↩️ Panel appeal verdict recorded (${verdict}) for ${appeal.candidateName}: ${approvals} approve / ${rejects} reject. Guild judges: .renewalratify auth judge @${appeal.candidateName} approve|reject`,
        ['.renewalratify auth judge approve']);
    }
    return R(`🕊️🔏⚖️↩️ *AUTH PANEL APPEALS* — ${n.authGuild ? `${AUTH_RANKS[n.authRankTier][1]} · stamps ${n.authentications} · score ${authenticationScore(j, n)} · panel appeals filed ${n.authPanelAppeals}` : 'not a member (.heirpact join)'}\nAppeal a rejected panel (bond ${AUTH_PANEL_APPEAL_BOND}): .renewalratify auth appeal · judge an appeal: .renewalratify auth judge @candidate approve|reject (${AUTH_PANEL_APPEAL_APPROVALS} approvals bank trial credit)`,
      ['.renewalratify auth appeal', '.treatyrenewal auth panel']);
  }
  const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
  const appeals = Object.values(w.authPanelAppeals);
  return R(`👑🌑🕊️🔄📜🔏⚖️↩️ *RENEWAL RATIFICATION / PANEL APPEALS* — camp ${n.heirFaction ? HEIR_FACTIONS[n.heirFaction][1] : 'none (.heirfaction join true|rival)'} · ratifications by you ${n.renewalRatifications} · auth guild ${n.authGuild ? `${AUTH_RANKS[n.authRankTier][1]} (score ${authenticationScore(j, n)}, panel appeals ${n.authPanelAppeals})` : 'not joined (.heirpact join)'}\n` +
    (treaty
      ? `🕊️ Treaty ${treaty.trueName} × ${treaty.rivalName} until ${new Date(treaty.until).toDateString()} — renewals ${treaty.renewals || 0}${treaty.renewalRatified ? ' 📜 renewal RATIFIED' : treaty.renewals ? ' · renewal unratified — ratify: .renewalratify ratify' : ' · never renewed (.treatyrenewal renew)'}; breach fine ${treatyFinePts(treaty)} pts\n`
      : 'No treaty live. Propose peace: .heirpact treaty propose\n') +
    (appeals.length
      ? appeals.map(ap => `⚖️ Panel appeal: ${ap.candidateName} for ${AUTH_RANKS[ap.next][1]} — judge: .renewalratify auth judge @${ap.candidateName} approve|reject`).join('\n') + '\n'
      : '') +
    `Ratify the renewal (both camps, +${TREATY_RENEWAL_RATIFY_DAYS} days, fine ${TREATY_RENEWAL_RATIFIED_FINE_PTS}): .renewalratify ratify · panel appeal: .renewalratify auth appeal`,
    ['.renewalratify ratify', '.renewalratify auth appeal', '.treatyrenewal']);
}, ['ratifyrenewal', 'panelappeal']);


// ── Wave 14: forgery appeals, dissent appeals, counter-overrides, ──────
// bond forfeits, reprieves, royalty appeals, syndicate splits,
// synergy tiers, renewal sunsets. Forgery-trial appeals +
// reserve-auction buyouts, dissent-overrule appeals + chain-citation
// royalties, counter-veto overrides-of-counter + quadruple combos,
// removal-bond forfeits + whistleblower protection, relegation
// reprieves + dowry interest compounding, royalty-suit appeals +
// master-course teaching, syndicate split-offs + seat lending,
// capstone synergy tiers + dividend reinvestment, renewal-
// ratification sunsets + panel-appeal precedents. All composed into
// wave 1–13 state: restored stamps sing in heir power, buyouts pass
// sets whole, restored dissents discount appeal bonds, royalties pay
// chain appellants, restored curses pick/seal, quadruples ride
// ultimates, forfeited bonds fill treasuries, protected voices
// recall heavier, reprieves restore divisions, compounded dowries
// train deeper, refunded suits balance ledgers, taught variants
// resist, split syndicates split hires, lent seats pay borrowers,
// tier-2 synergies fatten claim bonds, reinvested dividends deepen
// stakes, sunset renewals soften fines, cited precedents discount
// panel appeal bonds. VIP dormant, gear combat-only (races/raids/
// duels grade the body), body levels.

// ── Forgery-trial appeals + reserve-auction buyouts ──────────────────────
cmd('forgeryappeal', 'Provenance forgery-trial appeals + reserve-auction buyouts', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'appeal' || sub === 'file') {
    const id = ctx.args.map(a => a.toLowerCase()).find(a => REGALIA[a]);
    const verdict = id ? w.forgeryVerdicts[`${ctx.from}:${id}`] : null;
    if (!verdict)
      return R('Usage: .forgeryappeal appeal <piece> — the holder of a proven-forgery verdict appeals it. Trials: .provenancetrial trial @holder <piece>');
    if (w.forgeryAppeals[`${ctx.from}:${id}`])
      return R(`👑🏺⚖️↩️ Your forgery appeal on the ${REGALIA[id][1]} already stands. Eligible voices: .forgeryappeal vote @${ctx.u.name} ${id} restore|uphold`);
    // Wave 15 forgery-appeal precedents (.forgeryprecedent): a
    // cited precedent discounts this appeal bond.
    const bond = forgeryAppealBondFor(w, n.forgeryPrecedentCited);
    n.forgeryPrecedentCited = false;
    if (j.stones < bond)
      return R(`A forgery appeal bonds ${bond} stones (you hold ${j.stones}).`);
    j.stones -= bond; n.forgeryAppeals++;
    w.forgeryAppeals[`${ctx.from}:${id}`] = { ...verdict,
      bond, votes: {}, at: Date.now() };
    return R(`👑🏺⚖️↩️📜 *FORGERY-TRIAL APPEAL FILED — ${ctx.u.name} appeals the struck ${REGALIA[id][1]} provenance* (challenger ${verdict.challengerName}; appeal bond ${bond} escrowed). ${FORGERY_APPEAL_VOTES} eligible voices restoring re-stamps the chain — their names join it and the +10 heir power returns (regalia power composes it): .forgeryappeal vote @${ctx.u.name} ${id} restore|uphold`,
      ['.forgeryappeal vote ' + id + ' restore', '.provenancetrial']);
  }
  if (sub === 'vote' || sub === 'judge') {
    const id = ctx.args.map(a => a.toLowerCase()).find(a => REGALIA[a]);
    const side = ctx.args.map(a => a.toLowerCase())
      .find(a => ['restore', 'uphold'].includes(a));
    const key = ctx.mentions[0] && id ? `${ctx.mentions[0]}:${id}`
      : Object.keys(w.forgeryAppeals).find(k =>
          w.forgeryAppeals[k].holder !== ctx.from
          && w.forgeryAppeals[k].challenger !== ctx.from);
    const appeal = key ? w.forgeryAppeals[key] : null;
    if (!appeal || !side)
      return R('Usage: .forgeryappeal vote @holder <piece> restore|uphold — a proven-forgery holder appeals first: .forgeryappeal appeal <piece>');
    if (appeal.holder === ctx.from || appeal.challenger === ctx.from)
      return R('👑🏺⚖️↩️ Holder and challenger do not judge the forgery appeal. Eligible voices decide.');
    if (!n.immortalSect.id && citizenTier(n.citizen.lifetime) < 1)
      return R('👑🏺⚖️↩️ Forgery appeal voices are native-sect heirs or Resident+ citizens, same as panelists.');
    if (appeal.votes[ctx.from])
      return R(`👑🏺⚖️↩️ Your voice already stands on the ${REGALIA[appeal.piece][1]} appeal.`);
    appeal.votes[ctx.from] = { side, name: ctx.u.name };
    const votes = Object.values(appeal.votes);
    const restores = votes.filter(v => v.side === 'restore').length;
    const upholds = votes.filter(v => v.side === 'uphold').length;
    const holder = ctx.peace.db.users[appeal.holder];
    const challenger = ctx.peace.db.users[appeal.challenger];
    if (restores >= FORGERY_APPEAL_VOTES) {
      delete w.forgeryAppeals[key];
      delete w.forgeryVerdicts[key];
      let power = 0;
      if (holder) {
        const hn = ensureNovel(holder);
        for (const v of votes.filter(x => x.side === 'restore'))
          recordProvenance(hn, appeal.piece, v.name);
        if (!hn.provenanceVerified.includes(appeal.piece))
          hn.provenanceVerified.push(appeal.piece);
        hn.fame += 5; power = regaliaPower(hn);
        ensureJ(holder).stones += appeal.bond;
      }
      n.fame += 3;
      // Wave 15: the upheld forgery appeal becomes precedent law.
      w.forgeryAppealPrecedents ??= [];
      w.forgeryAppealPrecedents.push({ holder: appeal.holder,
        holderName: appeal.holderName, piece: appeal.piece,
        at: Date.now() });
      w.chronicle2.unshift(`👑🏺⚖️↩️ ${appeal.holderName}'s ${REGALIA[appeal.piece][1]} provenance restored on appeal`);
      return R(`👑🏺⚖️↩️🏆 *FORGERY APPEAL UPHELD — ${appeal.holderName}'s ${REGALIA[appeal.piece][1]} provenance is restored!* ${restores} voices vouched the chain and their names now stand in it; the stamp and its +10 heir power return (regalia power ${power} — duels compose the restored chain), appeal bond ${appeal.bond} returned, fame +5. The trial struck; the appeal re-forged trust.`,
        ['.relicprovenance', '.sectregalia']);
    }
    if (upholds >= FORGERY_APPEAL_VOTES) {
      delete w.forgeryAppeals[key];
      delete w.forgeryVerdicts[key];
      if (challenger) ensureJ(challenger).stones += appeal.bond;
      w.chronicle2.unshift(`👑🏺⚖️↩️ Forgery verdict on ${appeal.holderName}'s ${REGALIA[appeal.piece][1]} stands`);
      return R(`👑🏺⚖️↩️ *FORGERY APPEAL REJECTED — the struck ${REGALIA[appeal.piece][1]} chain stays struck* (${upholds} voices uphold the trial; appeal bond ${appeal.bond} forfeits to challenger ${appeal.challengerName}). A real chain is earned holder by holder: .relicprovenance stamp ${appeal.piece}`,
        ['.relicprovenance']);
    }
    return R(`🗳️🏺⚖️↩️ Forgery appeal voice recorded (${side}) on ${appeal.holderName}'s ${REGALIA[appeal.piece][1]}: ${restores} restore / ${upholds} uphold. Eligible voices: .forgeryappeal vote @${appeal.holderName} ${appeal.piece} restore|uphold`,
      ['.forgeryappeal vote ' + appeal.piece + ' restore']);
  }
  if (sub === 'buyout' || sub === 'buy') {
    const lot = w.relicSetAuctions.find(x => x.id === parseInt(ctx.args[1]));
    if (!lot)
      return R('Usage: .forgeryappeal buyout <lot#> — end a reserve auction at once at 120% of reserve. Lots: .provenancetrial');
    if (!lot.reserve)
      return R(`👑🏺🔨 Set escrow #${lot.id} carries no reserve — buyouts answer reserve auctions. Bid/close: .relicprovenance set bid|close ${lot.id}`);
    if (lot.seller === ctx.from) return R('👑🏺🔨 No buying out your own set.');
    if (lot.pieces.some(id => n.regalia.includes(id)))
      return R(`👑🏺🔨 You already wear part of that set (regalia power ${regaliaPower(n)}) — a second piece sings no louder.`);
    const price = reserveBuyoutPrice(lot);
    // Wave 15 counter-bids (.forgeryprecedent): the counter-bidder
    // is credited/refunded whole when the lifted buyout lands.
    const credit = (lot.bidder === ctx.from ? lot.price : 0)
      + (lot.counterBidder === ctx.from ? lot.counterBid : 0);
    if (j.stones < price - credit)
      return R(`The buyout prices ${price} stones (${lot.counterBid ? `110% of the ${lot.counterBid} counter-bid` : `120% of the ${lot.reserve} reserve`}${credit ? `, your ${credit} escrowed bid credited` : ''}; you hold ${j.stones}).`);
    if (lot.bidder && lot.bidder !== ctx.from) {
      const prev = ctx.peace.db.users[lot.bidder];
      if (prev) ensureJ(prev).stones += lot.price;
    }
    if (lot.counterBidder && lot.counterBidder !== ctx.from) {
      const prev = ctx.peace.db.users[lot.counterBidder];
      if (prev) ensureJ(prev).stones += lot.counterBid;
    }
    j.stones -= price - credit;
    w.relicSetAuctions = w.relicSetAuctions.filter(x => x !== lot);
    const net = setEscrowNet(price);
    const seller = ctx.peace.db.users[lot.seller];
    if (seller) { ensureJ(seller).stones += net; ensureNovel(seller).fame += 6; }
    n.relicProvenance ??= {};
    for (const id of lot.pieces) {
      if (!n.regalia.includes(id)) n.regalia.push(id);
      const chain = [...(lot.provenance[id] || [lot.sellerName])];
      if (chain.at(-1) !== ctx.u.name) chain.push(ctx.u.name);
      n.relicProvenance[id] = chain;
    }
    n.reserveBuyouts++; n.relicsWon += lot.pieces.length; n.fame += 8;
    w.chronicle2.unshift(`👑🏺🔨 ${ctx.u.name} bought out a reserve set auction`);
    return R(`👑🏺🔨✨ *RESERVE BUYOUT — ${lot.pieces.map(id => REGALIA[id][1]).join(' · ')} pass whole to ${ctx.u.name}* for ${price} stones (120% of the ${lot.reserve} reserve; seller ${lot.sellerName} nets ${net}${lot.bidder && lot.bidder !== ctx.from ? `, ${lot.bidderName}'s bid refunded whole` : ''}). Regalia power ${regaliaPower(n)} with the set bonus — heir duels compose it, provenance chains pass with every piece.`,
      ['.relicprovenance', '.sectregalia']);
  }
  const verdicts = Object.values(w.forgeryVerdicts);
  return R(`👑🏺⚖️↩️🔨 *FORGERY APPEALS / RESERVE BUYOUTS* — appeals by you ${n.forgeryAppeals} · buyouts taken ${n.reserveBuyouts} · your regalia power ${regaliaPower(n)}\n` +
    (verdicts.length
      ? verdicts.map(v => `⚖️ Verdict: ${v.holderName}'s ${REGALIA[v.piece][1]} struck (challenger ${v.challengerName}) — holder appeals: .forgeryappeal appeal ${v.piece}`).join('\n') + '\n'
      : 'No forgery verdict standing. Trials: .provenancetrial trial @holder <piece>\n') +
    (w.relicSetAuctions.filter(l => l.reserve).length
      ? w.relicSetAuctions.filter(l => l.reserve).map(l => `🔨 Reserve lot #${l.id} ${l.pieces.map(id => REGALIA[id][1]).join(' · ')} · reserve ${l.reserve} · buyout ${reserveBuyoutPrice(l)} — .forgeryappeal buyout ${l.id}`).join('\n') + '\n'
      : '') +
    `Appeal a verdict (bond ${FORGERY_APPEAL_BOND}): .forgeryappeal appeal <piece> · voices: .forgeryappeal vote @holder <piece> restore|uphold\nBuy out a reserve lot (120%): .forgeryappeal buyout <lot>`,
    ['.forgeryappeal buyout', '.provenancetrial']);
}, ['trialappeal', 'reservebuyout']);

// ── Dissent-overrule appeals + chain-citation royalties ──────────────────
cmd('dissentappeal', 'Precedent dissent-overrule appeals + chain-citation royalties', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'appeal' || sub === 'file') {
    const lotId = parseInt(ctx.args[1]);
    const ruling = w.arbitrationRulings[lotId];
    if (!ruling?.dissent?.overruled)
      return R('Usage: .dissentappeal appeal <lot#> — the dissenter appeals an overruled dissent. Dissents: .dissentoverrule');
    if (ruling.dissent.by !== ctx.from)
      return R(`👑⚖️📜↩️ Only the dissenter (${ruling.dissent.name}) appeals the lot #${lotId} overruling.`);
    if (ruling.dissent.appeal)
      return R(`👑⚖️📜↩️ Your dissent appeal on lot #${lotId} already stands. Eligible voices: .dissentappeal vote ${lotId} restore|uphold`);
    // Wave 15 dissent-appeal precedents (.dissentprecedent): a
    // cited precedent discounts this appeal bond.
    const bond = dissentAppealBondFor(w, n.dissentPrecedentCited);
    n.dissentPrecedentCited = false;
    if (j.stones < bond)
      return R(`A dissent appeal bonds ${bond} stones (you hold ${j.stones}).`);
    j.stones -= bond; n.dissentAppeals++;
    ruling.dissent.appeal = { bond, votes: {}, at: Date.now() };
    return R(`👑⚖️📜↩️ *DISSENT-OVERRULE APPEAL FILED — ${ctx.u.name} appeals the striking of their lot #${lotId} dissent* (bond ${bond} escrowed). ${DISSENT_APPEAL_VOTES} eligible voices restoring revives the ${DISSENT_BOND_DISCOUNT}-stone appeal-bond discount (.sectregalia appeal composes the restored dissent): .dissentappeal vote ${lotId} restore|uphold`,
      ['.dissentappeal vote ' + lotId + ' restore', '.dissentoverrule']);
  }
  if (sub === 'vote' || sub === 'judge') {
    const lotId = parseInt(ctx.args[1]);
    const side = ctx.args.map(a => a.toLowerCase())
      .find(a => ['restore', 'uphold'].includes(a));
    const ruling = w.arbitrationRulings[lotId];
    const appeal = ruling?.dissent?.appeal;
    if (!appeal || !side)
      return R('Usage: .dissentappeal vote <lot#> restore|uphold — the dissenter appeals first: .dissentappeal appeal <lot>');
    if (ruling.dissent.by === ctx.from || ruling.loser === ctx.from || ruling.winner === ctx.from)
      return R('👑⚖️📜↩️ Dissenter and parties do not judge the dissent appeal. Eligible voices decide.');
    if (!n.immortalSect.id && citizenTier(n.citizen.lifetime) < 1)
      return R('👑⚖️📜↩️ Dissent appeal voices are native-sect heirs or Resident+ citizens, same as panelists.');
    if (appeal.votes[ctx.from])
      return R(`👑⚖️📜↩️ Your voice already stands on the lot #${lotId} dissent appeal.`);
    appeal.votes[ctx.from] = side;
    const votes = Object.values(appeal.votes);
    const restores = votes.filter(v => v === 'restore').length;
    const upholds = votes.filter(v => v === 'uphold').length;
    const dissenter = ctx.peace.db.users[ruling.dissent.by];
    if (restores >= DISSENT_APPEAL_VOTES) {
      ruling.dissent.overruled = false;
      ruling.dissent.overruleVotes = {};
      delete ruling.dissent.appeal;
      if (dissenter) { ensureJ(dissenter).stones += appeal.bond; ensureNovel(dissenter).fame += 4; }
      n.fame += 3;
      // Wave 15: the restored dissent becomes precedent law.
      w.dissentAppealPrecedents ??= [];
      w.dissentAppealPrecedents.push({ lot: lotId,
        dissenter: ruling.dissent.by, dissenterName: ruling.dissent.name,
        at: Date.now() });
      w.chronicle2.unshift(`👑⚖️📜↩️ Lot #${lotId} dissent restored on appeal`);
      return R(`👑⚖️📜↩️🏆 *DISSENT RESTORED — ${ruling.dissent.name}'s minority opinion on lot #${lotId} stands in the law again!* ${restores} voices answered the overruling; ${ruling.loserName}'s appeal bond regains its ${DISSENT_BOND_DISCOUNT}-stone dissent discount (.sectregalia appeal composes it), bond ${appeal.bond} returned, dissenter fame +4. The minority persuaded after all.`,
        ['.sectregalia appeal ' + lotId, '.dissentoverrule']);
    }
    if (upholds >= DISSENT_APPEAL_VOTES) {
      delete ruling.dissent.appeal;
      const winner = ctx.peace.db.users[ruling.winner];
      if (winner) ensureJ(winner).stones += appeal.bond;
      return R(`👑⚖️📜↩️ *DISSENT APPEAL REJECTED — the lot #${lotId} dissent stays struck* (${upholds} voices uphold the overruling; bond ${appeal.bond} forfeits to ${ruling.winnerName}). No discount rides the appeal bond (.sectregalia appeal composes live dissents only).`,
        ['.dissentoverrule']);
    }
    return R(`🗳️⚖️📜↩️ Dissent appeal voice recorded (${side}) on lot #${lotId}: ${restores} restore / ${upholds} uphold. Eligible voices: .dissentappeal vote ${lotId} restore|uphold`,
      ['.dissentappeal vote ' + lotId + ' restore']);
  }
  if (sub === 'royalty' || sub === 'claim') {
    const lotId = parseInt(ctx.args[1]);
    const mine = w.precedents.filter(x => (x.royaltyPool || 0) > 0
      && (x.appellant === ctx.from || x.appellantName === ctx.u.name)
      && (!lotId || x.lot === lotId));
    const total = mine.reduce((sum, x) => sum + x.royaltyPool, 0);
    if (!total)
      return R(`👑⚖️⛓️💎 No chain-citation royalties wait in your name. Citations of your chain law pay ${CHAIN_CITATION_ROYALTY} stones each into its pool: .dissentoverrule cite <lot>`);
    for (const x of mine) x.royaltyPool = 0;
    j.stones += total; n.chainRoyalties += total; n.fame += 2;
    w.chronicle2.unshift(`👑⚖️⛓️💎 ${ctx.u.name} claimed chain-citation royalties`);
    return R(`👑⚖️⛓️💎✨ *CHAIN-CITATION ROYALTIES — ${ctx.u.name} collects ${total} stones* from ${mine.length} cited chain precedent${mine.length === 1 ? '' : 's'} (${CHAIN_CITATION_ROYALTY} a citation — .dissentoverrule cite composes the royalty). Law that is cited pays its author; fame +2.`,
      ['.dissentoverrule cite', '.precedentchain']);
  }
  const overruled = Object.values(w.arbitrationRulings)
    .filter(r => r.dissent?.overruled);
  const royalties = w.precedents.filter(x => (x.royaltyPool || 0) > 0);
  return R(`👑⚖️📜↩️⛓️💎 *DISSENT APPEALS / CITATION ROYALTIES* — dissent appeals by you ${n.dissentAppeals} · royalties collected ${n.chainRoyalties} stones\n` +
    (overruled.length
      ? overruled.map(r => `📜 Lot #${r.lot} dissent by ${r.dissent.name} OVERRULED${r.dissent.appeal ? ' · appeal stands — vote: .dissentappeal vote ' + r.lot + ' restore|uphold' : ' — dissenter appeals: .dissentappeal appeal ' + r.lot}`).join('\n') + '\n'
      : 'No overruled dissent standing. Overrulings: .dissentoverrule\n') +
    (royalties.length
      ? royalties.map(x => `⛓️ Chain law lot #${x.lot} royalty pool ${x.royaltyPool} for ${x.appellantName} — appellant claims: .dissentappeal royalty ${x.lot}`).join('\n') + '\n'
      : '') +
    `Appeal an overruling (bond ${DISSENT_APPEAL_BOND}, dissenter): .dissentappeal appeal <lot> · voices: .dissentappeal vote <lot> restore|uphold\nClaim citation royalties: .dissentappeal royalty [lot]`,
    ['.dissentappeal royalty', '.dissentoverrule']);
}, ['overruleappeal', 'chainroyalty']);

// ── Counter-veto overrides-of-counter + quadruple combos ─────────────────
cmd('counteroverride', 'Raid counter-veto overrides + quadruple ultimate combos', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const raid = w.guildRaid;
  if (sub === 'override' || sub === 'restore') {
    if (!raid) return R('🏷️🌕↩️↩️ No raid open. S-tag leader: .guildraid open, then draft: .raiddraft open');
    if (!raid.draft || raid.draft.sealed)
      return R('🏷️🌕↩️↩️ Counter-overrides land in the curse pick phase — after .raiddraft open, before the leader seals a curse.');
    if (raid.party[ctx.from] === undefined) return R('🏷️🌕↩️↩️ Only party members counter-override. Join: .guildraid join');
    const id = (ctx.args[1] || '').toLowerCase(), curse = RAID_CURSES[id];
    if (!curse) return R('Usage: .counteroverride override <' + Object.keys(RAID_CURSES).join('|') + '> — restore a counter-vetoed curse to the pick phase');
    if (!(raid.counterVetoedCurses || []).includes(id)
      || !(raid.vetoedCurses || []).includes(id))
      return R(`🏷️🌕↩️↩️ The ${curse[1]} was not counter-vetoed — there is no counter to override. Veto/override law: .curseveto · .curseoverride · .counterveto`);
    raid.counterOverrides ??= {};
    raid.counterOverrides[id] ??= {};
    if (raid.counterOverrides[id][ctx.from])
      return R(`🏷️🌕↩️↩️ Your counter-override voice already stands on the ${curse[1]} (${Object.keys(raid.counterOverrides[id]).length}/${COUNTER_OVERRIDE_VOTES}).`);
    raid.counterOverrides[id][ctx.from] = ctx.u.name;
    const votes = Object.keys(raid.counterOverrides[id]).length;
    if (votes < COUNTER_OVERRIDE_VOTES)
      return R(`🗳️🌕↩️↩️ *COUNTER-OVERRIDE VOICE — ${ctx.u.name} moves to restore the counter-vetoed ${curse[1]}* (${votes}/${COUNTER_OVERRIDE_VOTES}). One more party member answers the counter-veto: .counteroverride override ${id}`,
        ['.counteroverride override ' + id, '.counterveto']);
    raid.vetoedCurses = raid.vetoedCurses.filter(c => c !== id);
    raid.counterVetoedCurses = raid.counterVetoedCurses.filter(c => c !== id);
    delete raid.counterOverrides[id];
    raid.overriddenCurses ??= [];
    if (!raid.overriddenCurses.includes(id)) raid.overriddenCurses.push(id);
    n.counterOverrides++; n.fame += 2;
    w.chronicle2.unshift(`🏷️🌕↩️↩️ Counter-override: the ${curse[1]} restored again`);
    return R(`🏷️🌕↩️↩️✨ *COUNTER-VETO OVERRIDDEN — the ${curse[1]} returns to the pick phase again!* ${COUNTER_OVERRIDE_VOTES} party voices answered the counter-veto: it can be picked (.cursefusion pick ${id}) and sealed (.raiddraft curse ${id} composes the restored list), counter-overrider fame +2. Veto, override, counter, counter-override — the party argues in law until the seal.`,
      ['.cursefusion pick ' + id, '.raiddraft']);
  }
  if (sub === 'quadruple' || sub === 'prime') {
    if (!raid) return R('🏷️🌟🎼🎼🎼 No raid open. S-tag leader: .guildraid open');
    if (raid.party[ctx.from] === undefined) return R('🏷️🌟🎼🎼🎼 Only party members prime quadruple combos. Join: .guildraid join');
    if (!raid.tripleCombo)
      return R('🏷️🌟🎼🎼🎼 A quadruple combo stands behind a primed triple. Prime combo then triple first: .curseoverride combo <kind> · .counterveto triple <kind>');
    const id = (ctx.args[1] || '').toLowerCase(), ult = RAID_ULTIMATES[id];
    if (!ult) return R('Usage: .counteroverride quadruple <' + Object.keys(RAID_ULTIMATES).join('|') + '> — prime a fourth synergy kind behind the triple (+5% more)\n' +
      Object.entries(RAID_ULTIMATES).map(([k, [icon, label, syn]]) => `${icon} ${k} — ${label} (${syn} synergy)`).join('\n'));
    if (raid.ultimateCombo?.ultId === id || raid.tripleCombo.ultId === id)
      return R(`🏷️🌟🎼🎼🎼 ${ult[1]} already rides in the combo/triple — the quadruple is a FOURTH voice.`);
    if ((raid.bannedUltimates || []).includes(id))
      return R(`🏷️🌟🎼🎼🎼🚫 ${ult[1]} was banned in the draft ban phase (.raidbanphase) — a banned kind primes no quadruple.`);
    const synergies = raidSynergies(raid.roles || {}).map(([s]) => s);
    if (!synergies.includes(ult[2]))
      return R(`🏷️🌟🎼🎼🎼 A ${ult[1]} quadruple needs the ${ult[2]} synergy live (roles: ${Object.values(raid.roles || {}).join(', ') || 'none'}). Compose roles first: .raidrole`);
    if (raid.quadrupleCombo)
      return R(`🏷️🌟🎼🎼🎼 The ${raid.quadrupleCombo.label} quadruple already stands primed by ${raid.quadrupleCombo.byName}. Unleash it: .raiddraft ultimate`);
    raid.quadrupleCombo = { ultId: id, label: ult[1], synergy: ult[2],
      by: ctx.from, byName: ctx.u.name, at: Date.now() };
    return R(`🏷️🌟🎼🎼🎼✨ *QUADRUPLE COMBO PRIMED — ${ult[0]} ${ult[1]}* stands fourth behind the ${raid.tripleCombo.label} triple (+5% more, stacking with combo, triple and fusion — .raiddraft ultimate composes all four). Charge ${raid.ultCharge || 0}/${ULTIMATE_CHARGE}: synergy strikes charge it (.guildraid strike), then unleash.`,
      ['.raiddraft ultimate', '.guildraid strike']);
  }
  return R(`🏷️🌕↩️↩️🌟🎼🎼🎼 *COUNTER-OVERRIDES / QUADRUPLE COMBOS* — counter-overrides by you ${n.counterOverrides} · quadruple combos unleashed ${n.quadrupleCombos}\n` +
    (raid?.draft
      ? `Draft: stage ${raid.draft.stage} · curse ${raid.draft.curse || 'unsealed'}${raid.draft.fusedCurse ? ' + fused ' + raid.draft.fusedCurse : ''} · vetoed ${(raid.vetoedCurses || []).join(', ') || 'none'} · counter-vetoed ${(raid.counterVetoedCurses || []).join(', ') || 'none'} · combo ${raid.ultimateCombo ? raid.ultimateCombo.label + ' primed' : 'none'} · triple ${raid.tripleCombo ? raid.tripleCombo.label + ' primed' : 'none'} · quadruple ${raid.quadrupleCombo ? raid.quadrupleCombo.label + ' primed' : 'none'} · charge ${raid.ultCharge || 0}/${ULTIMATE_CHARGE}\n`
      : 'No raid draft standing. S-tag leader: .guildraid open → .raiddraft open\n') +
    `Override a counter-veto (${COUNTER_OVERRIDE_VOTES} party voices restore): .counteroverride override <id>\nPrime a quadruple (behind a triple, +5%): .counteroverride quadruple <${Object.keys(RAID_ULTIMATES).join('|')}> · unleash: .raiddraft ultimate`,
    ['.counteroverride quadruple trinitynova', '.counterveto']);
}, ['overridecounter', 'quadruplecombo']);

// ── Removal-bond forfeits + whistleblower protection ─────────────────────
cmd('bondforfeit', 'Regent removal-bond forfeits + whistleblower protection', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region;
  const town = (w.mayors[region] ??= { mayor: null, mayorName: null, termAt: 0, election: null, salaryAt: 0 });
  const treasury = (w.treasuries[region] ??= { balance: 0, ledger: [] });
  if (sub === 'forfeit' || sub === 'claim') {
    const removal = town.lastRegentRemoval;
    if (!removal?.bond)
      return R('🏛️👑⚖️💎🔥 No bonded removal appeal stands to forfeit. Bonds: .removalbond bond <stones>');
    if (!town.regent || town.regent === removal.regent)
      return R(`🏛️👑⚖️💎🔥 The ${REGIONS[region].name} seat stands vacant — ${removal.regentName}'s bonded appeal can still reseat them (.regentappeal support). Forfeit lands only when another regent takes the seat.`);
    const forfeit = removalBondForfeit(removal.bond);
    treasury.balance += forfeit;
    treasury.ledger.unshift(`💎🔥 Removal bond forfeited ${fmt(forfeit)} by ${removal.regentName}`);
    const appellant = ctx.peace.db.users[removal.regent];
    if (appellant) { const an = ensureNovel(appellant); an.bondForfeits++; an.fame = Math.max(0, an.fame - 3); }
    // Wave 15 bond-forfeit appeals (.forfeitappeal) answer this.
    town.lastBondForfeit = { regent: removal.regent,
      regentName: removal.regentName, forfeit, appeal: null,
      at: Date.now() };
    town.lastRegentRemoval = null;
    w.chronicle2.unshift(`🏛️👑⚖️💎🔥 Removal bond forfeited in ${REGIONS[region].name}`);
    return R(`🏛️👑⚖️💎🔥 *REMOVAL BOND FORFEITED — ${removal.regentName}'s ${forfeit}-stone appeal bond falls to the ${REGIONS[region].name} treasury* (balance ${fmt(treasury.balance)}): ${town.regentName} holds the seat the appeal staked on, so the stake pays the town (.mayorbudget composes the treasury), appellant fame -3. Reseating would have returned bond +10% (.removalbond); a taken seat returns nothing.`,
      ['.removalbond', '.regentappeal ledger']);
  }
  if (sub === 'withdraw') {
    const removal = town.lastRegentRemoval;
    if (!removal?.appealed || removal.regent !== ctx.from)
      return R('🏛️👑⚖️💎 Only a removed regent with a standing appeal withdraws it. File: .regentappeal appeal');
    const bond = removal.bond || 0;
    const forfeit = Math.ceil(bond / 2);
    if (bond) {
      treasury.balance += forfeit;
      treasury.ledger.unshift(`💎🔥 Withdrawn appeal bond forfeited ${fmt(forfeit)} by ${ctx.u.name}`);
      j.stones += bond - forfeit;
      n.bondForfeits++;
    }
    removal.appealed = false; removal.support = {}; removal.bond = 0;
    return R(`🏛️👑⚖️💎 *REMOVAL APPEAL WITHDRAWN — ${ctx.u.name} stands down*${bond ? `: half the ${bond}-stone bond (${forfeit}) forfeits to the treasury (balance ${fmt(treasury.balance)}), ${bond - forfeit} stones return` : ''}. The removal stands on record; a fresh appeal may file while the seat is vacant: .regentappeal appeal`,
      ['.regentappeal', '.removalbond']);
  }
  if (sub === 'protect' || sub === 'protection') {
    if (town.whistleblowerId !== ctx.from)
      return R(`🏛️👑📖🔔🛡️ Protection shields the town whistleblower${town.whistleblower ? ` (${town.whistleblower})` : ''}. Blow the whistle first: .removalbond whistle`);
    if (whistleProtected(town, ctx.from))
      return R(`🏛️👑📖🔔🛡️ Your whistleblower protection already stands until ${new Date(town.whistleProtection.until).toDateString()} — your recall voice weighs +1 (.regentrecall recall composes it).`);
    town.whistleProtection = { id: ctx.from, name: ctx.u.name,
      until: Date.now() + WHISTLE_PROTECTION_DAYS * DAY };
    n.whistleProtections++; n.fame += 3;
    n.citizen.pts += 5; n.citizen.lifetime += 5;
    w.chronicle2.unshift(`🏛️👑📖🔔🛡️ Whistleblower protected in ${REGIONS[region].name}`);
    return R(`🏛️👑📖🔔🛡️✨ *WHISTLEBLOWER PROTECTION — ${REGIONS[region].name} shields ${ctx.u.name} for ${WHISTLE_PROTECTION_DAYS} days* (until ${new Date(town.whistleProtection.until).toDateString()}), fame +3, citizen pts +5. The regent cannot silence the voice that read the books: your recall vote weighs +1 while protected (.regentrecall recall composes the shield), and the audit still claws home: .regentaudit audit`,
      ['.regentrecall recall', '.regentaudit audit']);
  }
  const removal = town.lastRegentRemoval;
  return R(`🏛️👑⚖️💎🔥📖🔔🛡️ *BOND FORFEITS / WHISTLEBLOWER PROTECTION — ${REGIONS[region].name}* · regent ${town.regent ? `*${town.regentName}*` : 'none'} · treasury ${fmt(treasury.balance)} · forfeits by you ${n.bondForfeits} · protections taken ${n.whistleProtections}\n` +
    (removal?.bond
      ? `⚖️ Bonded appeal: ${removal.regentName} stakes ${removal.bond} stones${town.regent && town.regent !== removal.regent ? ' — seat taken, forfeit it: .bondforfeit forfeit' : ' — seat vacant, citizens decide: .regentappeal support'}\n`
      : 'No bonded removal appeal standing (.removalbond bond).\n') +
    (town.whistleblower
      ? `🔔 Whistleblower ${town.whistleblower}${whistleProtected(town, town.whistleblowerId) ? ` 🛡️ protected until ${new Date(town.whistleProtection.until).toDateString()}` : ' — protection unclaimed: .bondforfeit protect'}\n`
      : '') +
    `Forfeit a taken-seat bond to the treasury: .bondforfeit forfeit · withdraw your appeal (half forfeits): .bondforfeit withdraw\nClaim whistleblower protection (${WHISTLE_PROTECTION_DAYS} days, recall +1): .bondforfeit protect`,
    ['.bondforfeit protect', '.removalbond whistle']);
}, ['appealforfeit', 'whistleprotection']);

// ── Relegation reprieves + dowry interest compounding ────────────────────
cmd('reprieve', 'Stable league relegation reprieves + dowry interest compounding', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const playoff = w.reprievePlayoff;
  const myMount = () => n.offspring.filter(o => o.mount)
    .sort((a, b) => mountRaceSpeed(b, j) - mountRaceSpeed(a, j))[0];
  if (sub === 'join' || sub === 'enter') {
    const mount = myMount();
    if (!mount) return R('🐎⬆️🕊️ No mount in your stable. A mutated beast takes saddle form: .mutlineage mount');
    if (playoff.entries[ctx.from])
      return R(`🐎⬆️🕊️ Already entered in the reprieve playoff (${Object.keys(playoff.entries).length} riders, pool ${playoff.pool} stones). Race it: .reprieve race`);
    const entry = leagueEntryFor(n.leaguePts);
    const division = LEAGUE_DIVISIONS[leagueDivisionFor(n.leaguePts)][1];
    if (j.stones < entry)
      return R(`Reprieve entry escrows ${entry} stones (${division}; you hold ${j.stones}).`);
    j.stones -= entry; playoff.pool += entry;
    playoff.entries[ctx.from] = { name: ctx.u.name, mountName: mount.name,
      division, entry, pts: n.leaguePts, at: Date.now() };
    return R(`🐎⬆️🕊️ *REPRIEVE PLAYOFF ENTRY — ${ctx.u.name} on ${mount.name}* (speed ${mountRaceSpeed(mount, j)}, ${division}, ${n.leaguePts} league pts${n.reprievePending ? `, reprieve pending +${n.reprievePending} pts` : ''}) enters reprieve playoff ${playoff.season} for ${entry} escrowed stones (${Object.keys(playoff.entries).length} riders, pool ${playoff.pool}). A relegated rider winning restores the ${REPRIEVE_PTS} pts relegation took (.leaguedivision composes the division); losing spends the reprieve. Any entrant starts: .reprieve race`,
      ['.reprieve race', '.leaguedivision']);
  }
  if (sub === 'race' || sub === 'run') {
    const ids = Object.keys(playoff.entries).filter(id => ctx.peace.db.users[id]);
    if (ids.length < 2)
      return R(`🐎⬆️🕊️ A reprieve playoff needs two riders (entered ${ids.length}). Riders join: .reprieve join`);
    if (!playoff.entries[ctx.from])
      return R('🐎⬆️🕊️ Only entered riders start the reprieve playoff. Join: .reprieve join');
    const rows = ids.map(id => {
      const u = ctx.peace.db.users[id], uj = ensureJ(u), un = ensureNovel(u);
      const mount = un.offspring.filter(o => o.mount)
        .sort((a, b) => mountRaceSpeed(b, uj) - mountRaceSpeed(a, uj))[0];
      return { id, name: playoff.entries[id].name, mount,
        speed: mount ? Math.round(mountRaceSpeed(mount, uj) * (0.9 + ctx.peace.rng() * 0.2)) : 0 };
    }).sort((a, b) => b.speed - a.speed);
    const winner = rows[0];
    const wn = ensureNovel(ctx.peace.db.users[winner.id]);
    const winnerBefore = LEAGUE_DIVISIONS[leagueDivisionFor(wn.leaguePts)][1];
    const prize = leagueRacePrize(playoff.pool);
    for (const row of rows) {
      const un = ensureNovel(ctx.peace.db.users[row.id]);
      un.leagueRaces++; un.mountRaces++;
      if (row.id !== winner.id && un.reprievePending) un.reprievePending = 0;
    }
    let reprieveNote = '';
    if (wn.reprievePending) {
      wn.leaguePts += wn.reprievePending;
      reprieveNote = ` *REPRIEVED: +${wn.reprievePending} league pts restored* (${winnerBefore} → ${LEAGUE_DIVISIONS[leagueDivisionFor(wn.leaguePts)][1]}, entry now ${leagueEntryFor(wn.leaguePts)} stones — .stableleague join composes the restored division)`;
      wn.reprievePending = 0; wn.reprieves++;
    } else wn.leaguePts += 1;
    wn.leagueWins++; wn.mountRaceWins++; wn.fame += 6;
    ensureJ(ctx.peace.db.users[winner.id]).stones += prize;
    // Wave 15 reprieve bonds (.reprievebond): the winner's bond
    // returns +10%; losers forfeit half into the next pool.
    let bondNote = '', bondForfeits = 0;
    for (const row of rows) {
      const un = ensureNovel(ctx.peace.db.users[row.id]);
      if (!un.reprieveBond) continue;
      if (row.id === winner.id) {
        const back = reprieveBondReturn(un.reprieveBond);
        ensureJ(ctx.peace.db.users[row.id]).stones += back;
        bondNote = ` Reprieve bond ${un.reprieveBond} returns ${back} (+10% — .reprievebond).`;
      } else {
        const lost = Math.ceil(un.reprieveBond / 2);
        bondForfeits += lost;
        ensureJ(ctx.peace.db.users[row.id]).stones += un.reprieveBond - lost;
      }
      un.reprieveBond = 0;
    }
    // Wave 16 reprieve-bond pools (.reprievepool): backers of the
    // winner return +10%; backers of a loser halve into the next
    // pool and take the other half back.
    let poolNote = '';
    w.reprieveBondPools ??= {};
    for (const row of rows) {
      const bondPool = w.reprieveBondPools[row.id];
      if (!bondPool) continue;
      delete w.reprieveBondPools[row.id];
      for (const [backer, amount] of Object.entries(bondPool.contributors)) {
        const bu = ctx.peace.db.users[backer];
        if (!bu) continue;
        ensureJ(bu).stones += row.id === winner.id
          ? reprievePoolReturn(amount) : Math.floor(amount / 2);
      }
      if (row.id === winner.id)
        poolNote = ` Reprieve-bond pool ${bondPool.total} returns +10% to its backers (.reprievepool).`;
      else bondForfeits += bondPool.total
        - Object.values(bondPool.contributors)
          .reduce((sum, amount) => sum + Math.floor(amount / 2), 0);
    }
    if (poolNote) bondNote += poolNote;
    const season = playoff.season;
    playoff.entries = {}; playoff.pool = bondForfeits; playoff.season++;
    w.chronicle2.unshift(`🐎⬆️🕊️ ${winner.name} won reprieve playoff ${season}`);
    return R(`🐎⬆️🕊️🏁 *REPRIEVE PLAYOFF ${season} — ${winner.name}${winner.mount ? `'s ${winner.mount.name}` : ''} takes the course!*\n${rows.map((r, i) => `${i + 1}. ${r.name} — speed ${r.speed}`).join('\n')}\nWinner prize ${prize} stones (90% pool), fame +6.${bondNote}${reprieveNote || ` League pts +1 (${wn.leaguePts}).`} Reprieve playoff ${playoff.season} entries open: .reprieve join`,
      ['.reprieve join', '.playoffrelegation join']);
  }
  if (sub === 'dowry' || sub === 'compound') {
    const mine = w.dowryEscrows[ctx.from];
    const waiting = Object.values(w.dowryEscrows).find(e => e.to === ctx.from);
    const esc = mine || waiting;
    if (!esc)
      return R('🧎💍💰📈 No dowry escrow touches your house to compound. Escrow one: .leagueplayoff dowry escrow <stones>');
    if (esc.compound)
      return R(`🧎💍💰📈 The ${esc.amount}-stone dowry escrow already compounds (accrued ${dowryCompoundInterest(esc.amount, esc.at)} stones, 1%/day compounded cap 15% — release pays it: .leagueplayoff dowry release).`);
    esc.compound = true; n.dowryCompounds++;
    return R(`🧎💍💰📈✨ *DOWRY INTEREST COMPOUNDING — the ${esc.amount}-stone escrow from ${esc.fromHouse} to ${esc.toHouse} now compounds* at 1% a day on the growing sum, capped 15% (accrued ${dowryCompoundInterest(esc.amount, esc.at)} stones vs ${dowryEscrowInterest(esc.amount, esc.at)} simple). Release pays the compounded interest into the dowry total household training reads: .leagueplayoff dowry release`,
      ['.leagueplayoff dowry release', '.mountrace household train']);
  }
  const division = leagueDivisionFor(n.leaguePts);
  return R(`🐎⬆️🕊️🧎💍💰📈 *RELEGATION REPRIEVES / DOWRY COMPOUNDING* — reprieve playoff ${playoff.season} · pool ${playoff.pool} stones · riders ${Object.keys(playoff.entries).length} · your ${n.leaguePts} league pts (*${LEAGUE_DIVISIONS[division][1]}*)${n.reprievePending ? ` · 🕊️ reprieve pending +${n.reprievePending} pts` : ''} · reprieves won ${n.reprieves}\n` +
    (Object.values(playoff.entries).length
      ? Object.values(playoff.entries).map(e => `🐎 ${e.name} on ${e.mountName} (${e.division})`).join('\n') + '\n'
      : 'No riders entered this reprieve playoff.\n') +
    `Enter: .reprieve join · race: .reprieve race (relegated winner restores ${REPRIEVE_PTS} pts)\nCompound a dowry escrow (1%/day compounded, cap 15%): .reprieve dowry compound`,
    ['.reprieve join', '.reprieve dowry compound', '.playoffrelegation']);
}, ['relegationreprieve', 'dowrycompound']);

// ── Royalty-suit appeals + master-course teaching ────────────────────────
cmd('royaltyappeal', 'Patent royalty-suit appeals + master-course teaching', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'appeal' || sub === 'file') {
    const name = ctx.args.slice(1).join(' ').trim();
    const patent = name ? w.patents[name.toLowerCase()]
      : Object.values(w.patents).find(pt => pt.owner === ctx.from
          && Object.keys(pt.royaltySuits || {}).length);
    if (!patent)
      return R('Usage: .royaltyappeal appeal <patent name> — the holder appeals a settled royalty suit. Suits: .royaltysuit suit <patent>');
    if (patent.owner !== ctx.from)
      return R(`☠️📜⚖️↩️ Only the holder (${patent.ownerName}) appeals a royalty suit under *${patent.name}*.`);
    patent.royaltySuitAppeals ??= {};
    const entry = Object.entries(patent.royaltySuits || {})
      .find(([licensee]) => !patent.royaltySuitAppeals[licensee]);
    if (!entry)
      return R(`☠️📜⚖️↩️ No settled royalty suit under *${patent.name}* stands unappealed. Audits and suits: .royaltyaudit · .royaltysuit`);
    const [licensee, damages] = entry;
    // Wave 15 royalty-appeal precedents (.royaltyprecedent): a
    // cited precedent discounts this appeal bond.
    const bond = royaltyAppealBondFor(damages, w, n.royaltyPrecedentCited);
    n.royaltyPrecedentCited = false;
    if (j.stones < bond)
      return R(`Appealing the ${damages}-stone suit bonds ${bond} stones (you hold ${j.stones}).`);
    j.stones -= bond; n.royaltySuitAppeals++;
    const licenseeUser = ctx.peace.db.users[licensee];
    patent.royaltySuitAppeals[licensee] = { licensee,
      licenseeName: licenseeUser?.name || 'licensee', damages,
      bond, votes: {}, at: Date.now() };
    return R(`☠️📜⚖️↩️ *ROYALTY-SUIT APPEAL FILED — ${ctx.u.name} appeals the ${damages}-stone suit under ${patent.name}* (bond ${bond} escrowed). ${ROYALTY_APPEAL_VOTES} eligible voices refunding returns the damages and the bond; upholding forfeits the bond to the licensee: .royaltyappeal vote refund|uphold ${patent.name}`,
      ['.royaltyappeal vote refund ' + patent.name, '.royaltysuit']);
  }
  if (sub === 'vote' || sub === 'judge') {
    const side = (ctx.args[1] || '').toLowerCase();
    const name = ctx.args.slice(2).join(' ').trim();
    const patent = name ? w.patents[name.toLowerCase()]
      : Object.values(w.patents).find(pt =>
          Object.keys(pt.royaltySuitAppeals || {}).length);
    const appealEntry = patent
      ? Object.entries(patent.royaltySuitAppeals || {})[0] : null;
    if (!patent || !appealEntry || !['refund', 'uphold'].includes(side))
      return R('Usage: .royaltyappeal vote refund|uphold <patent name> — the holder appeals first: .royaltyappeal appeal <patent>');
    const [licensee, appeal] = appealEntry;
    if (patent.owner === ctx.from || licensee === ctx.from)
      return R('☠️📜⚖️↩️ Holder and licensee do not judge the royalty appeal. Eligible voices decide.');
    if (!n.immortalSect.id && citizenTier(n.citizen.lifetime) < 1)
      return R('☠️📜⚖️↩️ Royalty appeal voices are native-sect heirs or Resident+ citizens, same as panelists.');
    if (appeal.votes[ctx.from])
      return R(`☠️📜⚖️↩️ Your voice already stands on the *${patent.name}* royalty appeal.`);
    appeal.votes[ctx.from] = side;
    const votes = Object.values(appeal.votes);
    const refunds = votes.filter(v => v === 'refund').length;
    const upholds = votes.filter(v => v === 'uphold').length;
    const holder = ctx.peace.db.users[patent.owner];
    const licenseeUser = ctx.peace.db.users[licensee];
    if (refunds >= ROYALTY_APPEAL_VOTES) {
      delete patent.royaltySuitAppeals[licensee];
      delete patent.royaltySuits[licensee];
      const back = licenseeUser
        ? Math.min(ensureJ(licenseeUser).stones, appeal.damages) : 0;
      if (licenseeUser) ensureJ(licenseeUser).stones -= back;
      if (holder) { ensureJ(holder).stones += appeal.bond + back; ensureNovel(holder).fame += 4; }
      n.fame += 3;
      // Wave 15: the upheld royalty appeal becomes precedent law.
      w.royaltyAppealPrecedents ??= [];
      w.royaltyAppealPrecedents.push({ patent: patent.name,
        holder: patent.owner, holderName: patent.ownerName,
        damages: appeal.damages, at: Date.now() });
      w.chronicle2.unshift(`☠️📜⚖️↩️ Royalty suit under ${patent.name} refunded on appeal`);
      return R(`☠️📜⚖️↩️🏆 *ROYALTY-SUIT APPEAL UPHELD — ${patent.name}*: ${refunds} voices refund the suit; ${patent.ownerName} recovers ${back} stones damages + the ${appeal.bond}-stone bond, fame +4. The audit rebate stands, the double damages fall — compulsory licenses stay royalty-free in the furnace (.antidote brew composes the license).`,
        ['.royaltyaudit', '.patentcompulsory']);
    }
    if (upholds >= ROYALTY_APPEAL_VOTES) {
      delete patent.royaltySuitAppeals[licensee];
      if (licenseeUser) ensureJ(licenseeUser).stones += appeal.bond;
      return R(`☠️📜⚖️↩️ *ROYALTY-SUIT APPEAL REJECTED — ${patent.name}*: ${upholds} voices uphold the suit; the ${appeal.bond}-stone bond forfeits to ${appeal.licenseeName} atop the ${appeal.damages} damages. Holders who pad royalties pay twice, then stake the appeal too.`,
        ['.royaltysuit']);
    }
    return R(`🗳️📜⚖️↩️ Royalty appeal voice recorded (${side}) on *${patent.name}*: ${refunds} refund / ${upholds} uphold. Eligible voices: .royaltyappeal vote refund|uphold ${patent.name}`,
      ['.royaltyappeal vote refund ' + patent.name]);
  }
  if (sub === 'teach' || sub === 'school') {
    const strain = ctx.args.map(a => a.toLowerCase())
      .find(a => POISON_STRAINS[a]);
    const studentId = ctx.mentions[0];
    const student = studentId ? ctx.peace.db.users[studentId] : null;
    if (!strain || !student || studentId === ctx.from)
      return R('Usage: .royaltyappeal teach @student <' + Object.keys(POISON_STRAINS).join('|') + '> — a strain master schools a student variant up a step');
    const variant = POISON_STRAINS[strain];
    if (!n.vaccine.masters?.[strain])
      return R(`💉🧬👑🎓 Only a ${variant[1]} master teaches it. Master the completed course first: .royaltysuit master ${strain}`);
    const sn = ensureNovel(student), sj = ensureJ(student);
    if (!sn.vaccine.level)
      return R(`💉🧬👑🎓 ${student.name} has no vaccine course to school. Vaccinate first: .patentsuit vaccine`);
    sn.vaccine.variants ??= {};
    if ((sn.vaccine.variants[strain] || 0) >= VARIANT_BOOSTER_MAX)
      return R(`💉🧬👑🎓 ${student.name}'s ${variant[1]} variant course already stands complete (${VARIANT_BOOSTER_MAX}/${VARIANT_BOOSTER_MAX}).`);
    if (sj.mats.herbs < MASTER_TEACH_HERBS)
      return R(`Master teaching burns ${MASTER_TEACH_HERBS} of the student's herbs (${student.name} holds ${sj.mats.herbs}).`);
    if (!spendEnergy(j, 10)) return R(`⚡ Need 10 energy to teach (have ${j.energy}).`);
    sj.mats.herbs -= MASTER_TEACH_HERBS;
    j.mats.herbs += MASTER_TEACH_HERBS - 5;
    sn.vaccine.variants[strain] = (sn.vaccine.variants[strain] || 0) + 1;
    sn.impurity = Math.min(150, sn.impurity + 3);
    // Wave 15 teaching lineages (.royaltyprecedent): the student
    // joins the teacher's lineage, one depth deeper.
    sn.vaccine.lineage ??= {};
    sn.vaccine.lineage[strain] = { teacher: ctx.from,
      teacherName: ctx.u.name,
      depth: (n.vaccine.lineage?.[strain]?.depth || 0) + 1,
      at: Date.now() };
    n.masterTeachings++; n.fame += 3;
    const cleansed = noteCleansing(sn);
    w.chronicle2.unshift(`💉🧬👑🎓 ${ctx.u.name} taught ${variant[1]} mastery to ${student.name}`);
    return R(`💉🧬👑🎓✨ *MASTER-COURSE TEACHING — ${ctx.u.name} schools ${student.name} in ${variant[1]}* to variant ${sn.vaccine.variants[strain]}/${VARIANT_BOOSTER_MAX} (student herbs -${MASTER_TEACH_HERBS}, impurity +3; teacher herbs +${MASTER_TEACH_HERBS - 5}, fame +3). Resistance against ${variant[1]}-coated weapons now ${Math.round(poisonResistanceFor(sn, strain) * 100)}% total (.poisoncraft strike composes the taught strain). Mastery that cannot teach is only half a course.${cleansed}`,
      ['.royaltysuit', '.poisoncraft']);
  }
  const patents = Object.values(w.patents);
  return R(`☠️📜⚖️↩️💉🧬👑🎓 *ROYALTY APPEALS / MASTER TEACHING* — suit appeals by you ${n.royaltySuitAppeals} · teachings given ${n.masterTeachings} · your masteries ${Object.keys(n.vaccine.masters || {}).join(', ') || 'none'}\n` +
    (patents.length
      ? patents.map(pt => `📜 ${pt.name} — ${pt.ownerName} · suits settled ${Object.keys(pt.royaltySuits || {}).length}${Object.keys(pt.royaltySuitAppeals || {}).length ? ' · appeal stands — vote: .royaltyappeal vote refund|uphold ' + pt.name : pt.owner === ctx.from && Object.keys(pt.royaltySuits || {}).length ? ' · appeal it: .royaltyappeal appeal ' + pt.name : ''}`).join('\n') + '\n'
      : 'No patents standing. Register one: .poisonpatent patent <name>\n') +
    `Appeal a settled suit (holder, bond = damages): .royaltyappeal appeal <patent> · voices: .royaltyappeal vote refund|uphold <patent>\nTeach a mastered strain (${MASTER_TEACH_HERBS} student herbs): .royaltyappeal teach @student <strain>`,
    ['.royaltyappeal teach', '.royaltysuit']);
}, ['suitappeal', 'masterteach']);

// ── Syndicate split-offs + seat lending ──────────────────────────────────
cmd('syndicatesplit', 'Pet syndicate split-offs + shareholder seat lending', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'split' || sub === 'splitoff') {
    const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[1]));
    if (!lot)
      return R('Usage: .syndicatesplit split <syndicateLot#> — a shareholder splits off with their dividend share as seed pool. Syndicates: .gen10syndicate');
    if (!lot.members[ctx.from])
      return R(`🐾🤝✂️ You hold no seat in syndicate #${lot.id} to split off with. Buy in: .gen10syndicate join ${lot.id}`);
    if (lot.owner === ctx.from)
      return R('🐾🤝✂️ The founding owner does not split off — close the lot: .petsource syndicate close ' + lot.id);
    if (Object.keys(lot.members).length < 3)
      return R(`🐾🤝✂️ Syndicate #${lot.id} holds ${Object.keys(lot.members).length} seats — a split-off needs 3+ so the parent survives.`);
    const seed = syndicateSplitSeed(lot);
    lot.dividendPool = (lot.dividendPool || 0) - seed;
    delete lot.members[ctx.from];
    const reinvested = lot.reinvested?.[ctx.from] || 0;
    if (lot.reinvested) delete lot.reinvested[ctx.from];
    if (lot.seatLoans) delete lot.seatLoans[ctx.from];
    const split = { id: w.seq++, owner: ctx.from, ownerName: ctx.u.name,
      price: lot.price, members: { [ctx.from]: ctx.u.name }, hires: 0,
      gen10: !!lot.gen10, dividendPool: seed,
      reinvested: reinvested ? { [ctx.from]: reinvested } : {},
      stud: { ...lot.stud }, splitFrom: lot.id, at: Date.now() };
    w.studSyndicates.push(split);
    n.syndicateSplits++; n.fame += 5;
    w.chronicle2.unshift(`🐾🤝✂️ ${ctx.u.name} split off syndicate #${split.id} from #${lot.id}`);
    return R(`🐾🤝✂️✨ *SYNDICATE SPLIT-OFF — ${ctx.u.name} leaves syndicate #${lot.id} and founds #${split.id} on the same ${lot.stud.name} blood!* Seed dividend pool ${seed} stones (your share of the parent pool, left ${lot.dividendPool}), hire price ${split.price}, weight ×${syndicateWeightFor(split, ctx.from)} carried over. Both syndicates now split their own hires (.gen10syndicate hire composes each seat list), fame +5. One circle becomes two.`,
      ['.gen10syndicate', '.syndicatemerger']);
  }
  if (sub === 'lend' || sub === 'loan') {
    const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[1]));
    const borrowerId = ctx.mentions[0];
    const borrower = borrowerId ? ctx.peace.db.users[borrowerId] : null;
    if (!lot || !borrower || borrowerId === ctx.from)
      return R('Usage: .syndicatesplit lend <syndicateLot#> @borrower — lend your seat\'s next hire split to a non-member');
    if (!lot.members[ctx.from])
      return R(`🐾🤝🪑 You hold no seat in syndicate #${lot.id} to lend. Buy in: .gen10syndicate join ${lot.id}`);
    if (lot.members[borrowerId])
      return R(`🐾🤝🪑 ${borrower.name} already holds a seat in syndicate #${lot.id} — lending pays a non-member.`);
    lot.seatLoans ??= {};
    if (lot.seatLoans[ctx.from])
      return R(`🐾🤝🪑 Your seat in syndicate #${lot.id} already stands lent to ${lot.seatLoans[ctx.from].borrowerName} for the next hire.`);
    lot.seatLoans[ctx.from] = { borrower: borrowerId,
      borrowerName: borrower.name, at: Date.now() };
    n.seatLoans++; n.fame += 2;
    return R(`🐾🤝🪑✨ *SEAT LENT — ${ctx.u.name} lends their syndicate #${lot.id} seat (${lot.stud.name}, weight ×${syndicateWeightFor(lot, ctx.from)}) to ${borrower.name} for the next hire.* That hire's split for your seat pays ${borrower.name} whole, then the seat returns (both syndicate hire paths compose the loan), fame +2. Buyers: .gen10syndicate hire ${lot.id}`,
      ['.gen10syndicate hire ' + lot.id, '.gen10syndicate']);
  }
  const lots = w.studSyndicates.filter(l => l.members[ctx.from]);
  return R(`🐾🤝✂️🪑 *SYNDICATE SPLIT-OFFS / SEAT LENDING* — splits by you ${n.syndicateSplits} · seats lent ${n.seatLoans} · shares held ${n.syndicateShares}\n` +
    (lots.length
      ? lots.map(l => `#${l.id} ${l.stud.name} · ${Object.keys(l.members).length} shareholders · pool ${l.dividendPool || 0} · your split seed ${syndicateSplitSeed(l)}${l.seatLoans?.[ctx.from] ? ` · 🪑 seat lent to ${l.seatLoans[ctx.from].borrowerName}` : ''}${l.splitFrom ? ` · split from #${l.splitFrom}` : ''}`).join('\n') + '\n'
      : 'You hold no syndicate seat. Pool blood: .gen10syndicate\n') +
    `Split off with your dividend share (3+ seats): .syndicatesplit split <lot>\nLend your seat's next hire split: .syndicatesplit lend <lot> @borrower`,
    ['.syndicatesplit split', '.gen10syndicate']);
}, ['splitoff', 'seatlending']);

// ── Capstone synergy tiers + dividend reinvestment ───────────────────────
cmd('synergytier', 'Hunter guild hall capstone synergy tiers + dividend reinvestment', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const hall = w.hunterHall;
  hall.upgrades ??= {};
  const pool = w.underwritingPool;
  if (sub === 'tier' || sub === 'activate' || sub === 'wake') {
    if (!n.hunterGuild) return R('🎯🏛️👑🎼⬆️ Synergy tiers are guild work. Join: .hunterguild join');
    const count = capstoneCount(hall);
    if (!hall.capstoneSynergy)
      return R(`🎯🏛️👑🎼⬆️ Wake the tier-1 synergy first (${CAPSTONE_SYNERGY_FACILITIES} capstones): .capstonesynergy synergy`);
    if ((hall.capstoneSynergyTier || 1) >= 2)
      return R(`🎯🏛️👑🎼⬆️ The capstone synergy already sings at tier 2 (${count} tier-3 facilities, +10% claim bond bonus — .vendettaboard claim composes it).`);
    if (count < CAPSTONE_SYNERGY_TIER2_FACILITIES)
      return R(`🎯🏛️👑🎼⬆️ Synergy tier 2 needs all ${CAPSTONE_SYNERGY_TIER2_FACILITIES} facilities crowned (hall wears ${count}). Crown the last: .hallcapstone capstone <id>`);
    hall.capstoneSynergyTier = 2;
    n.synergyTiers++; n.hunterPts += 6; w.hunterGuild.pts += 6;
    w.chronicle2.unshift('🎯🏛️👑🎼⬆️ Guild hall capstone synergy reached tier 2');
    return R(`🎯🏛️👑🎼⬆️✨ *CAPSTONE SYNERGY TIER 2 — all ${count} tier-3 facilities sing as one in the Lv${hall.level} guild hall!* Claimed hunts now bank +10% bond bonus (was +5% — .vendettaboard claim composes the tier). Hunter standing +6. The hall is a chord, not rooms.`,
      ['.hallcapstone', '.capstonesynergy']);
  }
  if (sub === 'reinvest' || sub === 'compound') {
    if (!n.hunterGuild) return R('🎯🛡️💎↩️ Dividend reinvestment is guild work. Join: .hunterguild join');
    const stake = pool.contributors?.[ctx.from] || 0;
    if (!stake)
      return R('🎯🛡️💎↩️ Only pool contributors reinvest dividends. Fund the pool: .hallpool pool contribute <stones>');
    const filed = pool.solvencyReport;
    if (!filed || filed.grade !== 'sound')
      return R(`🎯🛡️💎↩️ Reinvestment pays from a SOUND filed solvency report (filed: ${filed ? `${filed.grade} ${filed.ratio}` : 'none'}). Fund and file: .hallcapstone solvency file`);
    pool.dividendClaims ??= {};
    if (pool.dividendClaims[ctx.from] === filed.at)
      return R('🎯🛡️💎↩️ Your dividend on this solvency report already settled. A fresh sound report opens the next: .hallcapstone solvency file');
    const totalStake = Object.values(pool.contributors).reduce((a, b) => a + b, 0);
    const baseDividend = poolSolvencyDividend(pool, w.bounties, stake, totalStake);
    // Wave 15 reinvestment yields (.synergyresonance): a prior
    // reinvestment yields +10% more stake on this fold-back.
    const yieldBonus = reinvestmentYield(baseDividend,
      pool.reinvestedBy?.[ctx.from] || 0,
      !!pool.yieldCompoundBy?.[ctx.from]);
    const dividend = baseDividend + yieldBonus;
    if (dividend < 1)
      return R(`🎯🛡️💎↩️ The pool surplus pays no dividend yet (pool ${pool.balance}, cover ${poolSolvencyObligations(w.bounties)}).`);
    pool.dividendClaims[ctx.from] = filed.at;
    pool.contributors[ctx.from] = stake + dividend;
    pool.reinvestedBy ??= {};
    pool.reinvestedBy[ctx.from] = (pool.reinvestedBy[ctx.from] || 0) + 1;
    if (yieldBonus) n.reinvestmentYields += yieldBonus;
    n.solvencyReinvested++; n.hunterPts += 2; w.hunterGuild.pts += 2;
    w.chronicle2.unshift(`🎯🛡️💎↩️ ${ctx.u.name} reinvested a solvency dividend`);
    return R(`🎯🛡️💎↩️✨ *DIVIDEND REINVESTED — ${ctx.u.name} folds a ${dividend}-stone solvency dividend back into the pool* instead of drawing it: stake ${stake} → ${pool.contributors[ctx.from]} (pool stays ${pool.balance}, ratio ${poolSolvencyRatio(pool, w.bounties)}). The next sound report's dividend share deepens with the stake (.capstonesynergy dividend composes it), standing +2.`,
      ['.hallpool', '.capstonesynergy dividend']);
  }
  const ratio = poolSolvencyRatio(pool, w.bounties);
  return R(`🎯🏛️👑🎼⬆️🛡️💎↩️ *SYNERGY TIERS / DIVIDEND REINVESTMENT* — hall Lv${hall.level}/5 · capstones ${capstoneCount(hall)}/${Object.keys(HALL_UPGRADES).length} · synergy ${hall.capstoneSynergy ? `tier ${hall.capstoneSynergyTier || 1} (+${Math.round(capstoneSynergyRate(hall) * 100)}% claim bond bonus)` : 'silent (.capstonesynergy synergy)'} · pool ${pool.balance} stones · solvency ${ratio} (${poolSolvencyGrade(ratio)}) · your stake ${pool.contributors?.[ctx.from] || 0} · tiers woken ${n.synergyTiers} · dividends reinvested ${n.solvencyReinvested}\n` +
    `Raise the synergy to tier 2 (all ${CAPSTONE_SYNERGY_TIER2_FACILITIES} capstones, +10%): .synergytier tier\nReinvest a solvency dividend into stake: .synergytier reinvest`,
    ['.synergytier tier', '.synergytier reinvest', '.capstonesynergy']);
}, ['capstonetier', 'solvencyreinvest']);

// ── Renewal-ratification sunsets + panel-appeal precedents ───────────────
cmd('renewalsunset', 'Heir-war renewal-ratification sunsets + auth panel-appeal precedents', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'sunset' || sub === 'invoke') {
    const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
    if (!treaty)
      return R('👑🌑🕊️🔄📜🌇 No live treaty to sunset a renewal of. Propose, sign, renew and ratify peace first: .heirpact treaty propose → .treatyrenewal renew → .renewalratify ratify');
    if (!treaty.renewalRatified)
      return R('👑🌑🕊️🔄📜🌇 This peace carries no ratified renewal to sunset. Ratify the renewal first: .renewalratify ratify · plain sunsets: .treatysunset sunset');
    if (!n.heirFaction)
      return R('👑🌑🕊️🔄📜🌇 Renewal sunsets are succession-camp business. Join: .heirfaction join true|rival');
    treaty.renewalSunsetVotes ??= {};
    if (treaty.renewalSunsetVotes[n.heirFaction])
      return R(`👑🌑🕊️🔄📜🌇 The ${HEIR_FACTIONS[n.heirFaction][1]} already invoked the renewal sunset. The other camp seals it: .renewalsunset sunset`);
    treaty.renewalSunsetVotes[n.heirFaction] = { by: ctx.from, name: ctx.u.name, at: Date.now() };
    const camps = Object.keys(treaty.renewalSunsetVotes);
    if (camps.length < 2)
      return R(`👑🌑🕊️🔄📜🌇🗳️ *RENEWAL SUNSET INVOKED BY THE ${HEIR_FACTIONS[n.heirFaction][1].toUpperCase()} — ${ctx.u.name} moves to unwind the ratified renewal* (1/2 camps). The ${HEIR_FACTIONS[n.heirFaction === 'true' ? 'rival' : 'true'][1]} answers to sunset it: .renewalsunset sunset`,
        ['.renewalsunset sunset', '.renewalratify']);
    const extension = (TREATY_RENEWAL_DAYS + TREATY_RENEWAL_RATIFY_DAYS) * DAY;
    treaty.until = Math.max(Date.now() + DAY, treaty.until - extension);
    treaty.renewalRatified = false;
    // Wave 15 renewal-sunset appeals (.sunsetappeal) answer this.
    treaty.lastRenewalSunset = { extension, at: Date.now() };
    const sunsetVotes = treaty.renewalSunsetVotes;
    treaty.renewalSunsetVotes = {};
    for (const camp of camps) {
      const voter = ctx.peace.db.users[sunsetVotes[camp]?.by];
      if (voter) { const vn = ensureNovel(voter); vn.renewalSunsets++; vn.fame += 3; }
    }
    w.chronicle2.unshift('👑🌑🕊️🔄📜🌇 Heir-war treaty renewal sunset by both camps');
    return R(`👑🌑🕊️🔄📜🌇✨ *RENEWAL SUNSET — both camps unwind the ratified renewal!* ${treaty.trueName} × ${treaty.rivalName} now holds until ${new Date(treaty.until).toDateString()} (the renewal extension falls away), breaches fine ${treatyFinePts(treaty)} camp pts again (.treatylaw enforce composes the softened fine), invokers fame +3. The base peace stands; its ratified crown sets.`,
      ['.heirpact', '.treatysunset sunset']);
  }
  if (sub === 'precedent' || sub === 'cite') {
    const action = (ctx.args[1] || '').toLowerCase();
    if (action === 'cite' || sub === 'cite') {
      if (!w.authPanelPrecedents.length)
        return R('🕊️🔏⚖️↩️📜 No panel-appeal precedent stands to cite. An upheld panel appeal writes one: .renewalratify auth appeal');
      if (!w.authPanelRejections[ctx.from])
        return R('🕊️🔏⚖️↩️📜 Precedent citation discounts a rejected candidate\'s panel appeal bond. Stand a panel first: .treatyrenewal auth panel');
      // Wave 15 panel-precedent royalties (.sunsetappeal): citing
      // panel law pays its candidate a royalty into their pool.
      if (j.stones < PANEL_PRECEDENT_ROYALTY)
        return R(`Citing panel precedent pays a ${PANEL_PRECEDENT_ROYALTY}-stone royalty to its candidate (you hold ${j.stones}).`);
      j.stones -= PANEL_PRECEDENT_ROYALTY;
      const latest = w.authPanelPrecedents.at(-1);
      // Wave 16 panel-royalty compounding (.sunsetprecedent): a
      // compound-marked pool grows 10% on citation.
      latest.royaltyPool = (latest.royaltyPool || 0)
        + PANEL_PRECEDENT_ROYALTY
        + (latest.royaltyCompound
            ? panelRoyaltyCompound(latest.royaltyPool || 0) : 0);
      n.authPrecedentCited = true; n.panelPrecedents++; n.fame += 2;
      const bond = authPanelAppealBondFor(w, true);
      return R(`🕊️🔏⚖️↩️📜✨ *PANEL-APPEAL PRECEDENT CITED — ${ctx.u.name} cites ${w.authPanelPrecedents.length} upheld panel appeal${w.authPanelPrecedents.length === 1 ? '' : 's'}* (latest ${w.authPanelPrecedents.at(-1).candidateName}). Your panel appeal bond falls to ${bond} stones (.renewalratify auth appeal composes the citation), fame +2. Those who won the appeal road pave it.`,
        ['.renewalratify auth appeal', '.treatyrenewal auth panel']);
    }
    return R(`🕊️🔏⚖️↩️📜 *PANEL-APPEAL PRECEDENTS* — ${w.authPanelPrecedents.length} on record · cited by you ${n.panelPrecedents} · cited appeal bond ${authPanelAppealBondFor(w, true)} stones (uncited ${AUTH_PANEL_APPEAL_BOND})\n` +
      (w.authPanelPrecedents.length
        ? w.authPanelPrecedents.map(x => `📜 ${x.candidateName} won the ${AUTH_RANKS[x.next][1]} panel appeal`).join('\n') + '\n'
        : 'No precedent yet — an upheld panel appeal writes one (.renewalratify auth appeal).\n') +
      `Cite precedent (rejected candidates, bond -${AUTH_PANEL_PRECEDENT_DISCOUNT} each): .renewalsunset precedent cite`,
      ['.renewalsunset precedent cite', '.renewalratify auth appeal']);
  }
  const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
  return R(`👑🌑🕊️🔄📜🌇🔏⚖️↩️ *RENEWAL SUNSETS / PANEL PRECEDENTS* — camp ${n.heirFaction ? HEIR_FACTIONS[n.heirFaction][1] : 'none (.heirfaction join true|rival)'} · renewal sunsets by you ${n.renewalSunsets} · panel precedents ${w.authPanelPrecedents.length} (cited ${n.panelPrecedents})\n` +
    (treaty
      ? `🕊️ Treaty ${treaty.trueName} × ${treaty.rivalName} until ${new Date(treaty.until).toDateString()} — renewals ${treaty.renewals || 0}${treaty.renewalRatified ? ' 📜 renewal RATIFIED — sunset it: .renewalsunset sunset' : ' · renewal unratified'}; breach fine ${treatyFinePts(treaty)} pts\n`
      : 'No treaty live. Propose peace: .heirpact treaty propose\n') +
    `Sunset the ratified renewal (both camps): .renewalsunset sunset · cite panel precedent: .renewalsunset precedent cite`,
    ['.renewalsunset sunset', '.renewalsunset precedent cite', '.renewalratify']);
}, ['ratificationsunset', 'panelprecedent']);


// ── Wave 15: forgery precedents, dissent precedents, override ───────
// locks, forfeit appeals, reprieve bonds, royalty precedents,
// split reunions, synergy resonance, sunset appeals.
// Forgery-appeal precedents + buyout counter-bids, dissent-appeal
// precedents + royalty-pool compounding, counter-override locks +
// ultimate combo chains, bond-forfeit appeals + whistleblower
// stipends, reprieve bonds + dowry compound tiers, royalty-appeal
// precedents + master teaching lineages, split-off reunions +
// seat-lending fees, synergy resonance + reinvestment yields,
// renewal-sunset appeals + panel-precedent royalties. All composed
// into wave 1–14 state: cited precedents discount appeal bonds,
// counter-bids lift buyouts, compounding pools grow on citation,
// locked curses pick/seal past vetoes, chains ride ultimates,
// forfeit refunds leave treasuries, stipends pay the protected,
// reprieve bonds settle in the race, tier-2 dowries release
// deeper, lineages resist, reunions split hires whole, lending
// fees skim to lenders, resonance fattens claim bonds, yields
// deepen dividends, sunset appeals restore fines, panel royalties
// pay candidates. VIP dormant, gear combat-only (races/raids/
// duels grade the body), body levels.

// ── Forgery-appeal precedents + buyout counter-bids ──────────────────────
cmd('forgeryprecedent', 'Provenance forgery-appeal precedents + reserve buyout counter-bids', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'cite' || sub === 'precedent') {
    if (!w.forgeryAppealPrecedents.length)
      return R('👑🏺⚖️↩️📜 No forgery-appeal precedent stands to cite. An upheld forgery appeal writes one: .forgeryappeal appeal <piece>');
    if (!Object.keys(w.forgeryVerdicts).some(k => k.startsWith(ctx.from + ':')))
      return R('👑🏺⚖️↩️📜 Precedent citation discounts a struck holder\'s forgery appeal bond. A proven forgery verdict must stand against you first: .provenancetrial');
    // Wave 16 forgery-precedent royalties (.forgeryroyalty):
    // citing forgery law pays its holder a royalty.
    if (j.stones < FORGERY_PRECEDENT_ROYALTY)
      return R(`Citing forgery precedent pays a ${FORGERY_PRECEDENT_ROYALTY}-stone royalty to its holder (you hold ${j.stones}).`);
    j.stones -= FORGERY_PRECEDENT_ROYALTY;
    const latestForgery = w.forgeryAppealPrecedents.at(-1);
    latestForgery.royaltyPool = (latestForgery.royaltyPool || 0)
      + FORGERY_PRECEDENT_ROYALTY;
    n.forgeryPrecedentCited = true; n.forgeryPrecedents++; n.fame += 2;
    const bond = forgeryAppealBondFor(w, true);
    return R(`👑🏺⚖️↩️📜✨ *FORGERY-APPEAL PRECEDENT CITED — ${ctx.u.name} cites ${w.forgeryAppealPrecedents.length} upheld forgery appeal${w.forgeryAppealPrecedents.length === 1 ? '' : 's'}* (latest ${w.forgeryAppealPrecedents.at(-1).holderName}'s ${REGALIA[w.forgeryAppealPrecedents.at(-1).piece][1]}). Your forgery appeal bond falls to ${bond} stones (.forgeryappeal appeal composes the citation), fame +2. Restored chains pave the road back.`,
      ['.forgeryappeal appeal', '.provenancetrial']);
  }
  if (sub === 'counterbid' || sub === 'counter') {
    const lot = w.relicSetAuctions.find(x => x.id === parseInt(ctx.args[1]));
    const amount = parseInt(ctx.args[2]);
    if (!lot || !amount)
      return R('Usage: .forgeryprecedent counterbid <lot#> <stones> — outbid the buyout price on a reserve lot. Lots: .forgeryappeal');
    if (!lot.reserve)
      return R(`👑🏺🔨↩️ Set escrow #${lot.id} carries no reserve — counter-bids answer reserve buyouts. Bid/close: .relicprovenance set bid|close ${lot.id}`);
    if (lot.seller === ctx.from) return R('👑🏺🔨↩️ No counter-bidding your own set.');
    const floor = lot.counterBid ? Math.ceil(lot.counterBid * 1.1)
      : counterBidFloor(lot);
    if (amount < floor)
      return R(`👑🏺🔨↩️ A counter-bid must clear the buyout road: at least ${floor} stones on lot #${lot.id} (buyout now ${reserveBuyoutPrice(lot)} — .forgeryappeal buyout ${lot.id}).`);
    const credit = lot.counterBidder === ctx.from ? lot.counterBid : 0;
    if (j.stones < amount - credit)
      return R(`The counter-bid escrows ${amount} stones${credit ? ` (your ${credit} standing counter-bid credited)` : ''} (you hold ${j.stones}).`);
    if (lot.counterBidder && lot.counterBidder !== ctx.from) {
      const prev = ctx.peace.db.users[lot.counterBidder];
      if (prev) ensureJ(prev).stones += lot.counterBid;
    }
    j.stones -= amount - credit;
    lot.counterBid = amount; lot.counterBidder = ctx.from;
    lot.counterBidderName = ctx.u.name;
    n.buyoutCounterBids++; n.fame += 3;
    w.chronicle2.unshift(`👑🏺🔨↩️ ${ctx.u.name} counter-bid a reserve buyout`);
    return R(`👑🏺🔨↩️✨ *BUYOUT COUNTER-BID — ${ctx.u.name} stakes ${amount} stones against the buyout of reserve lot #${lot.id}* (${lot.pieces.map(id => REGALIA[id][1]).join(' · ')}). The buyout price lifts to ${reserveBuyoutPrice(lot)} stones (.forgeryappeal buyout composes the counter-bid; a buyout refunds you whole), fame +3. Cheap buyouts die here.`,
      ['.forgeryappeal buyout ' + lot.id, '.forgeryappeal']);
  }
  return R(`👑🏺⚖️↩️📜🔨 *FORGERY PRECEDENTS / COUNTER-BIDS* — precedents on record ${w.forgeryAppealPrecedents.length} · cited by you ${n.forgeryPrecedents} · cited appeal bond ${forgeryAppealBondFor(w, true)} (uncited ${FORGERY_APPEAL_BOND}) · counter-bids by you ${n.buyoutCounterBids}\n` +
    (w.forgeryAppealPrecedents.length
      ? w.forgeryAppealPrecedents.map(x => `📜 ${x.holderName}'s ${REGALIA[x.piece][1]} provenance restored on appeal`).join('\n') + '\n'
      : 'No precedent yet — an upheld forgery appeal writes one (.forgeryappeal appeal).\n') +
    (w.relicSetAuctions.filter(l => l.reserve).length
      ? w.relicSetAuctions.filter(l => l.reserve).map(l => `🔨 Reserve lot #${l.id} · buyout ${reserveBuyoutPrice(l)}${l.counterBid ? ` · counter-bid ${l.counterBid} by ${l.counterBidderName}` : ''} — counter-bid: .forgeryprecedent counterbid ${l.id} <stones>`).join('\n') + '\n'
      : '') +
    `Cite precedent (struck holders, bond -${FORGERY_PRECEDENT_DISCOUNT} each): .forgeryprecedent cite · counter-bid a buyout: .forgeryprecedent counterbid <lot> <stones>`,
    ['.forgeryprecedent cite', '.forgeryappeal']);
}, ['appealprecedent', 'counterbid']);

// ── Dissent-appeal precedents + royalty-pool compounding ─────────────────
cmd('dissentprecedent', 'Precedent dissent-appeal precedents + royalty-pool compounding', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'cite' || sub === 'precedent') {
    if (!w.dissentAppealPrecedents.length)
      return R('👑⚖️📜↩️📜 No dissent-appeal precedent stands to cite. A restored dissent writes one: .dissentappeal appeal <lot>');
    const overruled = Object.values(w.arbitrationRulings)
      .some(r => r.dissent?.overruled && r.dissent.by === ctx.from);
    if (!overruled)
      return R('👑⚖️📜↩️📜 Precedent citation discounts an overruled dissenter\'s appeal bond. Your dissent must stand overruled first: .dissentoverrule');
    // Wave 16 dissent-precedent royalties (.dissentroyalty).
    if (j.stones < DISSENT_PRECEDENT_ROYALTY)
      return R(`Citing dissent precedent pays a ${DISSENT_PRECEDENT_ROYALTY}-stone royalty to its dissenter (you hold ${j.stones}).`);
    j.stones -= DISSENT_PRECEDENT_ROYALTY;
    const latestDissent = w.dissentAppealPrecedents.at(-1);
    latestDissent.royaltyPool = (latestDissent.royaltyPool || 0)
      + DISSENT_PRECEDENT_ROYALTY;
    n.dissentPrecedentCited = true; n.dissentPrecedents++; n.fame += 2;
    const bond = dissentAppealBondFor(w, true);
    return R(`👑⚖️📜↩️📜✨ *DISSENT-APPEAL PRECEDENT CITED — ${ctx.u.name} cites ${w.dissentAppealPrecedents.length} restored dissent${w.dissentAppealPrecedents.length === 1 ? '' : 's'}* (latest lot #${w.dissentAppealPrecedents.at(-1).lot}). Your dissent appeal bond falls to ${bond} stones (.dissentappeal appeal composes the citation), fame +2. Minorities that won once argue cheaper forever.`,
      ['.dissentappeal appeal', '.dissentoverrule']);
  }
  if (sub === 'compound' || sub === 'grow') {
    const lotId = parseInt(ctx.args[1]);
    const precedent = w.precedents.find(x => x.chained
      && (x.appellant === ctx.from || x.appellantName === ctx.u.name)
      && (!lotId || x.lot === lotId));
    if (!precedent)
      return R('Usage: .dissentprecedent compound [lot#] — the chain appellant marks their royalty pool compounding. Pools: .dissentappeal');
    if (precedent.royaltyCompound)
      return R(`👑⚖️⛓️💎📈 Your lot #${precedent.lot} royalty pool (${precedent.royaltyPool || 0} stones) already compounds — each citation grows it 10% on top of the royalty (.dissentoverrule cite composes the growth). Claim: .dissentappeal royalty ${precedent.lot}`);
    precedent.royaltyCompound = true;
    n.royaltyCompounds++; n.fame += 2;
    return R(`👑⚖️⛓️💎📈✨ *ROYALTY-POOL COMPOUNDING — ${ctx.u.name}'s lot #${precedent.lot} chain pool (${precedent.royaltyPool || 0} stones) now compounds*: every citation pays the ${CHAIN_CITATION_ROYALTY}-stone royalty plus 10% growth on the standing pool (.dissentoverrule cite composes it), fame +2. Law left unclaimed earns interest. Claim: .dissentappeal royalty ${precedent.lot}`,
      ['.dissentoverrule cite ' + precedent.lot, '.dissentappeal royalty']);
  }
  const pools = w.precedents.filter(x => (x.royaltyPool || 0) > 0);
  return R(`👑⚖️📜↩️⛓️💎📈 *DISSENT PRECEDENTS / POOL COMPOUNDING* — precedents on record ${w.dissentAppealPrecedents.length} · cited by you ${n.dissentPrecedents} · cited appeal bond ${dissentAppealBondFor(w, true)} (uncited ${DISSENT_APPEAL_BOND}) · pools compounded by you ${n.royaltyCompounds}\n` +
    (pools.length
      ? pools.map(x => `⛓️ Chain law lot #${x.lot} pool ${x.royaltyPool} for ${x.appellantName}${x.royaltyCompound ? ' 📈 compounding (+10% a citation)' : ' — appellant compounds: .dissentprecedent compound ' + x.lot}`).join('\n') + '\n'
      : 'No royalty pool standing. Citations fill them: .dissentoverrule cite <lot>\n') +
    `Cite precedent (overruled dissenters, bond -${DISSENT_PRECEDENT_DISCOUNT} each): .dissentprecedent cite · compound your pool: .dissentprecedent compound [lot]`,
    ['.dissentprecedent cite', '.dissentappeal']);
}, ['dissentlaw', 'poolcompound']);

// ── Counter-override locks + ultimate combo chains ───────────────────────
cmd('overridelock', 'Raid counter-override locks + ultimate combo chains', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const raid = w.guildRaid;
  if (sub === 'lock' || sub === 'seal') {
    if (!raid) return R('🏷️🌕↩️🔒 No raid open. S-tag leader: .guildraid open, then draft: .raiddraft open');
    if (!raid.draft || raid.draft.sealed)
      return R('🏷️🌕↩️🔒 Override locks land in the curse pick phase — after .raiddraft open, before the leader seals a curse.');
    if (raid.party[ctx.from] === undefined) return R('🏷️🌕↩️🔒 Only party members lock curses. Join: .guildraid join');
    const id = (ctx.args[1] || '').toLowerCase(), curse = RAID_CURSES[id];
    if (!curse) return R('Usage: .overridelock lock <' + Object.keys(RAID_CURSES).join('|') + '> — lock a counter-override-restored curse past vetoes');
    if (!(raid.overriddenCurses || []).includes(id)
      || (raid.vetoedCurses || []).includes(id))
      return R(`🏷️🌕↩️🔒 The ${curse[1]} does not stand restored by override law — locks seal a restored curse. Veto/override road: .curseveto · .curseoverride · .counterveto · .counteroverride`);
    raid.lockedCurses ??= [];
    if (raid.lockedCurses.includes(id))
      return R(`🏷️🌕↩️🔒 The ${curse[1]} already stands locked — no veto or counter-veto strikes it. Pick/seal it: .cursefusion pick ${id} · .raiddraft curse ${id}`);
    raid.overrideLockVotes ??= {};
    raid.overrideLockVotes[id] ??= {};
    if (raid.overrideLockVotes[id][ctx.from])
      return R(`🏷️🌕↩️🔒 Your lock voice already stands on the ${curse[1]} (${Object.keys(raid.overrideLockVotes[id]).length}/${OVERRIDE_LOCK_VOTES}).`);
    raid.overrideLockVotes[id][ctx.from] = ctx.u.name;
    const votes = Object.keys(raid.overrideLockVotes[id]).length;
    if (votes < OVERRIDE_LOCK_VOTES)
      return R(`🗳️🌕↩️🔒 *OVERRIDE-LOCK VOICE — ${ctx.u.name} moves to lock the restored ${curse[1]}* (${votes}/${OVERRIDE_LOCK_VOTES}). One more party member seals it past vetoes: .overridelock lock ${id}`,
        ['.overridelock lock ' + id, '.counteroverride']);
    raid.lockedCurses.push(id);
    delete raid.overrideLockVotes[id];
    n.overrideLocks++; n.fame += 2;
    w.chronicle2.unshift(`🏷️🌕↩️🔒 Override lock: the ${curse[1]} sealed past vetoes`);
    return R(`🏷️🌕↩️🔒✨ *COUNTER-OVERRIDE LOCKED — the ${curse[1]} is sealed past vetoes!* ${OVERRIDE_LOCK_VOTES} party voices locked the restored curse: no veto (.curseveto) or counter-veto (.counterveto) strikes it now — it picks (.cursefusion pick ${id}) and seals (.raiddraft curse ${id}) freely, locker fame +2. The argument ends; the curse stands.`,
      ['.cursefusion pick ' + id, '.raiddraft']);
  }
  if (sub === 'chain' || sub === 'chains') {
    if (!raid) return R('🏷️🌟⛓️ No raid open. S-tag leader: .guildraid open');
    const chain = raid.comboChain || 0;
    return R(`🏷️🌟⛓️ *ULTIMATE COMBO CHAIN — ${chain} link${chain === 1 ? '' : 's'} standing* (+${Math.min(15, chain * 3)}% on the next ultimate — .raiddraft ultimate composes the chain). Prime a combo behind the charge (.curseoverride combo · .counterveto triple · .counteroverride quadruple) and unleash to extend it; a plain ultimate ends the chain. Chains ridden by you: ${n.comboChains}.`,
      ['.raiddraft ultimate', '.curseoverride combo']);
  }
  return R(`🏷️🌕↩️🔒🌟⛓️ *OVERRIDE LOCKS / COMBO CHAINS* — locks by you ${n.overrideLocks} · chains ridden ${n.comboChains}\n` +
    (raid?.draft
      ? `Draft: vetoed ${(raid.vetoedCurses || []).join(', ') || 'none'} · restored ${(raid.overriddenCurses || []).join(', ') || 'none'} · 🔒 locked ${(raid.lockedCurses || []).join(', ') || 'none'} · combo chain ${raid.comboChain || 0} link(s) · charge ${raid.ultCharge || 0}/${ULTIMATE_CHARGE}\n`
      : 'No raid draft standing. S-tag leader: .guildraid open → .raiddraft open\n') +
    `Lock a restored curse (${OVERRIDE_LOCK_VOTES} party voices, past vetoes): .overridelock lock <id> · chain standing: .overridelock chain · unleash: .raiddraft ultimate`,
    ['.overridelock chain', '.counteroverride']);
}, ['curselock', 'combochain']);

// ── Bond-forfeit appeals + whistleblower stipends ────────────────────────
cmd('forfeitappeal', 'Regent bond-forfeit appeals + whistleblower stipends', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region;
  const town = (w.mayors[region] ??= { mayor: null, mayorName: null, termAt: 0, election: null, salaryAt: 0 });
  const treasury = (w.treasuries[region] ??= { balance: 0, ledger: [] });
  if (sub === 'appeal' || sub === 'file') {
    const record = town.lastBondForfeit;
    if (!record)
      return R('🏛️👑⚖️💎🔥↩️ No forfeited removal bond stands to appeal. Forfeits: .bondforfeit forfeit');
    if (record.regent !== ctx.from)
      return R(`🏛️👑⚖️💎🔥↩️ Only the forfeited regent (${record.regentName}) appeals the forfeit.`);
    if (record.appeal)
      return R(`🏛️👑⚖️💎🔥↩️ Your forfeit appeal already stands. Citizens decide: .forfeitappeal vote refund|uphold`);
    // Wave 16 forfeit-appeal precedents (.forfeitprecedent): a
    // cited precedent raises the refund share on this appeal.
    record.appeal = { votes: {}, at: Date.now(),
      cited: !!n.forfeitPrecedentCited };
    n.forfeitPrecedentCited = false;
    n.forfeitAppeals++;
    return R(`🏛️👑⚖️💎🔥↩️📜 *BOND-FORFEIT APPEAL FILED — ${ctx.u.name} appeals the ${record.forfeit}-stone forfeit* to the ${REGIONS[region].name} treasury. ${FORFEIT_APPEAL_VOTES} citizen voices refunding returns half (${forfeitAppealRefund(record.forfeit)} stones) from the treasury; upholding keeps it whole: .forfeitappeal vote refund|uphold`,
      ['.forfeitappeal vote refund', '.bondforfeit']);
  }
  if (sub === 'vote' || sub === 'judge') {
    const side = ctx.args.map(a => a.toLowerCase())
      .find(a => ['refund', 'uphold'].includes(a));
    const record = town.lastBondForfeit;
    if (!record?.appeal || !side)
      return R('Usage: .forfeitappeal vote refund|uphold — the forfeited regent appeals first: .forfeitappeal appeal');
    if (record.regent === ctx.from)
      return R('🏛️👑⚖️💎🔥↩️ The forfeited regent does not judge their own appeal. Citizens decide.');
    if (citizenTier(n.citizen.lifetime) < 1)
      return R('🏛️👑⚖️💎🔥↩️ Forfeit appeal voices are Resident+ citizens.');
    if (record.appeal.votes[ctx.from])
      return R('🏛️👑⚖️💎🔥↩️ Your voice already stands on the forfeit appeal.');
    record.appeal.votes[ctx.from] = side;
    const votes = Object.values(record.appeal.votes);
    const refunds = votes.filter(v => v === 'refund').length;
    const upholds = votes.filter(v => v === 'uphold').length;
    if (refunds >= FORFEIT_APPEAL_VOTES) {
      const refund = Math.min(treasury.balance,
        forfeitAppealRefundFor(record.forfeit, record.appeal.cited));
      treasury.balance -= refund;
      treasury.ledger.unshift(`💎↩️ Forfeit appeal refund ${fmt(refund)} to ${record.regentName}`);
      const appellant = ctx.peace.db.users[record.regent];
      if (appellant) {
        ensureJ(appellant).stones += refund;
        ensureNovel(appellant).fame += 3;
      }
      town.lastBondForfeit = null;
      n.fame += 2;
      // Wave 16: the upheld forfeit appeal becomes precedent law.
      w.forfeitAppealPrecedents ??= [];
      w.forfeitAppealPrecedents.push({ regent: record.regent,
        regentName: record.regentName, forfeit: record.forfeit,
        region, at: Date.now() });
      w.chronicle2.unshift(`🏛️👑⚖️💎🔥↩️ Forfeit appeal refunded in ${REGIONS[region].name}`);
      return R(`🏛️👑⚖️💎🔥↩️🏆 *FORFEIT APPEAL UPHELD — ${record.regentName} recovers ${refund} stones* (half the forfeit) from the ${REGIONS[region].name} treasury (balance ${fmt(treasury.balance)} — .mayorbudget composes it), fame +3. The seat was lost; half the stake was not.`,
        ['.bondforfeit', '.regentappeal ledger']);
    }
    if (upholds >= FORFEIT_APPEAL_VOTES) {
      town.lastBondForfeit = null;
      return R(`🏛️👑⚖️💎🔥↩️ *FORFEIT APPEAL REJECTED — the ${record.forfeit}-stone forfeit stands whole* in the ${REGIONS[region].name} treasury (${upholds} citizens uphold). A taken seat pays the town in full (.bondforfeit).`,
        ['.bondforfeit']);
    }
    return R(`🗳️👑⚖️💎🔥↩️ Forfeit appeal voice recorded (${side}): ${refunds} refund / ${upholds} uphold. Citizens: .forfeitappeal vote refund|uphold`,
      ['.forfeitappeal vote refund']);
  }
  if (sub === 'stipend' || sub === 'claim') {
    if (!whistleProtected(town, ctx.from))
      return R(`🏛️👑📖🔔💎 Stipends pay a protected whistleblower. Blow the whistle and claim protection first: .removalbond whistle → .bondforfeit protect`);
    const today = new Date().toDateString();
    if (town.whistleStipendAt === today)
      return R(`🏛️👑📖🔔💎 Today's whistleblower stipend already paid. The town pays again tomorrow while protection stands.`);
    // Wave 16 stipend tiers (.forfeitprecedent): the tier sets
    // the daily amount.
    const stipend = whistleStipendFor(town);
    if (treasury.balance < stipend)
      return R(`🏛️👑📖🔔💎 The ${REGIONS[region].name} treasury (${fmt(treasury.balance)}) cannot cover the ${stipend}-stone stipend. Budgets refill it: .mayorbudget`);
    treasury.balance -= stipend;
    treasury.ledger.unshift(`🔔💎 Whistleblower stipend ${stipend} to ${ctx.u.name}`);
    town.whistleStipendAt = today;
    j.stones += stipend;
    n.whistleStipends++; n.citizen.pts += 2; n.citizen.lifetime += 2;
    return R(`🏛️👑📖🔔💎✨ *WHISTLEBLOWER STIPEND — ${REGIONS[region].name} pays ${ctx.u.name} ${stipend} stones* for standing protected over the public books (treasury ${fmt(treasury.balance)} — .mayorbudget composes it), citizen pts +2. Truth-telling is town work, and town work is paid.`,
      ['.bondforfeit protect', '.regentaudit audit']);
  }
  const record = town.lastBondForfeit;
  return R(`🏛️👑⚖️💎🔥↩️📖🔔💎 *FORFEIT APPEALS / WHISTLEBLOWER STIPENDS — ${REGIONS[region].name}* · treasury ${fmt(treasury.balance)} · forfeit appeals by you ${n.forfeitAppeals} · stipends taken ${n.whistleStipends}\n` +
    (record
      ? `⚖️ Forfeited bond: ${record.regentName} lost ${record.forfeit} stones${record.appeal ? ' · appeal stands — citizens: .forfeitappeal vote refund|uphold' : ' — regent appeals: .forfeitappeal appeal'}\n`
      : 'No forfeited bond standing (.bondforfeit forfeit).\n') +
    (town.whistleblower
      ? `🔔 Whistleblower ${town.whistleblower}${whistleProtected(town, town.whistleblowerId) ? ` 🛡️ protected — daily stipend ${WHISTLE_STIPEND}: .forfeitappeal stipend` : ' — protection unclaimed: .bondforfeit protect'}\n`
      : '') +
    `Appeal a forfeit (half back, ${FORFEIT_APPEAL_VOTES} citizens): .forfeitappeal appeal · claim stipend (protected, daily): .forfeitappeal stipend`,
    ['.forfeitappeal stipend', '.bondforfeit']);
}, ['forfeitrefund', 'whistlestipend']);

// ── Reprieve bonds + dowry compound tiers ────────────────────────────────
cmd('reprievebond', 'Stable league reprieve bonds + dowry compound tiers', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'bond' || sub === 'stake') {
    const amount = parseInt(ctx.args[1]);
    if (!amount || amount < REPRIEVE_BOND_MIN)
      return R(`Usage: .reprievebond bond <stones ${REPRIEVE_BOND_MIN}+> — stake a bond on your reprieve. A relegated rider bonds before the race: .reprieve join`);
    if (!n.reprievePending)
      return R('🐎⬆️🕊️💎 Reprieve bonds stake on a pending reprieve. Relegation writes one: .playoffrelegation race');
    if (n.reprieveBond)
      return R(`🐎⬆️🕊️💎 Your ${n.reprieveBond}-stone reprieve bond already stands. Win the reprieve race and it returns +10%: .reprieve race`);
    if (j.stones < amount)
      return R(`The reprieve bond escrows ${amount} stones (you hold ${j.stones}).`);
    j.stones -= amount; n.reprieveBond = amount; n.reprieveBonds++;
    return R(`🐎⬆️🕊️💎✨ *REPRIEVE BOND STAKED — ${ctx.u.name} bonds ${amount} stones on the reprieve* (+${n.reprievePending} league pts pending). Winning the reprieve playoff returns ${reprieveBondReturn(amount)} (+10% — .reprieve race composes the bond); losing forfeits half into the next reprieve pool. Enter and race: .reprieve join → .reprieve race`,
      ['.reprieve join', '.reprieve race']);
  }
  if (sub === 'dowry' || sub === 'tier') {
    const mine = w.dowryEscrows[ctx.from];
    const waiting = Object.values(w.dowryEscrows).find(e => e.to === ctx.from);
    const esc = mine || waiting;
    if (!esc)
      return R('🧎💍💰📈⬆️ No dowry escrow touches your house to tier up. Escrow and compound one: .leagueplayoff dowry escrow <stones> → .reprieve dowry compound');
    if (!esc.compound)
      return R(`🧎💍💰📈⬆️ The ${esc.amount}-stone escrow does not compound yet — tier 2 stands on compounding. Mark it: .reprieve dowry compound`);
    if ((esc.compoundTier || 1) >= 2)
      return R(`🧎💍💰📈⬆️ The ${esc.amount}-stone dowry already compounds at tier 2 (accrued ${dowryCompoundTierInterest(esc.amount, esc.at, 2)} stones, 1.5%/day cap 25% — release pays it: .leagueplayoff dowry release).`);
    esc.compoundTier = 2; n.dowryCompoundTiers++;
    return R(`🧎💍💰📈⬆️✨ *DOWRY COMPOUND TIER 2 — the ${esc.amount}-stone escrow from ${esc.fromHouse} to ${esc.toHouse} now compounds at 1.5% a day, capped 25%* (accrued ${dowryCompoundTierInterest(esc.amount, esc.at, 2)} stones vs ${dowryCompoundTierInterest(esc.amount, esc.at, 1)} at tier 1). Release pays the deeper interest into the dowry total household training reads: .leagueplayoff dowry release`,
      ['.leagueplayoff dowry release', '.reprieve dowry compound']);
  }
  return R(`🐎⬆️🕊️💎🧎💍💰📈⬆️ *REPRIEVE BONDS / DOWRY TIERS* — your ${n.leaguePts} league pts${n.reprievePending ? ` · 🕊️ reprieve pending +${n.reprievePending} pts` : ''}${n.reprieveBond ? ` · 💎 bond ${n.reprieveBond} standing (win returns ${reprieveBondReturn(n.reprieveBond)})` : ''} · bonds staked ${n.reprieveBonds} · dowry tiers raised ${n.dowryCompoundTiers}\n` +
    `Stake a reprieve bond (${REPRIEVE_BOND_MIN}+, win +10%): .reprievebond bond <stones> · raise a compound dowry to tier 2 (1.5%/day cap 25%): .reprievebond dowry tier`,
    ['.reprievebond bond 100', '.reprieve join']);
}, ['reprievestake', 'dowrytier']);

// ── Royalty-appeal precedents + master teaching lineages ─────────────────
cmd('royaltyprecedent', 'Patent royalty-appeal precedents + master teaching lineages', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'cite' || sub === 'precedent') {
    if (!w.royaltyAppealPrecedents.length)
      return R('☠️📜⚖️↩️📜 No royalty-appeal precedent stands to cite. An upheld royalty appeal writes one: .royaltyappeal appeal <patent>');
    const suited = Object.values(w.patents).some(pt => pt.owner === ctx.from
      && Object.keys(pt.royaltySuits || {}).length);
    if (!suited)
      return R('☠️📜⚖️↩️📜 Precedent citation discounts a sued holder\'s royalty appeal bond. A settled suit must stand under your patent first: .royaltysuit');
    // Wave 16 royalty-precedent royalties (.lineageschool).
    if (j.stones < ROYALTY_PRECEDENT_ROYALTY)
      return R(`Citing royalty precedent pays a ${ROYALTY_PRECEDENT_ROYALTY}-stone royalty to its holder (you hold ${j.stones}).`);
    j.stones -= ROYALTY_PRECEDENT_ROYALTY;
    const latestRoyalty = w.royaltyAppealPrecedents.at(-1);
    latestRoyalty.royaltyPool = (latestRoyalty.royaltyPool || 0)
      + ROYALTY_PRECEDENT_ROYALTY;
    n.royaltyPrecedentCited = true; n.royaltyPrecedents++; n.fame += 2;
    return R(`☠️📜⚖️↩️📜✨ *ROYALTY-APPEAL PRECEDENT CITED — ${ctx.u.name} cites ${w.royaltyAppealPrecedents.length} upheld royalty appeal${w.royaltyAppealPrecedents.length === 1 ? '' : 's'}* (latest ${w.royaltyAppealPrecedents.at(-1).patent}). Your next royalty appeal bond falls by ${ROYALTY_PRECEDENT_DISCOUNT} a precedent, floored at half the damages (.royaltyappeal appeal composes the citation), fame +2.`,
      ['.royaltyappeal appeal', '.royaltysuit']);
  }
  if (sub === 'lineage' || sub === 'pass') {
    const strain = ctx.args.map(a => a.toLowerCase())
      .find(a => POISON_STRAINS[a]);
    const studentId = ctx.mentions[0];
    const student = studentId ? ctx.peace.db.users[studentId] : null;
    if (!strain || !student || studentId === ctx.from)
      return R('Usage: .royaltyprecedent lineage @student <' + Object.keys(POISON_STRAINS).join('|') + '> — pass your teaching lineage to a student of the strain');
    const variant = POISON_STRAINS[strain];
    const mine = n.vaccine.lineage?.[strain];
    if (!mine && !n.vaccine.masters?.[strain])
      return R(`💉🧬👑🎓🌿 You carry no ${variant[1]} lineage to pass. Be taught by a master (.royaltyappeal teach) or master the course (.royaltysuit master ${strain}) first.`);
    const sn = ensureNovel(student);
    if (!sn.vaccine.level)
      return R(`💉🧬👑🎓🌿 ${student.name} has no vaccine course to root a lineage in. Vaccinate first: .patentsuit vaccine`);
    sn.vaccine.lineage ??= {};
    if (sn.vaccine.lineage[strain])
      return R(`💉🧬👑🎓🌿 ${student.name} already stands in a ${variant[1]} lineage (depth ${sn.vaccine.lineage[strain].depth}, teacher ${sn.vaccine.lineage[strain].teacherName}).`);
    if (!spendEnergy(j, 10)) return R(`⚡ Need 10 energy to pass a lineage (have ${j.energy}).`);
    const depth = (mine?.depth || 0) + 1;
    sn.vaccine.lineage[strain] = { teacher: ctx.from,
      teacherName: ctx.u.name, depth, at: Date.now() };
    n.teachingLineages++; n.fame += 3;
    w.chronicle2.unshift(`💉🧬👑🎓🌿 ${ctx.u.name} passed ${variant[1]} lineage to ${student.name}`);
    return R(`💉🧬👑🎓🌿✨ *TEACHING LINEAGE PASSED — ${student.name} joins ${ctx.u.name}'s ${variant[1]} lineage at depth ${depth}.* Resistance against ${variant[1]}-coated weapons now ${Math.round(poisonResistanceFor(sn, strain) * 100)}% total (+2% lineage — .poisoncraft strike composes it); they can teach (.royaltyappeal teach) and pass it deeper in turn, fame +3. Mastery becomes a family tree.`,
      ['.royaltyappeal teach', '.poisoncraft']);
  }
  const lineages = Object.entries(n.vaccine.lineage || {});
  return R(`☠️📜⚖️↩️📜💉🧬👑🎓🌿 *ROYALTY PRECEDENTS / TEACHING LINEAGES* — precedents on record ${w.royaltyAppealPrecedents.length} · cited by you ${n.royaltyPrecedents} · lineages passed ${n.teachingLineages} · your masteries ${Object.keys(n.vaccine.masters || {}).join(', ') || 'none'}${lineages.length ? ` · your lineages ${lineages.map(([id, l]) => `${id} depth ${l.depth} (${l.teacherName})`).join(', ')}` : ''}\n` +
    `Cite precedent (sued holders, bond -${ROYALTY_PRECEDENT_DISCOUNT} each): .royaltyprecedent cite · pass a lineage: .royaltyprecedent lineage @student <strain> · teach a variant: .royaltyappeal teach @student <strain>`,
    ['.royaltyprecedent cite', '.royaltyappeal teach']);
}, ['royaltylaw', 'teachinglineage']);

// ── Split-off reunions + seat-lending fees ───────────────────────────────
cmd('splitreunion', 'Pet syndicate split-off reunions + seat-lending fees', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'reunite' || sub === 'reunion' || sub === 'merge') {
    const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[1]))
      || w.studSyndicates.find(x => x.owner === ctx.from && x.splitFrom);
    if (!lot)
      return R('Usage: .splitreunion reunite <splitLot#> — fold your split-off syndicate back into its parent. Splits: .syndicatesplit');
    if (lot.owner !== ctx.from)
      return R(`🐾🤝✂️↩️ Only the split-off founder (${lot.ownerName}) reunites syndicate #${lot.id}.`);
    const parent = w.studSyndicates.find(x => x.id === lot.splitFrom);
    if (!parent)
      return R(`🐾🤝✂️↩️ Syndicate #${lot.id}'s parent (#${lot.splitFrom || 'none'}) no longer stands — the split is its own house now.`);
    if (parent.members[ctx.from])
      return R(`🐾🤝✂️↩️ You already hold a seat in parent syndicate #${parent.id} again.`);
    for (const [id, name] of Object.entries(lot.members))
      if (!parent.members[id]) parent.members[id] = name;
    parent.dividendPool = (parent.dividendPool || 0) + (lot.dividendPool || 0);
    parent.hires = (parent.hires || 0) + (lot.hires || 0);
    parent.reinvested ??= {};
    for (const [id, weight] of Object.entries(lot.reinvested || {}))
      parent.reinvested[id] = (parent.reinvested[id] || 0) + weight;
    parent.price = Math.max(parent.price, lot.price);
    // Wave 16 reunion dividends (.reuniondividend) answer this.
    parent.reunited = true; parent.reunionDividendPaid = false;
    w.studSyndicates = w.studSyndicates.filter(x => x !== lot);
    n.syndicateReunions++; n.fame += 5;
    w.chronicle2.unshift(`🐾🤝✂️↩️ ${ctx.u.name} reunited syndicate #${lot.id} into #${parent.id}`);
    return R(`🐾🤝✂️↩️✨ *SYNDICATE REUNION — split-off #${lot.id} folds back into parent #${parent.id} (${parent.stud.name})!* Seats union to ${Object.keys(parent.members).length} shareholders, dividend pool ${parent.dividendPool}, hire price ${parent.price} — every hire split composes the reunited seats (.gen10syndicate hire), fame +5. Two circles, one blood again.`,
      ['.gen10syndicate hire ' + parent.id, '.syndicatesplit']);
  }
  if (sub === 'lendfee' || sub === 'fee' || sub === 'lend') {
    const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[1]));
    const borrowerId = ctx.mentions[0];
    const borrower = borrowerId ? ctx.peace.db.users[borrowerId] : null;
    if (!lot || !borrower || borrowerId === ctx.from)
      return R('Usage: .splitreunion lendfee <syndicateLot#> @borrower — lend your seat for a 10% fee skimmed from the borrower split');
    if (!lot.members[ctx.from])
      return R(`🐾🤝🪑💎 You hold no seat in syndicate #${lot.id} to lend. Buy in: .gen10syndicate join ${lot.id}`);
    if (lot.members[borrowerId])
      return R(`🐾🤝🪑💎 ${borrower.name} already holds a seat in syndicate #${lot.id} — fee lending pays a non-member.`);
    lot.seatLoans ??= {};
    if (lot.seatLoans[ctx.from])
      return R(`🐾🤝🪑💎 Your seat in syndicate #${lot.id} already stands lent to ${lot.seatLoans[ctx.from].borrowerName} for the next hire.`);
    lot.seatLoans[ctx.from] = { borrower: borrowerId,
      borrowerName: borrower.name, fee: true, at: Date.now() };
    n.seatLoans++; n.fame += 2;
    return R(`🐾🤝🪑💎✨ *SEAT LENT FOR A FEE — ${ctx.u.name} lends their syndicate #${lot.id} seat (${lot.stud.name}, weight ×${syndicateWeightFor(lot, ctx.from)}) to ${borrower.name} for the next hire.* That hire's split pays ${borrower.name} minus a 10% lending fee skimmed back to ${ctx.u.name} (both syndicate hire paths compose the fee), then the seat returns, fame +2. Buyers: .gen10syndicate hire ${lot.id}`,
      ['.gen10syndicate hire ' + lot.id, '.syndicatesplit']);
  }
  const lots = w.studSyndicates.filter(l => l.members[ctx.from]);
  return R(`🐾🤝✂️↩️🪑💎 *SPLIT REUNIONS / LENDING FEES* — reunions by you ${n.syndicateReunions} · lending fees earned ${n.seatLendingFees} stones · seats lent ${n.seatLoans}\n` +
    (lots.length
      ? lots.map(l => `#${l.id} ${l.stud.name} · ${Object.keys(l.members).length} shareholders · pool ${l.dividendPool || 0}${l.splitFrom ? ` · split from #${l.splitFrom} — reunite: .splitreunion reunite ${l.id}` : ''}${l.seatLoans?.[ctx.from] ? ` · 🪑 seat lent to ${l.seatLoans[ctx.from].borrowerName}${l.seatLoans[ctx.from].fee ? ' (10% fee)' : ''}` : ''}`).join('\n') + '\n'
      : 'You hold no syndicate seat. Pool blood: .gen10syndicate\n') +
    `Reunite a split-off into its parent: .splitreunion reunite <lot> · lend a seat for a 10% fee: .splitreunion lendfee <lot> @borrower`,
    ['.splitreunion reunite', '.syndicatesplit']);
}, ['reunion', 'lendingfee']);

// ── Synergy resonance + reinvestment yields ──────────────────────────────
cmd('synergyresonance', 'Hunter guild hall synergy resonance + reinvestment yields', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const hall = w.hunterHall;
  hall.upgrades ??= {};
  const pool = w.underwritingPool;
  if (sub === 'resonate' || sub === 'resonance' || sub === 'wake') {
    if (!n.hunterGuild) return R('🎯🏛️👑🎼🔔 Synergy resonance is guild work. Join: .hunterguild join');
    const count = capstoneCount(hall);
    if ((hall.capstoneSynergyTier || 1) < 2 || count < CAPSTONE_SYNERGY_TIER2_FACILITIES)
      return R(`🎯🏛️👑🎼🔔 Resonance stands on a tier-2 synergy (all ${CAPSTONE_SYNERGY_TIER2_FACILITIES} capstones, +10%). Wake it first: .capstonesynergy synergy → .synergytier tier`);
    if (hall.capstoneResonance)
      return R(`🎯🏛️👑🎼🔔 The hall already resonates (${count} tier-3 facilities, +${Math.round(capstoneSynergyRate(hall) * 100)}% claim bond bonus — .vendettaboard claim composes it).`);
    hall.capstoneResonance = true;
    n.synergyResonances++; n.hunterPts += 8; w.hunterGuild.pts += 8;
    w.chronicle2.unshift('🎯🏛️👑🎼🔔 Guild hall synergy began to resonate');
    return R(`🎯🏛️👑🎼🔔✨ *SYNERGY RESONANCE — all ${count} tier-3 facilities resonate in the Lv${hall.level} guild hall!* Claimed hunts now bank +15% bond bonus (was +10% at tier 2 — .vendettaboard claim composes the resonance). Hunter standing +8. The chord learned to ring.`,
      ['.hallcapstone', '.synergytier']);
  }
  if (sub === 'yield' || sub === 'yields') {
    const stake = pool.contributors?.[ctx.from] || 0;
    const prior = pool.reinvestedBy?.[ctx.from] || 0;
    const filed = pool.solvencyReport;
    const totalStake = Object.values(pool.contributors || {})
      .reduce((a, b) => a + b, 0);
    const base = stake && filed?.grade === 'sound'
      ? poolSolvencyDividend(pool, w.bounties, stake, totalStake) : 0;
    return R(`🎯🛡️💎📈 *REINVESTMENT YIELDS* — your stake ${stake} · reinvestments ${prior} · yields earned ${n.reinvestmentYields} stones${base ? ` · next dividend ${base} + ${reinvestmentYield(base, prior)} yield` : ''}. A prior reinvestment yields +10% on the next dividend, drawn or folded (.capstonesynergy dividend / .synergytier reinvest compose it). Reinvest from a sound report: .synergytier reinvest`,
      ['.synergytier reinvest', '.capstonesynergy dividend']);
  }
  const ratio = poolSolvencyRatio(pool, w.bounties);
  return R(`🎯🏛️👑🎼🔔🛡️💎📈 *SYNERGY RESONANCE / REINVESTMENT YIELDS* — hall Lv${hall.level}/5 · capstones ${capstoneCount(hall)}/${Object.keys(HALL_UPGRADES).length} · synergy ${hall.capstoneSynergy ? `tier ${hall.capstoneSynergyTier || 1}${hall.capstoneResonance ? ' 🔔 RESONATING' : ''} (+${Math.round(capstoneSynergyRate(hall) * 100)}% claim bond bonus)` : 'silent (.capstonesynergy synergy)'} · pool ${pool.balance} stones · solvency ${ratio} (${poolSolvencyGrade(ratio)}) · your stake ${pool.contributors?.[ctx.from] || 0} · reinvestments ${pool.reinvestedBy?.[ctx.from] || 0} · yields earned ${n.reinvestmentYields}\n` +
    `Resonate a tier-2 synergy (+15%): .synergyresonance resonate · yield standing: .synergyresonance yield · reinvest: .synergytier reinvest`,
    ['.synergyresonance resonate', '.synergyresonance yield', '.synergytier']);
}, ['resonance', 'reinvestyield']);

// ── Renewal-sunset appeals + panel-precedent royalties ───────────────────
cmd('sunsetappeal', 'Heir-war renewal-sunset appeals + auth panel-precedent royalties', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'appeal' || sub === 'restore') {
    const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
    if (!treaty)
      return R('👑🌑🕊️🔄📜🌇↩️ No live treaty to appeal a sunset of. Propose, renew, ratify and sunset peace first: .heirpact treaty propose → .renewalratify ratify → .renewalsunset sunset');
    if (!treaty.lastRenewalSunset || treaty.renewalRatified)
      return R('👑🌑🕊️🔄📜🌇↩️ No sunset renewal stands to appeal — the ratified renewal still holds or never fell. Sunset it first: .renewalsunset sunset');
    if (!n.heirFaction)
      return R('👑🌑🕊️🔄📜🌇↩️ Sunset appeals are succession-camp business. Join: .heirfaction join true|rival');
    treaty.sunsetAppealVotes ??= {};
    if (treaty.sunsetAppealVotes[n.heirFaction])
      return R(`👑🌑🕊️🔄📜🌇↩️ The ${HEIR_FACTIONS[n.heirFaction][1]} already appealed the sunset. The other camp seals the restoration: .sunsetappeal appeal`);
    treaty.sunsetAppealVotes[n.heirFaction] = { by: ctx.from, name: ctx.u.name, at: Date.now() };
    const camps = Object.keys(treaty.sunsetAppealVotes);
    if (camps.length < 2)
      return R(`👑🌑🕊️🔄📜🌇↩️🗳️ *RENEWAL-SUNSET APPEAL BY THE ${HEIR_FACTIONS[n.heirFaction][1].toUpperCase()} — ${ctx.u.name} moves to restore the sunset renewal* (1/2 camps). The ${HEIR_FACTIONS[n.heirFaction === 'true' ? 'rival' : 'true'][1]} answers to restore it: .sunsetappeal appeal`,
        ['.sunsetappeal appeal', '.renewalsunset']);
    treaty.until += treaty.lastRenewalSunset.extension;
    // Wave 16 sunset-appeal precedents (.sunsetprecedent): a
    // cited precedent restores a further day.
    if (treaty.sunsetPrecedentCited) {
      treaty.until += SUNSET_PRECEDENT_BONUS_DAYS * DAY;
      treaty.sunsetPrecedentCited = false;
    }
    treaty.renewalRatified = true;
    const appealVotes = treaty.sunsetAppealVotes;
    treaty.sunsetAppealVotes = {};
    treaty.lastRenewalSunset = null;
    for (const camp of camps) {
      const voter = ctx.peace.db.users[appealVotes[camp]?.by];
      if (voter) { const vn = ensureNovel(voter); vn.sunsetAppeals++; vn.fame += 3; }
    }
    // Wave 16: the upheld sunset appeal becomes precedent law.
    w.sunsetAppealPrecedents ??= [];
    w.sunsetAppealPrecedents.push({ trueName: treaty.trueName,
      rivalName: treaty.rivalName, at: Date.now() });
    w.chronicle2.unshift('👑🌑🕊️🔄📜🌇↩️ Heir-war treaty renewal restored on sunset appeal');
    return R(`👑🌑🕊️🔄📜🌇↩️✨ *RENEWAL-SUNSET APPEAL UPHELD — both camps restore the ratified renewal!* ${treaty.trueName} × ${treaty.rivalName} now holds until ${new Date(treaty.until).toDateString()}, breaches fine ${treatyFinePts(treaty)} camp pts again (.treatylaw enforce composes the restored fine), appellants fame +3. The crown that set rises.`,
      ['.heirpact', '.renewalratify']);
  }
  if (sub === 'royalty' || sub === 'claim') {
    const mine = w.authPanelPrecedents.filter(x =>
      (x.royaltyPool || 0) > 0
      && (x.candidate === ctx.from || x.candidateName === ctx.u.name));
    const total = mine.reduce((sum, x) => sum + x.royaltyPool, 0);
    if (!total)
      return R(`🕊️🔏⚖️↩️📜💎 No panel-precedent royalties wait in your name. Citations of your panel law pay ${PANEL_PRECEDENT_ROYALTY} stones each into its pool: .renewalsunset precedent cite`);
    for (const x of mine) x.royaltyPool = 0;
    j.stones += total; n.panelRoyalties += total; n.fame += 2;
    w.chronicle2.unshift(`🕊️🔏⚖️↩️📜💎 ${ctx.u.name} claimed panel-precedent royalties`);
    return R(`🕊️🔏⚖️↩️📜💎✨ *PANEL-PRECEDENT ROYALTIES — ${ctx.u.name} collects ${total} stones* from ${mine.length} cited panel precedent${mine.length === 1 ? '' : 's'} (${PANEL_PRECEDENT_ROYALTY} a citation — .renewalsunset precedent cite composes the royalty), fame +2. Law that is cited pays its author.`,
      ['.renewalsunset precedent cite', '.treatyrenewal auth panel']);
  }
  const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
  const royalties = w.authPanelPrecedents.filter(x => (x.royaltyPool || 0) > 0);
  return R(`👑🌑🕊️🔄📜🌇↩️🔏⚖️💎 *SUNSET APPEALS / PANEL ROYALTIES* — camp ${n.heirFaction ? HEIR_FACTIONS[n.heirFaction][1] : 'none (.heirfaction join true|rival)'} · sunset appeals by you ${n.sunsetAppeals} · panel royalties collected ${n.panelRoyalties} stones\n` +
    (treaty
      ? `🕊️ Treaty ${treaty.trueName} × ${treaty.rivalName} until ${new Date(treaty.until).toDateString()} — ${treaty.renewalRatified ? '📜 renewal RATIFIED' : treaty.lastRenewalSunset ? '🌇 renewal SUNSET — appeal it: .sunsetappeal appeal' : 'renewal unratified'}; breach fine ${treatyFinePts(treaty)} pts\n`
      : 'No treaty live. Propose peace: .heirpact treaty propose\n') +
    (royalties.length
      ? royalties.map(x => `📜 Panel law by ${x.candidateName} royalty pool ${x.royaltyPool} — candidate claims: .sunsetappeal royalty`).join('\n') + '\n'
      : '') +
    `Appeal a sunset (both camps restore): .sunsetappeal appeal · claim panel royalties: .sunsetappeal royalty`,
    ['.sunsetappeal appeal', '.sunsetappeal royalty', '.renewalsunset']);
}, ['sunsetrestore', 'panelroyalty']);


// ── Wave 16: forgery royalties, dissent royalties, lock breaks, ─────
// forfeit precedents, reprieve pools, lineage schools, reunion
// dividends, resonance tiers, sunset precedents.
// Forgery-precedent royalties + counter-bid auctions, dissent-
// precedent royalties + compound-pool claims, override-lock breaks
// + combo-chain cashouts, forfeit-appeal precedents + stipend
// tiers, reprieve-bond pools + dowry tier-3, royalty-precedent
// royalties + lineage schools, reunion dividends + lending-fee
// auctions, resonance tiers + yield compounding, sunset-appeal
// precedents + panel-royalty compounding. All composed into wave
// 1–15 state: citations pay precedent authors, counter-bid auctions
// pass sets whole, compound claims pay their bonus, broken locks
// restore veto law, chains cash out, cited forfeit law refunds
// deeper, stipend tiers pay more, bond pools settle in the race,
// tier-3 dowries release deeper, schools resist, reunion dividends
// split across reunited seats, fee auctions lend seats, resonance
// tiers fatten claim bonds, compounded yields deepen dividends,
// cited sunset law restores a further day, panel pools compound.
// VIP dormant, gear combat-only (races/raids/duels grade the body),
// body levels.

// ── Forgery-precedent royalties + counter-bid auctions ───────────────────
cmd('forgeryroyalty', 'Provenance forgery-precedent royalties + counter-bid auctions', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'royalty' || sub === 'claim') {
    const mine = w.forgeryAppealPrecedents.filter(x =>
      (x.royaltyPool || 0) > 0
      && (x.holder === ctx.from || x.holderName === ctx.u.name));
    const total = mine.reduce((sum, x) => sum + x.royaltyPool, 0);
    if (!total)
      return R(`👑🏺⚖️↩️📜💎 No forgery-precedent royalties wait in your name. Citations of your forgery law pay ${FORGERY_PRECEDENT_ROYALTY} stones each into its pool: .forgeryprecedent cite`);
    for (const x of mine) x.royaltyPool = 0;
    j.stones += total; n.forgeryRoyalties += total; n.fame += 2;
    w.chronicle2.unshift(`👑🏺⚖️↩️📜💎 ${ctx.u.name} claimed forgery-precedent royalties`);
    return R(`👑🏺⚖️↩️📜💎✨ *FORGERY-PRECEDENT ROYALTIES — ${ctx.u.name} collects ${total} stones* from ${mine.length} cited forgery precedent${mine.length === 1 ? '' : 's'} (${FORGERY_PRECEDENT_ROYALTY} a citation — .forgeryprecedent cite composes the royalty), fame +2. Restored chains pay their restorer.`,
      ['.forgeryprecedent cite', '.forgeryappeal']);
  }
  if (sub === 'auction' || sub === 'close') {
    const lot = w.relicSetAuctions.find(x => x.id === parseInt(ctx.args[1]));
    if (!lot)
      return R('Usage: .forgeryroyalty auction <lot#> — the seller closes a standing counter-bid as an auction. Lots: .forgeryprecedent');
    if (lot.seller !== ctx.from)
      return R(`👑🏺🔨↩️🔨 Only the seller (${lot.sellerName}) closes the counter-bid auction on lot #${lot.id}.`);
    if (!lot.counterBid || !lot.counterBidder)
      return R(`👑🏺🔨↩️🔨 No counter-bid stands on lot #${lot.id} to auction. Counter-bids: .forgeryprecedent counterbid ${lot.id} <stones>`);
    const winner = ctx.peace.db.users[lot.counterBidder];
    if (!winner) return R('👑🏺🔨↩️🔨 The counter-bidder has left the jianghu.');
    if (lot.bidder && lot.bidder !== lot.counterBidder) {
      const prev = ctx.peace.db.users[lot.bidder];
      if (prev) ensureJ(prev).stones += lot.price;
    }
    const price = lot.counterBid;
    const net = counterBidAuctionNet(price);
    w.relicSetAuctions = w.relicSetAuctions.filter(x => x !== lot);
    j.stones += net; n.fame += 6; n.counterBidAuctions++;
    const wn = ensureNovel(winner);
    wn.relicProvenance ??= {};
    for (const id of lot.pieces) {
      if (!wn.regalia.includes(id)) wn.regalia.push(id);
      const chain = [...(lot.provenance[id] || [lot.sellerName])];
      if (chain.at(-1) !== winner.name) chain.push(winner.name);
      wn.relicProvenance[id] = chain;
    }
    wn.relicsWon += lot.pieces.length; wn.fame += 8;
    w.chronicle2.unshift(`👑🏺🔨↩️🔨 ${winner.name} won a counter-bid auction`);
    return R(`👑🏺🔨↩️🔨✨ *COUNTER-BID AUCTION CLOSED — ${lot.pieces.map(id => REGALIA[id][1]).join(' · ')} pass whole to ${winner.name}* at their ${price}-stone counter-bid (seller ${ctx.u.name} nets ${net}${lot.bidder && lot.bidder !== lot.counterBidder ? `, ${lot.bidderName}'s bid refunded whole` : ''}). Regalia power ${regaliaPower(wn)} — heir duels compose it, provenance chains pass with every piece. The counter-bid was not a shield; it was the price.`,
      ['.relicprovenance', '.sectregalia']);
  }
  const royalties = w.forgeryAppealPrecedents.filter(x => (x.royaltyPool || 0) > 0);
  return R(`👑🏺⚖️↩️📜💎🔨 *FORGERY ROYALTIES / COUNTER-BID AUCTIONS* — precedents on record ${w.forgeryAppealPrecedents.length} · royalties collected ${n.forgeryRoyalties} stones · counter-bid auctions closed ${n.counterBidAuctions}\n` +
    (royalties.length
      ? royalties.map(x => `📜 ${x.holderName}'s ${REGALIA[x.piece][1]} law royalty pool ${x.royaltyPool} — holder claims: .forgeryroyalty royalty`).join('\n') + '\n'
      : '') +
    (w.relicSetAuctions.filter(l => l.counterBid).length
      ? w.relicSetAuctions.filter(l => l.counterBid).map(l => `🔨 Lot #${l.id} counter-bid ${l.counterBid} by ${l.counterBidderName} — seller closes: .forgeryroyalty auction ${l.id}`).join('\n') + '\n'
      : '') +
    `Claim forgery royalties: .forgeryroyalty royalty · close a counter-bid auction (seller): .forgeryroyalty auction <lot>`,
    ['.forgeryroyalty royalty', '.forgeryprecedent']);
}, ['forgerylawroyalty', 'counterbidauction']);

// ── Dissent-precedent royalties + compound-pool claims ───────────────────
cmd('dissentroyalty', 'Precedent dissent-precedent royalties + compound-pool claims', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'royalty' || sub === 'claim') {
    const mine = w.dissentAppealPrecedents.filter(x =>
      (x.royaltyPool || 0) > 0
      && (x.dissenter === ctx.from || x.dissenterName === ctx.u.name));
    const total = mine.reduce((sum, x) => sum + x.royaltyPool, 0);
    if (!total)
      return R(`👑⚖️📜↩️💎 No dissent-precedent royalties wait in your name. Citations of your restored dissent pay ${DISSENT_PRECEDENT_ROYALTY} stones each into its pool: .dissentprecedent cite`);
    for (const x of mine) x.royaltyPool = 0;
    j.stones += total; n.dissentRoyalties += total; n.fame += 2;
    w.chronicle2.unshift(`👑⚖️📜↩️💎 ${ctx.u.name} claimed dissent-precedent royalties`);
    return R(`👑⚖️📜↩️💎✨ *DISSENT-PRECEDENT ROYALTIES — ${ctx.u.name} collects ${total} stones* from ${mine.length} cited dissent precedent${mine.length === 1 ? '' : 's'} (${DISSENT_PRECEDENT_ROYALTY} a citation — .dissentprecedent cite composes the royalty), fame +2. The minority opinion earns.`,
      ['.dissentprecedent cite', '.dissentappeal']);
  }
  if (sub === 'compoundclaim' || sub === 'claimpool' || sub === 'compound') {
    const lotId = parseInt(ctx.args[1]);
    const mine = w.precedents.filter(x => x.royaltyCompound
      && (x.royaltyPool || 0) > 0
      && (x.appellant === ctx.from || x.appellantName === ctx.u.name)
      && (!lotId || x.lot === lotId));
    const pool = mine.reduce((sum, x) => sum + x.royaltyPool, 0);
    if (!pool)
      return R('Usage: .dissentroyalty compoundclaim [lot#] — claim a compound-marked chain pool with its 10% compound bonus. Compound one: .dissentprecedent compound [lot]');
    const bonus = compoundPoolClaimBonus(pool);
    for (const x of mine) x.royaltyPool = 0;
    j.stones += pool + bonus;
    n.compoundPoolClaims++; n.chainRoyalties += pool + bonus; n.fame += 2;
    w.chronicle2.unshift(`👑⚖️⛓️💎📈 ${ctx.u.name} claimed a compound royalty pool`);
    return R(`👑⚖️⛓️💎📈✨ *COMPOUND-POOL CLAIM — ${ctx.u.name} collects ${pool + bonus} stones* (${pool} pool + ${bonus} compound bonus at 10% — .dissentprecedent compound grew it on every citation), fame +2. Law left compounding pays twice.`,
      ['.dissentprecedent compound', '.dissentappeal royalty']);
  }
  const pools = w.precedents.filter(x => (x.royaltyPool || 0) > 0);
  return R(`👑⚖️📜↩️💎⛓️📈 *DISSENT ROYALTIES / COMPOUND CLAIMS* — precedents on record ${w.dissentAppealPrecedents.length} · royalties collected ${n.dissentRoyalties} stones · compound pools claimed ${n.compoundPoolClaims}\n` +
    (pools.length
      ? pools.map(x => `⛓️ Chain law lot #${x.lot} pool ${x.royaltyPool} for ${x.appellantName}${x.royaltyCompound ? ' 📈 compounding — claim with bonus: .dissentroyalty compoundclaim ' + x.lot : ''}`).join('\n') + '\n'
      : '') +
    `Claim dissent royalties: .dissentroyalty royalty · claim a compound pool (+10% bonus): .dissentroyalty compoundclaim [lot]`,
    ['.dissentroyalty royalty', '.dissentprecedent']);
}, ['dissentlawroyalty', 'compoundclaim']);

// ── Override-lock breaks + combo-chain cashouts ──────────────────────────
cmd('lockbreak', 'Raid override-lock breaks + combo-chain cashouts', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const raid = w.guildRaid;
  if (sub === 'break' || sub === 'unlock') {
    if (!raid) return R('🏷️🌕↩️🔒💥 No raid open. S-tag leader: .guildraid open, then draft: .raiddraft open');
    if (!raid.draft || raid.draft.sealed)
      return R('🏷️🌕↩️🔒💥 Lock breaks land in the curse pick phase — after .raiddraft open, before the leader seals a curse.');
    if (raid.party[ctx.from] === undefined) return R('🏷️🌕↩️🔒💥 Only party members break locks. Join: .guildraid join');
    const id = (ctx.args[1] || '').toLowerCase(), curse = RAID_CURSES[id];
    if (!curse) return R('Usage: .lockbreak break <' + Object.keys(RAID_CURSES).join('|') + '> — break an override lock with two party voices');
    raid.lockedCurses ??= [];
    if (!raid.lockedCurses.includes(id))
      return R(`🏷️🌕↩️🔒💥 The ${curse[1]} carries no override lock to break. Locks: .overridelock lock ${id}`);
    raid.lockBreakVotes ??= {};
    raid.lockBreakVotes[id] ??= {};
    if (raid.lockBreakVotes[id][ctx.from])
      return R(`🏷️🌕↩️🔒💥 Your break voice already stands on the ${curse[1]} (${Object.keys(raid.lockBreakVotes[id]).length}/${OVERRIDE_LOCK_BREAK_VOTES}).`);
    raid.lockBreakVotes[id][ctx.from] = ctx.u.name;
    const votes = Object.keys(raid.lockBreakVotes[id]).length;
    if (votes < OVERRIDE_LOCK_BREAK_VOTES)
      return R(`🗳️🌕↩️🔒💥 *LOCK-BREAK VOICE — ${ctx.u.name} moves to break the lock on the ${curse[1]}* (${votes}/${OVERRIDE_LOCK_BREAK_VOTES}). One more party member breaks it: .lockbreak break ${id}`,
        ['.lockbreak break ' + id, '.overridelock']);
    raid.lockedCurses = raid.lockedCurses.filter(x => x !== id);
    delete raid.lockBreakVotes[id];
    n.overrideLockBreaks++; n.fame += 2;
    w.chronicle2.unshift(`🏷️🌕↩️🔒💥 Override lock broken: the ${curse[1]} answers vetoes again`);
    return R(`🏷️🌕↩️🔒💥✨ *OVERRIDE LOCK BROKEN — the ${curse[1]} is unlocked!* ${OVERRIDE_LOCK_BREAK_VOTES} party voices broke the seal: veto (.curseveto) and counter-veto (.counterveto) law answers it again, breaker fame +2. No seal is forever.`,
      ['.counterveto counter ' + id, '.curseveto veto ' + id]);
  }
  if (sub === 'cashout' || sub === 'cash') {
    if (!raid) return R('🏷️🌟⛓️💎 No raid open. S-tag leader: .guildraid open');
    if (raid.party[ctx.from] === undefined) return R('🏷️🌟⛓️💎 Only party members cash out the chain. Join: .guildraid join');
    const chain = raid.comboChain || 0;
    if (!chain)
      return R('🏷️🌟⛓️💎 No combo chain stands to cash out. Prime a combo and unleash an ultimate to build one: .curseoverride combo → .raiddraft ultimate');
    const payout = comboChainCashout(chain);
    raid.comboChain = 0;
    j.stones += payout; n.comboChainCashouts++; n.fame += 2;
    w.chronicle2.unshift(`🏷️🌟⛓️💎 ${ctx.u.name} cashed out a ${chain}-link combo chain`);
    return R(`🏷️🌟⛓️💎✨ *COMBO-CHAIN CASHOUT — ${ctx.u.name} cashes the ${chain}-link chain for ${payout} stones* (25 a link; the chain ends instead of riding the next ultimate at +${Math.min(15, chain * 3)}% — .raiddraft ultimate composes a standing chain), fame +2. Momentum, banked.`,
      ['.raiddraft ultimate', '.overridelock chain']);
  }
  return R(`🏷️🌕↩️🔒💥🌟⛓️💎 *LOCK BREAKS / CHAIN CASHOUTS* — locks broken by you ${n.overrideLockBreaks} · chains cashed ${n.comboChainCashouts}\n` +
    (raid?.draft
      ? `Draft: 🔒 locked ${(raid.lockedCurses || []).join(', ') || 'none'} · combo chain ${raid.comboChain || 0} link(s) (cashout ${comboChainCashout(raid.comboChain || 0)} stones) · charge ${raid.ultCharge || 0}/${ULTIMATE_CHARGE}\n`
      : 'No raid draft standing. S-tag leader: .guildraid open → .raiddraft open\n') +
    `Break a lock (${OVERRIDE_LOCK_BREAK_VOTES} party voices): .lockbreak break <id> · cash out the chain (25/link): .lockbreak cashout`,
    ['.lockbreak cashout', '.overridelock']);
}, ['unlockcurse', 'chaincashout']);

// ── Forfeit-appeal precedents + stipend tiers ────────────────────────────
cmd('forfeitprecedent', 'Regent forfeit-appeal precedents + whistleblower stipend tiers', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const region = j.region;
  const town = (w.mayors[region] ??= { mayor: null, mayorName: null, termAt: 0, election: null, salaryAt: 0 });
  const treasury = (w.treasuries[region] ??= { balance: 0, ledger: [] });
  if (sub === 'cite' || sub === 'precedent') {
    if (!w.forfeitAppealPrecedents.length)
      return R('🏛️👑⚖️💎🔥↩️📜 No forfeit-appeal precedent stands to cite. An upheld forfeit appeal writes one: .forfeitappeal appeal');
    const record = town.lastBondForfeit;
    if (!record || record.regent !== ctx.from)
      return R('🏛️👑⚖️💎🔥↩️📜 Precedent citation deepens a forfeited regent\'s refund. Your forfeit must stand first: .bondforfeit forfeit');
    if (record.appeal) record.appeal.cited = true;
    else n.forfeitPrecedentCited = true;
    n.forfeitPrecedents++; n.fame += 2;
    return R(`🏛️👑⚖️💎🔥↩️📜✨ *FORFEIT-APPEAL PRECEDENT CITED — ${ctx.u.name} cites ${w.forfeitAppealPrecedents.length} upheld forfeit appeal${w.forfeitAppealPrecedents.length === 1 ? '' : 's'}* (latest ${w.forfeitAppealPrecedents.at(-1).regentName}). An upheld appeal now refunds 60% (${forfeitAppealRefundFor(record.forfeit, true)} of ${record.forfeit} stones — .forfeitappeal vote composes the citation), fame +2.`,
      ['.forfeitappeal appeal', '.bondforfeit']);
  }
  if (sub === 'stipend' || sub === 'tier') {
    if (!whistleProtected(town, ctx.from))
      return R('🏛️👑📖🔔💎⬆️ Stipend tiers stand on protection. Blow the whistle and claim protection first: .removalbond whistle → .bondforfeit protect');
    const tier = town.whistleStipendTier || 1;
    if (tier >= 3)
      return R(`🏛️👑📖🔔💎⬆️ Your stipend already stands at tier 3 (${whistleStipendFor(town)} stones daily — .forfeitappeal stipend composes the tier).`);
    if (n.whistleStipends < tier)
      return R(`🏛️👑📖🔔💎⬆️ Tier ${tier + 1} needs ${tier} stipend${tier === 1 ? '' : 's'} taken (you ${n.whistleStipends}). Claim daily: .forfeitappeal stipend`);
    town.whistleStipendTier = tier + 1;
    n.stipendTiers++; n.citizen.pts += 2; n.citizen.lifetime += 2;
    return R(`🏛️👑📖🔔💎⬆️✨ *STIPEND TIER ${tier + 1} — ${REGIONS[region].name} raises ${ctx.u.name}'s whistleblower stipend to ${whistleStipendFor(town)} stones daily* (treasury ${fmt(treasury.balance)} — .forfeitappeal stipend composes the tier), citizen pts +2. Sustained truth-telling is senior town work.`,
      ['.forfeitappeal stipend', '.bondforfeit protect']);
  }
  return R(`🏛️👑⚖️💎🔥↩️📜🔔⬆️ *FORFEIT PRECEDENTS / STIPEND TIERS — ${REGIONS[region].name}* · treasury ${fmt(treasury.balance)} · precedents on record ${w.forfeitAppealPrecedents.length} · cited by you ${n.forfeitPrecedents} · stipend tier ${town.whistleStipendTier || 1} (${whistleStipendFor(town)}/day) · tiers raised ${n.stipendTiers}\n` +
    `Cite precedent (forfeited regents, refund 60%): .forfeitprecedent cite · raise stipend tier (protected): .forfeitprecedent stipend tier`,
    ['.forfeitprecedent cite', '.forfeitappeal stipend']);
}, ['forfeitlaw', 'stipendtier']);

// ── Reprieve-bond pools + dowry tier-3 ───────────────────────────────────
cmd('reprievepool', 'Stable league reprieve-bond pools + dowry tier-3', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'pool' || sub === 'back') {
    const riderId = ctx.mentions[0];
    const rider = riderId ? ctx.peace.db.users[riderId] : null;
    const amount = parseInt(ctx.args.find(a => /^\d+$/.test(a)));
    if (!rider || !amount || amount < REPRIEVE_POOL_MIN)
      return R(`Usage: .reprievepool pool @rider <stones ${REPRIEVE_POOL_MIN}+> — pool escrowed stones behind a relegated rider's reprieve`);
    const rn = ensureNovel(rider);
    if (!rn.reprievePending)
      return R(`🐎⬆️🕊️💎🤝 ${rider.name} carries no pending reprieve to back. Relegation writes one: .playoffrelegation race`);
    if (j.stones < amount)
      return R(`The bond pool escrows ${amount} stones (you hold ${j.stones}).`);
    j.stones -= amount;
    w.reprieveBondPools ??= {};
    const bondPool = (w.reprieveBondPools[riderId] ??=
      { total: 0, contributors: {}, riderName: rider.name });
    bondPool.total += amount;
    bondPool.contributors[ctx.from] =
      (bondPool.contributors[ctx.from] || 0) + amount;
    n.reprieveBondPools++; n.fame += 2;
    return R(`🐎⬆️🕊️💎🤝✨ *REPRIEVE-BOND POOL — ${ctx.u.name} pools ${amount} stones behind ${rider.name}'s reprieve* (pool ${bondPool.total} from ${Object.keys(bondPool.contributors).length} backer${Object.keys(bondPool.contributors).length === 1 ? '' : 's'}). A reprieve win returns every backer +10% (your ${amount} → ${reprievePoolReturn(amount)} — .reprieve race composes the pool); a loss halves the pool into the next reprieve pool, fame +2.`,
      ['.reprieve join', '.reprievebond bond 100']);
  }
  if (sub === 'dowry' || sub === 'tier3' || sub === 'tier') {
    const mine = w.dowryEscrows[ctx.from];
    const waiting = Object.values(w.dowryEscrows).find(e => e.to === ctx.from);
    const esc = mine || waiting;
    if (!esc)
      return R('🧎💍💰📈⬆️⬆️ No dowry escrow touches your house to raise to tier 3. Escrow, compound and tier one: .leagueplayoff dowry escrow <stones> → .reprieve dowry compound → .reprievebond dowry tier');
    if ((esc.compoundTier || 1) < 2)
      return R(`🧎💍💰📈⬆️⬆️ Tier 3 stands on tier 2. Raise it first: .reprievebond dowry tier`);
    if ((esc.compoundTier || 1) >= 3)
      return R(`🧎💍💰📈⬆️⬆️ The ${esc.amount}-stone dowry already compounds at tier 3 (accrued ${dowryCompoundTierInterest(esc.amount, esc.at, 3)} stones, 2%/day cap 40% — release pays it: .leagueplayoff dowry release).`);
    esc.compoundTier = 3; n.dowryTier3s++;
    return R(`🧎💍💰📈⬆️⬆️✨ *DOWRY TIER 3 — the ${esc.amount}-stone escrow from ${esc.fromHouse} to ${esc.toHouse} now compounds at 2% a day, capped 40%* (accrued ${dowryCompoundTierInterest(esc.amount, esc.at, 3)} stones vs ${dowryCompoundTierInterest(esc.amount, esc.at, 2)} at tier 2). Release pays the deepest interest into the dowry total household training reads: .leagueplayoff dowry release`,
      ['.leagueplayoff dowry release', '.reprievebond dowry tier']);
  }
  const pools = Object.entries(w.reprieveBondPools || {});
  return R(`🐎⬆️🕊️💎🤝🧎💍📈⬆️ *REPRIEVE POOLS / DOWRY TIER-3* — your ${n.leaguePts} league pts${n.reprievePending ? ` · 🕊️ reprieve pending +${n.reprievePending} pts` : ''} · pools backed by you ${n.reprieveBondPools} · tier-3 dowries ${n.dowryTier3s}\n` +
    (pools.length
      ? pools.map(([, bp]) => `🤝 Pool ${bp.total} stones behind ${bp.riderName} (${Object.keys(bp.contributors).length} backers)`).join('\n') + '\n'
      : '') +
    `Pool behind a rider (${REPRIEVE_POOL_MIN}+, win +10%): .reprievepool pool @rider <stones> · raise a tier-2 dowry to tier 3 (2%/day cap 40%): .reprievepool dowry tier3`,
    ['.reprievepool pool', '.reprieve join']);
}, ['bondpool', 'dowrytier3']);

// ── Royalty-precedent royalties + lineage schools ────────────────────────
cmd('lineageschool', 'Patent royalty-precedent royalties + master lineage schools', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'royalty' || sub === 'claim') {
    const mine = w.royaltyAppealPrecedents.filter(x =>
      (x.royaltyPool || 0) > 0
      && (x.holder === ctx.from || x.holderName === ctx.u.name));
    const total = mine.reduce((sum, x) => sum + x.royaltyPool, 0);
    if (!total)
      return R(`☠️📜⚖️↩️💎 No royalty-precedent royalties wait in your name. Citations of your royalty law pay ${ROYALTY_PRECEDENT_ROYALTY} stones each into its pool: .royaltyprecedent cite`);
    for (const x of mine) x.royaltyPool = 0;
    j.stones += total; n.royaltyRoyalties += total; n.fame += 2;
    w.chronicle2.unshift(`☠️📜⚖️↩️💎 ${ctx.u.name} claimed royalty-precedent royalties`);
    return R(`☠️📜⚖️↩️💎✨ *ROYALTY-PRECEDENT ROYALTIES — ${ctx.u.name} collects ${total} stones* from ${mine.length} cited royalty precedent${mine.length === 1 ? '' : 's'} (${ROYALTY_PRECEDENT_ROYALTY} a citation — .royaltyprecedent cite composes the royalty), fame +2.`,
      ['.royaltyprecedent cite', '.royaltyappeal']);
  }
  if (sub === 'school' || sub === 'found' || sub === 'join') {
    const strain = ctx.args.map(a => a.toLowerCase())
      .find(a => POISON_STRAINS[a]);
    if (!strain)
      return R('Usage: .lineageschool school <' + Object.keys(POISON_STRAINS).join('|') + '> — found your strain school (master/lineage) or take a seat in the standing one');
    const variant = POISON_STRAINS[strain];
    w.lineageSchools ??= {};
    const school = w.lineageSchools[strain];
    n.vaccine.school ??= {};
    if (n.vaccine.school[strain])
      return R(`💉🧬👑🎓🏫 You already hold a ${variant[1]} school seat (${n.vaccine.school[strain].founderName}'s school; resistance ${Math.round(poisonResistanceFor(n, strain) * 100)}% total — .poisoncraft strike composes it).`);
    if (!school) {
      if (!n.vaccine.masters?.[strain] && !n.vaccine.lineage?.[strain])
        return R(`💉🧬👑🎓🏫 Founding a ${variant[1]} school needs mastery or lineage. Master the course (.royaltysuit master ${strain}) or be taught (.royaltyappeal teach) first.`);
      if (!spendEnergy(j, 15)) return R(`⚡ Need 15 energy to found a school (have ${j.energy}).`);
      w.lineageSchools[strain] = { founder: ctx.from,
        founderName: ctx.u.name, students: { [ctx.from]: ctx.u.name },
        at: Date.now() };
      n.vaccine.school[strain] = { founder: ctx.from,
        founderName: ctx.u.name, at: Date.now() };
      n.lineageSchools++; n.fame += 5;
      w.chronicle2.unshift(`💉🧬👑🎓🏫 ${ctx.u.name} founded the ${variant[1]} lineage school`);
      return R(`💉🧬👑🎓🏫✨ *LINEAGE SCHOOL FOUNDED — ${ctx.u.name} opens the ${variant[1]} school!* Your seat deepens resistance against ${variant[1]}-coated weapons to ${Math.round(poisonResistanceFor(n, strain) * 100)}% total (+1% school — .poisoncraft strike composes it); students take seats: .lineageschool school ${strain}, fame +5. A lineage becomes an institution.`,
        ['.lineageschool school ' + strain, '.royaltyprecedent lineage']);
    }
    if (!n.vaccine.level)
      return R(`💉🧬👑🎓🏫 A school seat roots in a vaccine course. Vaccinate first: .patentsuit vaccine`);
    if (!spendEnergy(j, 10)) return R(`⚡ Need 10 energy to take a school seat (have ${j.energy}).`);
    school.students[ctx.from] = ctx.u.name;
    n.vaccine.school[strain] = { founder: school.founder,
      founderName: school.founderName, at: Date.now() };
    n.lineageSchools++; n.fame += 3;
    return R(`💉🧬👑🎓🏫✨ *SCHOOL SEAT TAKEN — ${ctx.u.name} joins ${school.founderName}'s ${variant[1]} lineage school* (${Object.keys(school.students).length} seats). Resistance against ${variant[1]}-coated weapons now ${Math.round(poisonResistanceFor(n, strain) * 100)}% total (+1% school — .poisoncraft strike composes it), fame +3.`,
      ['.poisoncraft', '.royaltyprecedent lineage']);
  }
  const schools = Object.entries(w.lineageSchools || {});
  return R(`☠️📜⚖️↩️💎💉🧬🏫 *ROYALTY ROYALTIES / LINEAGE SCHOOLS* — precedents on record ${w.royaltyAppealPrecedents.length} · royalties collected ${n.royaltyRoyalties} stones · school seats ${n.lineageSchools}\n` +
    (schools.length
      ? schools.map(([id, sc]) => `🏫 ${POISON_STRAINS[id][1]} school by ${sc.founderName} (${Object.keys(sc.students).length} seats) — join: .lineageschool school ${id}`).join('\n') + '\n'
      : 'No lineage school stands yet — a master founds one.\n') +
    `Claim royalty royalties: .lineageschool royalty · found/join a school: .lineageschool school <strain>`,
    ['.lineageschool royalty', '.lineageschool school venom']);
}, ['royaltylawroyalty', 'schoolhouse']);

// ── Reunion dividends + lending-fee auctions ─────────────────────────────
cmd('reuniondividend', 'Pet syndicate reunion dividends + seat lending-fee auctions', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'dividend' || sub === 'pay') {
    const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[1]))
      || w.studSyndicates.find(x => x.members[ctx.from] && x.reunited
          && !x.reunionDividendPaid);
    if (!lot)
      return R('Usage: .reuniondividend dividend <syndicateLot#> — pay a reunited syndicate\'s reunion dividend. Reunions: .splitreunion reunite <lot>');
    if (!lot.members[ctx.from])
      return R(`🐾🤝↩️💎 You hold no seat in syndicate #${lot.id}. Buy in: .gen10syndicate join ${lot.id}`);
    if (!lot.reunited || lot.reunionDividendPaid)
      return R(`🐾🤝↩️💎 Syndicate #${lot.id} carries no unpaid reunion dividend. A split-off reunion writes one: .splitreunion reunite <splitLot>`);
    const members = Object.keys(lot.members);
    const total = reunionDividend(lot.dividendPool || 0);
    const share = Math.floor(total / Math.max(1, members.length));
    if (share < 1)
      return R(`🐾🤝↩️💎 The dividend pool (${lot.dividendPool || 0}) is too thin for a reunion dividend. Hires fill it: .gen10syndicate hire ${lot.id}`);
    lot.dividendPool -= share * members.length;
    lot.reunionDividendPaid = true;
    for (const id of members) {
      const member = ctx.peace.db.users[id];
      if (member) ensureJ(member).stones += share;
    }
    n.reunionDividends += share; n.fame += 3;
    w.chronicle2.unshift(`🐾🤝↩️💎 Syndicate #${lot.id} paid its reunion dividend`);
    return R(`🐾🤝↩️💎✨ *REUNION DIVIDEND — syndicate #${lot.id} (${lot.stud.name}) pays ${share} stones to each of ${members.length} reunited shareholders* (10% of the pool; remainder ${lot.dividendPool} stays pooled — hire splits compose the reunited seats), fame +3. Coming home pays.`,
      ['.gen10syndicate hire ' + lot.id, '.splitreunion']);
  }
  if (sub === 'auction' || sub === 'feeauction') {
    const action = (ctx.args[1] || '').toLowerCase();
    const lot = w.studSyndicates.find(x => x.id === parseInt(ctx.args[2]));
    if (!lot || !['open', 'bid', 'close'].includes(action))
      return R('Usage: .reuniondividend auction open|bid|close <syndicateLot#> [stones] — auction a seat loan; the winning bid pays the lender as the lending fee');
    lot.seatLoanAuction ??= null;
    if (action === 'open') {
      if (!lot.members[ctx.from])
        return R(`🐾🤝🪑🔨 You hold no seat in syndicate #${lot.id} to auction. Buy in: .gen10syndicate join ${lot.id}`);
      lot.seatLoans ??= {};
      if (lot.seatLoans[ctx.from])
        return R(`🐾🤝🪑🔨 Your seat in syndicate #${lot.id} already stands lent to ${lot.seatLoans[ctx.from].borrowerName}.`);
      if (lot.seatLoanAuction)
        return R(`🐾🤝🪑🔨 A seat-loan auction already stands on syndicate #${lot.id} (${lot.seatLoanAuction.lenderName}'s seat). Bid: .reuniondividend auction bid ${lot.id} <stones>`);
      lot.seatLoanAuction = { lender: ctx.from, lenderName: ctx.u.name,
        bids: {}, at: Date.now() };
      n.lendingFeeAuctions++; n.fame += 2;
      return R(`🐾🤝🪑🔨✨ *LENDING-FEE AUCTION OPEN — ${ctx.u.name}'s syndicate #${lot.id} seat (${lot.stud.name}, weight ×${syndicateWeightFor(lot, ctx.from)}) stands for loan auction.* Non-members bid escrowed stones: .reuniondividend auction bid ${lot.id} <stones> · lender closes: .reuniondividend auction close ${lot.id}. The winning bid pays the lender as the lending fee; the winner borrows the seat fee-marked for the next hire.`,
        ['.reuniondividend auction bid ' + lot.id + ' 100', '.splitreunion']);
    }
    const auction = lot.seatLoanAuction;
    if (!auction)
      return R(`🐾🤝🪑🔨 No seat-loan auction stands on syndicate #${lot.id}. A seat holder opens one: .reuniondividend auction open ${lot.id}`);
    if (action === 'bid') {
      const amount = parseInt(ctx.args[3]);
      if (!amount || amount < 10)
        return R(`Usage: .reuniondividend auction bid ${lot.id} <stones 10+>`);
      if (lot.members[ctx.from])
        return R(`🐾🤝🪑🔨 Seat holders do not bid for a loan of their own syndicate #${lot.id}.`);
      const credit = auction.bids[ctx.from]?.amount || 0;
      if (j.stones < amount - credit)
        return R(`The bid escrows ${amount} stones${credit ? ` (your ${credit} standing bid credited)` : ''} (you hold ${j.stones}).`);
      j.stones -= amount - credit;
      auction.bids[ctx.from] = { amount, name: ctx.u.name };
      return R(`🐾🤝🪑🔨 *LENDING-FEE BID — ${ctx.u.name} bids ${amount} stones* for ${auction.lenderName}'s syndicate #${lot.id} seat loan (${Object.keys(auction.bids).length} bidder${Object.keys(auction.bids).length === 1 ? '' : 's'}). Lender closes: .reuniondividend auction close ${lot.id}`,
        ['.reuniondividend auction close ' + lot.id]);
    }
    // close
    if (auction.lender !== ctx.from)
      return R(`🐾🤝🪑🔨 Only the lender (${auction.lenderName}) closes the seat-loan auction on syndicate #${lot.id}.`);
    const bids = Object.entries(auction.bids)
      .sort((a, b) => b[1].amount - a[1].amount);
    if (!bids.length) {
      lot.seatLoanAuction = null;
      return R(`🐾🤝🪑🔨 The seat-loan auction on syndicate #${lot.id} closes unbid — the seat stays home. Lend it direct: .splitreunion lendfee ${lot.id} @borrower`);
    }
    const [winnerId, winning] = bids[0];
    for (const [id, bid] of bids.slice(1)) {
      const loser = ctx.peace.db.users[id];
      if (loser) ensureJ(loser).stones += bid.amount;
    }
    lot.seatLoanAuction = null;
    lot.seatLoans ??= {};
    lot.seatLoans[ctx.from] = { borrower: winnerId,
      borrowerName: winning.name, fee: true, auction: true,
      at: Date.now() };
    j.stones += winning.amount;
    n.seatLendingFees += winning.amount; n.seatLoans++; n.fame += 3;
    w.chronicle2.unshift(`🐾🤝🪑🔨 ${winning.name} won a seat-loan auction on syndicate #${lot.id}`);
    return R(`🐾🤝🪑🔨✨ *LENDING-FEE AUCTION CLOSED — ${winning.name} wins ${ctx.u.name}'s syndicate #${lot.id} seat loan at ${winning.amount} stones*, paid to the lender as the lending fee (losers refunded whole). The next hire's split pays ${winning.name} minus the 10% fee skimmed back to ${ctx.u.name} (both hire paths compose the fee-marked loan), fame +3. Buyers: .gen10syndicate hire ${lot.id}`,
      ['.gen10syndicate hire ' + lot.id, '.splitreunion']);
  }
  const lots = w.studSyndicates.filter(l => l.members[ctx.from]);
  return R(`🐾🤝↩️💎🪑🔨 *REUNION DIVIDENDS / FEE AUCTIONS* — reunion dividends taken ${n.reunionDividends} stones · fee auctions opened ${n.lendingFeeAuctions} · lending fees earned ${n.seatLendingFees}\n` +
    (lots.length
      ? lots.map(l => `#${l.id} ${l.stud.name} · pool ${l.dividendPool || 0}${l.reunited && !l.reunionDividendPaid ? ` · 🤝 reunion dividend ${reunionDividend(l.dividendPool || 0)} unpaid — pay: .reuniondividend dividend ${l.id}` : ''}${l.seatLoanAuction ? ` · 🔨 seat-loan auction by ${l.seatLoanAuction.lenderName}` : ''}`).join('\n') + '\n'
      : 'You hold no syndicate seat. Pool blood: .gen10syndicate\n') +
    `Pay a reunion dividend: .reuniondividend dividend <lot> · auction a seat loan: .reuniondividend auction open|bid|close <lot> [stones]`,
    ['.reuniondividend dividend', '.splitreunion']);
}, ['reunionpay', 'feeauction']);

// ── Resonance tiers + yield compounding ──────────────────────────────────
cmd('resonancetier', 'Hunter guild hall resonance tiers + reinvestment yield compounding', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const hall = w.hunterHall;
  hall.upgrades ??= {};
  const pool = w.underwritingPool;
  if (sub === 'tier' || sub === 'deepen' || sub === 'resonate') {
    if (!n.hunterGuild) return R('🎯🏛️👑🎼🔔⬆️ Resonance tiers are guild work. Join: .hunterguild join');
    if (!hall.capstoneResonance)
      return R('🎯🏛️👑🎼🔔⬆️ Tier 2 stands on resonance. Wake it first: .synergyresonance resonate');
    if ((hall.capstoneResonanceTier || 1) >= 2)
      return R(`🎯🏛️👑🎼🔔⬆️ The hall already resonates at tier 2 (+${Math.round(capstoneSynergyRate(hall) * 100)}% claim bond bonus — .vendettaboard claim composes it).`);
    hall.capstoneResonanceTier = 2;
    n.resonanceTiers++; n.hunterPts += 8; w.hunterGuild.pts += 8;
    w.chronicle2.unshift('🎯🏛️👑🎼🔔⬆️ Guild hall resonance deepened to tier 2');
    return R(`🎯🏛️👑🎼🔔⬆️✨ *RESONANCE TIER 2 — the Lv${hall.level} guild hall's chord deepens!* Claimed hunts now bank +20% bond bonus (was +15% resonating — .vendettaboard claim composes the tier). Hunter standing +8.`,
      ['.hallcapstone', '.synergyresonance']);
  }
  if (sub === 'compound' || sub === 'yield') {
    const stake = pool.contributors?.[ctx.from] || 0;
    const prior = pool.reinvestedBy?.[ctx.from] || 0;
    if (!stake)
      return R('🎯🛡️💎📈📈 Only pool contributors compound yields. Fund the pool: .hallpool pool contribute <stones>');
    if (prior < 1)
      return R('🎯🛡️💎📈📈 Yield compounding stands on a prior reinvestment. Reinvest a dividend first: .synergytier reinvest');
    pool.yieldCompoundBy ??= {};
    if (pool.yieldCompoundBy[ctx.from])
      return R(`🎯🛡️💎📈📈 Your yield already compounds (${prior} reinvestment${prior === 1 ? '' : 's'} — the next dividend yields +${Math.round((Math.pow(1.1, prior) - 1) * 100)}% — .synergytier reinvest / .capstonesynergy dividend compose it).`);
    pool.yieldCompoundBy[ctx.from] = true;
    n.yieldCompounds++; n.hunterPts += 4; w.hunterGuild.pts += 4;
    return R(`🎯🛡️💎📈📈✨ *YIELD COMPOUNDING — ${ctx.u.name}'s reinvestment yield now compounds* across ${prior} prior reinvestment${prior === 1 ? '' : 's'}: the next dividend yields +${Math.round((Math.pow(1.1, prior) - 1) * 100)}% instead of a flat +10%, drawn or folded (.capstonesynergy dividend / .synergytier reinvest compose it). Standing +4.`,
      ['.synergytier reinvest', '.capstonesynergy dividend']);
  }
  const ratio = poolSolvencyRatio(pool, w.bounties);
  return R(`🎯🏛️👑🎼🔔⬆️🛡️💎📈📈 *RESONANCE TIERS / YIELD COMPOUNDING* — hall Lv${hall.level}/5 · capstones ${capstoneCount(hall)}/${Object.keys(HALL_UPGRADES).length} · synergy ${hall.capstoneSynergy ? `tier ${hall.capstoneSynergyTier || 1}${hall.capstoneResonance ? ` 🔔 RESONATING tier ${hall.capstoneResonanceTier || 1}` : ''} (+${Math.round(capstoneSynergyRate(hall) * 100)}% claim bond bonus)` : 'silent (.capstonesynergy synergy)'} · pool ${pool.balance} stones · solvency ${ratio} (${poolSolvencyGrade(ratio)}) · your stake ${pool.contributors?.[ctx.from] || 0} · reinvestments ${pool.reinvestedBy?.[ctx.from] || 0}${pool.yieldCompoundBy?.[ctx.from] ? ' 📈 yield compounding' : ''} · yields earned ${n.reinvestmentYields}\n` +
    `Deepen resonance to tier 2 (+20%): .resonancetier tier · compound your yield: .resonancetier compound`,
    ['.resonancetier tier', '.resonancetier compound', '.synergyresonance']);
}, ['deepenresonance', 'yieldcompound']);

// ── Sunset-appeal precedents + panel-royalty compounding ─────────────────
cmd('sunsetprecedent', 'Heir-war sunset-appeal precedents + panel-royalty compounding', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'cite' || sub === 'precedent') {
    if (!w.sunsetAppealPrecedents.length)
      return R('👑🌑🕊️🔄📜🌇↩️📜 No sunset-appeal precedent stands to cite. An upheld sunset appeal writes one: .sunsetappeal appeal');
    const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
    if (!treaty?.lastRenewalSunset || treaty.renewalRatified)
      return R('👑🌑🕊️🔄📜🌇↩️📜 Precedent citation deepens a sunset appeal. A sunset renewal must stand first: .renewalsunset sunset');
    if (!n.heirFaction)
      return R('👑🌑🕊️🔄📜🌇↩️📜 Sunset precedents are succession-camp business. Join: .heirfaction join true|rival');
    if (treaty.sunsetPrecedentCited)
      return R('👑🌑🕊️🔄📜🌇↩️📜 Sunset precedent already cited on this sunset — both camps appeal to restore it plus a further day: .sunsetappeal appeal');
    treaty.sunsetPrecedentCited = true;
    n.sunsetPrecedents++; n.fame += 2;
    return R(`👑🌑🕊️🔄📜🌇↩️📜✨ *SUNSET-APPEAL PRECEDENT CITED — ${ctx.u.name} cites ${w.sunsetAppealPrecedents.length} upheld sunset appeal${w.sunsetAppealPrecedents.length === 1 ? '' : 's'}* (latest ${w.sunsetAppealPrecedents.at(-1).trueName} × ${w.sunsetAppealPrecedents.at(-1).rivalName}). The restoration now returns a further ${SUNSET_PRECEDENT_BONUS_DAYS} day of extension (.sunsetappeal appeal composes the citation), fame +2.`,
      ['.sunsetappeal appeal', '.renewalsunset']);
  }
  if (sub === 'compound' || sub === 'royaltycompound') {
    const mine = w.authPanelPrecedents.find(x =>
      x.candidate === ctx.from || x.candidateName === ctx.u.name);
    if (!mine)
      return R('🕊️🔏⚖️↩️📜💎📈 Panel-royalty compounding marks your own panel law. Win a panel appeal first: .renewalratify auth appeal');
    if (mine.royaltyCompound)
      return R(`🕊️🔏⚖️↩️📜💎📈 Your panel pool (${mine.royaltyPool || 0} stones) already compounds — each citation grows it 10% atop the royalty (.renewalsunset precedent cite composes the growth). Claim: .sunsetappeal royalty`);
    mine.royaltyCompound = true;
    n.panelRoyaltyCompounds++; n.fame += 2;
    return R(`🕊️🔏⚖️↩️📜💎📈✨ *PANEL-ROYALTY COMPOUNDING — ${ctx.u.name}'s panel pool (${mine.royaltyPool || 0} stones) now compounds*: every citation pays the ${PANEL_PRECEDENT_ROYALTY}-stone royalty plus 10% growth on the standing pool (.renewalsunset precedent cite composes it), fame +2. Claim: .sunsetappeal royalty`,
      ['.renewalsunset precedent cite', '.sunsetappeal royalty']);
  }
  const treaty = w.heirTreaty && w.heirTreaty.until > Date.now() ? w.heirTreaty : null;
  const royalties = w.authPanelPrecedents.filter(x => (x.royaltyPool || 0) > 0);
  return R(`👑🌑🕊️🔄📜🌇↩️📜🔏💎📈 *SUNSET PRECEDENTS / PANEL COMPOUNDING* — precedents on record ${w.sunsetAppealPrecedents.length} · cited by you ${n.sunsetPrecedents} · panel pools compounded ${n.panelRoyaltyCompounds} · panel royalties collected ${n.panelRoyalties} stones\n` +
    (treaty
      ? `🕊️ Treaty ${treaty.trueName} × ${treaty.rivalName} until ${new Date(treaty.until).toDateString()} — ${treaty.renewalRatified ? '📜 renewal RATIFIED' : treaty.lastRenewalSunset ? `🌇 renewal SUNSET${treaty.sunsetPrecedentCited ? ' · precedent cited (+1 day on restore)' : ' — cite precedent: .sunsetprecedent cite'}` : 'renewal unratified'}; breach fine ${treatyFinePts(treaty)} pts\n`
      : 'No treaty live. Propose peace: .heirpact treaty propose\n') +
    (royalties.length
      ? royalties.map(x => `📜 Panel law by ${x.candidateName} royalty pool ${x.royaltyPool}${x.royaltyCompound ? ' 📈 compounding' : ' — candidate compounds: .sunsetprecedent compound'}`).join('\n') + '\n'
      : '') +
    `Cite sunset precedent (+1 day): .sunsetprecedent cite · compound your panel pool: .sunsetprecedent compound`,
    ['.sunsetprecedent cite', '.sunsetappeal appeal']);
}, ['sunsetlaw', 'panelcompound']);


export const NOVEL_COMMANDS = C;
