// Novel wave-6 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): heirduel, raidhard, mayorlaw, mutbreed, antiduel, petprimordial, vendettaboard, heirfaction.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave6(cmd, deps) {
  const { ANTIDOTE_RECIPES, BUILDINGS, DAY, HEIR_FACTIONS, IMMORTAL_RANKS, IMMORTAL_SECTS, IMMUNITY_QUESTS, IMPEACH_THRESHOLD, MAYOR_TERM_LIMIT, R, RAID_AFFIXES, REALMS, REGIONS, antidotePotency, attributes, bodyPower, bountyBondBonus, buildingCondition, capStat, capstoneSynergyBonus, citizenTier, crystalGate, energyWall, ensureJ, ensureNovel, escrowBond, escrowGate, fmt, gen2Form, gen5Form, hallUpgradeBondBonus, hallUpgradeTier, heartInsurancePremium, heirDuelPower, hunterPayoutRate, immunityBonus, impurityBand, legacyGate, memoryGuard, mutationPetPower, noteCleansing, pedigreeStudFloor, pedigreeValue, petServantPower, poisonResistanceFor, priceGate, primordialFusionPower, primordialStudPower, raidEnrageThreshold, raidSynergies, riteGate, scarMutationFor, sectDecreeActive, spendEnergy, stoneGate, syncOffspring, underwritingFee, vendettaActive, world } = deps;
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
    // servercap32: Peace can never answer — never escrow against it.
    if (ctx.botJid && ctx.mentions[0] === ctx.botJid) return R('🌌 Peace itself holds no heir claim — nothing challenged, no stake escrowed. Challenge a rival heir: .heirduel challenge @user');
    if (!n.immortalSect.id)
      return R('🌌 Heir duels are native-sect business. Join beyond the gate: .immortalsect join <id>');
    const tj = ensureJ(target), tn = ensureNovel(target);
    if (!tn.immortalSect.id)
      return R(`🌌 ${target.name} holds no native sect — no heir claim to duel. They join beyond the gate: .immortalsect`);
    if (j.realm - tj.realm >= 2 || tj.realm - j.realm >= 2)
      return R(`⚖️ Elder law: heir duels are peer duels (${REALMS[j.realm]} vs ${REALMS[tj.realm]} is not).`);
    const stake = Math.max(0, parseInt(ctx.args.find(a => /^\d+$/.test(a))) || 0);
    if (j.stones < stake) return stoneGate(j, stake, 'Heir-duel stake', '.heirduel');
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
    const challenger = ctx.peace.db.users[duel.challenger];
    if (sub === 'decline') {
      delete w.heirDuels[duel.id];
      if (challenger) ensureJ(challenger).stones += duel.stake;
      n.immortalSect.merit = Math.max(0, n.immortalSect.merit - 5);
      return R(`🌌 ${ctx.u.name} declines the heir duel — native merit -5, stake refunded to ${duel.challengerName}. The sects remember who blinked.`);
    }
    // servercap32: validate before deleting — a failed accept used
    // to destroy the duel and the challenger's escrowed stake.
    if (!challenger || duel.challenger === ctx.botJid) { delete w.heirDuels[duel.id];
      return R('🌌 The challenger has vanished from the world. Duel void — no stake matched, nothing taken.'); }
    if (!n.immortalSect.id) return R('🌌 Join a native sect before accepting a heir duel: .immortalsect');
    if (j.stones < duel.stake) { const g = stoneGate(j, duel.stake, 'Matching the heir-duel stake', `.heirduel accept ${duel.id}`); g.text += ' The duel stands — or decline: .heirduel decline ' + duel.id + '.'; return g; }
    if (!spendEnergy(j, 20)) return energyWall(ctx, j, 20, 'Native-sect heir duels + sealed-lot escrow disputes', 'The duel stands.');
    delete w.heirDuels[duel.id];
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
      return escrowGate(j, bond, `Disputing lot #${lot.id} (${lot.amount} stones)`, '.heirduel');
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
      return riteGate(j, 'Bringing impeachment charges (bonded — acquittal forfeits them to the treasury)', '.mayorlaw impeach', [
        { label: 'citizen points', kind: 'citizen', have: n.citizen.pts, need: 20 }], n);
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
      return crystalGate(j, n, 3, `Imbuing a mutation`, '.mutbreed');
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
      return crystalGate(j, n, 5, `Mutation breeding`, '.mutbreed');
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
    if (j.mats.herbs < 10) return riteGate(j, `Purging ${o.name}'s mutation`, '.mutbreed purge', [
      { label: 'herbs', kind: 'herbs', have: j.mats.herbs, need: 10 }], n);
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
    if (ctx.botJid && ctx.mentions[0] === ctx.botJid) return R('🧪 Peace itself brews no antidote — nothing challenged, no duel opened. Challenge an alchemist: .antiduel challenge @user');
    const recipeId = (ctx.args.find(a => ANTIDOTE_RECIPES[a.toLowerCase()]) || 'cleardew').toLowerCase();
    const r = ANTIDOTE_RECIPES[recipeId];
    if (j.mats.herbs < r.herbs)
      return riteGate(j, `${r.name} duel (herbs from each brewer)`, '.antiduel challenge @user', [
      { label: 'herbs', kind: 'herbs', have: j.mats.herbs, need: r.herbs }], n);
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
    if (sub === 'decline') { delete w.antidoteDuels[duel.id];
      return R(`🧪 ${ctx.u.name} declines the furnace duel with ${duel.challengerName}. The herbs stay unburned; the reputation simmers.`); }
    const r = ANTIDOTE_RECIPES[duel.recipe];
    const challenger = ctx.peace.db.users[duel.challenger];
    if (!challenger || duel.challenger === ctx.botJid) { delete w.antidoteDuels[duel.id];
      return R('🧪 The challenger has vanished from the world. Duel void.'); }
    const cj = ensureJ(challenger), cn = ensureNovel(challenger);
    // servercap32: a failed accept keeps the standing duel.
    if (j.mats.herbs < r.herbs || cj.mats.herbs < r.herbs)
      if (j.mats.herbs < r.herbs) return riteGate(j, `${r.name} duel (the duel stands — gather and accept, or decline: .antiduel decline ${duel.id})`,
        `.antiduel accept ${duel.id}`, [{ label: 'herbs', kind: 'herbs', have: j.mats.herbs, need: r.herbs }], n);
      if (cj.mats.herbs < r.herbs) return R(`🧪 *${r.name}* duel — your ${j.mats.herbs} herbs cover your furnace; ${duel.challengerName} holds ${cj.mats.herbs}, ${r.herbs - cj.mats.herbs} more to gather. The duel stands — they gather, or you decline.`,
        ['.antiduel decline ' + duel.id]);
    if (!spendEnergy(j, 12)) return energyWall(ctx, j, 12, 'Furnace work', 'The duel stands.');
    delete w.antidoteDuels[duel.id];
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
      return crystalGate(j, n, 25, `Primordial fusion`, '.petprimordial');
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
        return stoneGate(j, lot.price, `Primordial stud #${lot.id} (pedigree ${lot.stud.pedigree})`, `.petprimordial stud hire ${lot.id}`);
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
    if (ctx.botJid && ctx.mentions[0] === ctx.botJid) return R('🌑 No bounty on Peace itself — nothing escrowed, no head marked. Name a rival: .vendettaboard post @user <stones>');
    const stones = parseInt(ctx.args.find(a => /^\d+$/.test(a))) || 0;
    if (stones < 100) return R('Usage: .vendettaboard post @user <stones≥100>');
    if (j.stones < stones) return escrowGate(j, stones, `Bounty`, '.vendettaboard');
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
    if (!spendEnergy(j, 25)) return energyWall(ctx, j, 25, 'Vendetta bounty boards + tree-heart insurance');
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
      return priceGate(j, premium, `Heart-insurance premium (${cover} cover)`,
        `.vendettaboard insure ${cover}`,
        'Ten percent buys 7 days: theft pays the cover toward ransom, a demand is covered from the policy.');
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
    if (pts < 1)
      return R('Usage: .heirfaction contribute <legacyPts> — legacy banked behind your succession camp');
    if (n.legacyPts < pts) return legacyGate(j, n, pts,
      `Succession-camp contribution`, `.heirfaction contribute ${pts}`);
    n.legacyPts -= pts; n.heirFactionPts += pts;
    w.heirFactions[n.heirFaction].pts += pts;
    n.fame += Math.floor(pts / 5);
    return R(`${HEIR_FACTIONS[n.heirFaction][0]} Contributed ${pts} legacy to the ${HEIR_FACTIONS[n.heirFaction][1]} (camp ${w.heirFactions[n.heirFaction].pts} vs ${w.heirFactions[n.heirFaction === 'true' ? 'rival' : 'true'].pts}, yours ${n.heirFactionPts}). Skirmish: .heirfaction skirmish`,
      ['.heirfaction skirmish', '.heirfaction']);
  }
  if (sub === 'skirmish') {
    if (!n.heirFaction) return R('👑 Join a succession camp first: .heirfaction join true|rival');
    if (!spendEnergy(j, 20)) return energyWall(ctx, j, 20, 'Rival-heir factions + past-life memory markets');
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
        return stoneGate(j, lot.price, `Memory lot #${lot.id}`, `.heirfaction memory buy ${lot.id}`);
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
}
