// Novel wave-8 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): sectregalia, raidbanphase, mayortax, mountrace, patentsuit, petsource, hunterrank, heirpact.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave8(cmd, deps) {
  const { APPEAL_PANEL, AUTH_FEE, CITIZEN_TIERS, CURSE_RITE_CRYSTALS, CURSE_RITE_MEMBERS, DAY, DECREES, HEIR_FACTIONS, HOUSEHOLD_RANKS, HUNTER_RANKS, IMMORTAL_SECTS, R, RAID_CURSES, RAID_ULTIMATES, REGALIA, REGENT_TERM_LIMIT, REGIONS, SECT_DECREES, TAX_BRACKETS, TREATY_DAYS, appealBond, authFeeFor, authenticationScore, bountyBondBonus, bracketTax, capStat, citationChainSurcharge, citationSurcharge, citizenTier, crystalGate, dissentBondDiscount, dowryTrainBonus, energyWall, ensureJ, ensureNovel, escrowGate, fmt, gen6Form, gen7Form, heirDuelPower, householdPower, householdTrainGain, hunterPayoutRate, hunterRankTierFor, marriageTrainBonus, memoryGuard, mountRaceSpeed, noteCleansing, patentActive, patentExpiryLabel, patentSuitDamages, pedigreeStudFloor, pedigreeValue, poisonResistanceFor, precedentBond, priceGate, recordProvenance, regaliaPower, regentGoverns, regentTermBarred, riteGate, seatLendingFee, seatRegent, sectDecreeActive, sourceFusionPower, sourceStudPower, spendEnergy, stoneGate, syncOffspring, syndicateSeatPayee, syndicateShare, syndicateWeightedShare, taxRateFor, vaccineResistance, world } = deps;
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
      return stoneGate(j, piece[2], `Forging the ${piece[1]}`, `.sectregalia forge ${id}`);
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
      return riteGate(j, 'Issuing a sect decree', `.sectregalia decree ${id}`, [
        { label: 'native merit', kind: 'nativemerit', have: n.immortalSect.merit, need: 30 }], n);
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
      return escrowGate(j, bond, `Appealing lot #${lotId} (twice the escrow bond)`, '.sectregalia');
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
      return crystalGate(j, n, CURSE_RITE_CRYSTALS, `The curse-breaking rite`, '.raidbanphase');
    if (!spendEnergy(j, 15)) return energyWall(ctx, j, 15, 'The rite');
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
    if (ctx.botJid && ctx.mentions[0] === ctx.botJid) return R('🐎 Peace itself keeps no mount — nothing challenged, no stake escrowed. Challenge a rider: .mountrace challenge @user');
    const mount = myMount();
    if (!mount) return R('🐎 No mount in your stable. A mutated beast takes saddle form: .mutlineage mount');
    const tn = ensureNovel(target);
    if (!tn.offspring.some(o => o.mount))
      return R(`🐎 ${target.name} keeps no mount. They saddle a mutated beast first: .mutlineage mount`);
    const stake = Math.max(0, parseInt(ctx.args.find(a => /^\d+$/.test(a))) || 0);
    if (j.stones < stake) return escrowGate(j, stake, `Stake`, '.mountrace');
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
    const challenger = ctx.peace.db.users[race.challenger];
    if (sub === 'decline') { delete w.mountRaces[race.id];
      if (challenger) ensureJ(challenger).stones += race.stake;
      return R(`🐎 ${ctx.u.name} declines the mount race — stake refunded to ${race.challengerName}. The stable keeps its secrets.`);
    }
    // servercap32: validate before deleting — a failed accept used
    // to destroy the race and the challenger's escrowed stake.
    if (!challenger || race.challenger === ctx.botJid) { delete w.mountRaces[race.id];
      return R('🐎 The challenger has vanished from the world. Race void — no stake matched, nothing taken.'); }
    const mount = myMount();
    if (!mount) return R('🐎 Your mount is gone. Saddle another: .mutlineage mount. The race stands.');
    if (j.stones < race.stake) { const g = stoneGate(j, race.stake, 'Matching the mount-race stake', `.mountrace accept ${race.id}`); g.text += ' The race stands — or decline it.'; return g; }
    const cj = ensureJ(challenger), cn = ensureNovel(challenger);
    const theirMount = cn.offspring.filter(o => o.mount)
      .sort((a, b) => mountRaceSpeed(b, cj) - mountRaceSpeed(a, cj))[0];
    if (!theirMount) return R(`🐎 ${race.challengerName} keeps no mount now. The race stands until they saddle one or you decline.`);
    if (!spendEnergy(j, 15)) return energyWall(ctx, j, 15, 'Race', 'The race stands.');
    delete w.mountRaces[race.id];
    j.stones -= race.stake;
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
        return crystalGate(j, n, 6, `Founding a household`, '.mountrace');
      n.beastCrystals -= 6;
      n.household = { name, level: 1, at: Date.now() };
      n.fame += 6;
      return R(`🧎🏠✨ *SERVANT HOUSEHOLD FOUNDED — ${name}* (Lv1, ${j.servants.length} servants, house power ${householdPower(j)}), fame +6. The house trains as one: .mountrace household train — every servant-form beast and servant grows together.`,
        ['.mountrace household train', '.servant']);
    }
    if (action === 'train') {
      if (!n.household) return R('🧎🏠 No household founded. Found one: .mountrace household found <name>');
      if (n.beastCrystals < 3)
        return crystalGate(j, n, 3, `Household training`, '.mountrace');
      if (!spendEnergy(j, 20)) return energyWall(ctx, j, 20, 'Drill the house');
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
      return R(`☠️📜 *${patent.name}* expired ${patentExpiryLabel(patent)} — public formula, no infringement to sue over. Renew it: .patentterm renew ${patent.name}`);
    if (ctx.mentions[0] === ctx.from) return R('☠️📜 Suing yourself over your own formula is just accounting.');
    if (ctx.botJid && ctx.mentions[0] === ctx.botJid) return R('☠️📜 Peace itself brews nothing unlicensed — no suit filed, no bond escrowed. Sue a brewer: .patentsuit sue @user <patent>');
    if (Object.values(w.patentSuits).some(s => s.plaintiff === ctx.from || s.defendant === ctx.from))
      return R('☠️📜 A patent suit already waits on you. Answer it: .patentsuit answer <id>');
    if (j.stones < 50) return escrowGate(j, 50, `Filing an infringement suit`, '.patentsuit');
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
      return riteGate(j, 'Vaccination (herbs with the antidote dose)', '.patentsuit vaccine', [
      { label: 'herbs', kind: 'herbs', have: j.mats.herbs, need: 6 }], n);
    if (!spendEnergy(j, 12)) return energyWall(ctx, j, 12, 'Patent infringement suits + poison resistance vaccines');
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
      return crystalGate(j, n, 60, `Source fusion`, '.petsource');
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
      if (j.stones < 200) return stoneGate(j, 200, `Syndicate #${lot.id} share`, `.petsource syndicate join ${lot.id}`);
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
        return priceGate(j, lot.price,
          `Syndicate hire #${lot.id} (${lot.stud.name}, pedigree ${lot.stud.pedigree})`,
          `.petsource syndicate hire ${lot.id}`,
          'The fee splits among shareholders; your gen5 mates origin blood and the child carries it.');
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
    if (!spendEnergy(j, 20)) return energyWall(ctx, j, 20, 'The promotion trial');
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
    if (j.stones < amount) return escrowGate(j, amount, `Bond`, '.hunterrank');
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
      if (!spendEnergy(j, 12)) return energyWall(ctx, j, 12, 'Read a past life');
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
}
