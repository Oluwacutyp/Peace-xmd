// Novel wave-9 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): heirset, cursephase, taxappeal, stablebreed, patentmarket, petdao, hunterhall, treatylaw.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave9(cmd, deps) {
  const { AUTH_APPEAL_BOND, CITIZEN_TIERS, CURSE_BAN_LIMIT, CURSE_TRANSFER_CRYSTALS, CURSE_TRANSFER_MEMBERS, DAY, HEIR_FACTIONS, HOUSEHOLD_RANKS, HUNTER_RANKS, IMMORTAL_SECTS, LICENSE_MARKET_FEE, R, RAID_CURSES, REGALIA, REGALIA_SET_BONUSES, REGENT_TERM_LIMIT, REGIONS, SECT_DECREES, SUCCESSION_GATES, TAX_APPEAL_SUPPORTERS, VACCINE_BOOSTER_MAX, authenticationScore, capStat, citizenTier, crystalGate, daoFusionPower, energyWall, ensureJ, ensureNovel, escrowGate, fmt, gen8Form, hallLevelFor, heirDuelPower, householdPower, householdTrainGain, hunterPayoutRate, lineageDepth, mountRaceSpeed, noteCleansing, patentActive, patentExpiryLabel, pedigreeValue, poisonResistanceFor, priceGate, regaliaPower, regaliaSetBonus, regencyVoteWeight, regentTermBarred, riteGate, seatRegent, spendEnergy, stableFoalPower, stoneGate, successionGateScore, syncOffspring, syndicateShare, taxAppealRefund, treatyFinePts, underwritingCover, underwritingFee, vaccineResistance, world } = deps;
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
      return riteGate(j, `The ${label}`, '.heirset trial', [
        { label: 'native merit', kind: 'nativemerit', have: n.immortalSect.merit, need: 10 }], n);
    if (!spendEnergy(j, 15)) return energyWall(ctx, j, 15, `The ${label}`);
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
      return crystalGate(j, n, CURSE_TRANSFER_CRYSTALS, `The transfer rite`, '.cursephase');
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
  return R(`🏛️🧾⚖️👑 *TAX APPEALS / REGENCY ELECTIONS — ${REGIONS[region].name}* · treasury ${fmt(treasury.balance)} · regent ${town.regent ? `*${town.regentName}*` : 'none'} · your appeals won ${n.taxAppeals}${typeof n.taxReliefUntil === 'number' && Number.isFinite(n.taxReliefUntil) && n.taxReliefUntil > Date.now() && n.taxReliefUntil <= Date.now() + 31 * DAY ? ' · bracket relief live (next levy halved)' : ''}\n` +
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
      return crystalGate(j, n, 8, `Stable breeding`, '.stablebreed');
    if (!spendEnergy(j, 20)) return energyWall(ctx, j, 20, 'Work the stable');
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
        return crystalGate(j, n, cost, `Household promotion`, '.stablebreed');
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
      return R(`☠️📜 *${patent.name}* expired ${patentExpiryLabel(patent)} — public formula needs no license. Renew it: .patentterm renew ${patent.name}`);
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
      return priceGate(j, listing.price,
        `License #${listing.id} (${listing.patent})`,
        `.patentmarket buy ${listing.id}`,
        'Licensed brews under the patent pay no royalty and leave no infringement evidence; the holder nets the price less the market fee.');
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
      return riteGate(j, 'A vaccine booster (herbs with the antidote dose)', '.patentmarket booster', [
      { label: 'herbs', kind: 'herbs', have: j.mats.herbs, need: 10 }], n);
    if (!spendEnergy(j, 12)) return energyWall(ctx, j, 12, 'Patent licensing markets + vaccine boosters');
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
      return crystalGate(j, n, 100, `Dao fusion`, '.petdao');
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
        return stoneGate(j, listing.price, `Share #${listing.id} (syndicate #${lot.id}, ${lot.stud.name})`, `.petdao share buy ${listing.id}`);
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
      return priceGate(j, amount, `Guild-hall contribution`,
        `.hunterhall contribute ${amount}`,
        `Every 1000 stones of fund raises the hall a level (now Lv${hall.level}, fund ${hall.fund}) and contracted bounty payout with it.`);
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
      return escrowGate(j, cover, `Underwriting bounty #${bounty.id} (cover escrow)`, '.hunterhall');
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
      if (!spendEnergy(j, 12)) return energyWall(ctx, j, 12, 'Re-read a past life');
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
      return escrowGate(j, AUTH_APPEAL_BOND, `Appealing a stamp`, '.treatylaw');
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
}
