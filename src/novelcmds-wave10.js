// Novel wave-10 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): heirinherit, cursefusion, regentaudit, stableleague, patentterm, petvoid, hallpool, treatyratify.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave10(cmd, deps) {
  const { ABDICATION_REGENCY_DAYS, ANTIDOTE_RECIPES, AUTH_RANKS, CURSE_FUSION_CRYSTALS, CURSE_FUSION_MEMBERS, CURSE_PICK_LIMIT, DAY, HALL_UPGRADES, HEIR_FACTIONS, IMMORTAL_SECTS, LEAGUE_DIVISIONS, LEAGUE_ENTRY, PATENT_RENEW_COST, PATENT_ROYALTY, PATENT_TERM_DAYS, POISON_STRAINS, R, RAID_CURSES, REGALIA, REGENT_AUDIT_THRESHOLD, REGENT_TERM_DAYS, REGENT_TERM_LIMIT, REGIONS, SECT_DECREES, TREATY_FINE_PTS, TREATY_RATIFIED_FINE_PTS, VARIANT_BOOSTER_MAX, abdicationMeritShare, auditThresholdFor, authFeeFor, authRankTierFor, authTrialScoreFor, authenticationScore, capStat, citationSurcharge, citizenTier, crystalGate, doorReply, energyWall, ensureJ, ensureNovel, escrowGate, fmt, gen9Form, hallUpgradeTier, leagueDivisionFor, leagueEntryFor, leagueRacePrize, marriageTrainBonus, mountRaceSpeed, noteCleansing, patentActive, pedigreeValue, poisonResistanceFor, priceGate, regaliaPower, regentAuditClawback, regentGoverns, riteGate, spendEnergy, stoneGate, syncOffspring, syndicateDividendShare, underwritingCover, underwritingFee, variantResistance, voidFusionPower, waitText, world } = deps;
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
      return crystalGate(j, n, CURSE_FUSION_CRYSTALS, `Curse fusion`, '.cursefusion');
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
    const termLeft = town.regentSince
      ? town.regentSince + REGENT_TERM_DAYS * DAY - Date.now()
      : REGENT_TERM_DAYS * DAY;
    return doorReply(`🏛️👑⏳ *REGENCY TERM — ${town.regentName} governs ${REGIONS[region].name}* · term ${town.regentTerms || 1}/${REGENT_TERM_LIMIT} consecutive · ${waitText(termLeft)} left of ${REGENT_TERM_DAYS}d · ledgered acts ${fmt(ledgerTotal)}${regentGoverns(w, region, town, town.regent) ? ' · GOVERNING now (crisis/expired mayoral term)' : ' · standing by'}\nAudit the ledger (once a term) — heavy hands claw back 10%; at term end the regency falls by itself.`,
      [{ label: '🔍 Audit Ledger', id: '.regentaudit audit',
         why: 'once a term, 10% clawback over the line' },
       { label: '👑 Regent Office', id: '.mayortax regent',
         why: 'appointments and the seat' }],
      'Regency term — applied at once');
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
      return escrowGate(j, entry, `League entry (${division})`, '.stableleague');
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
      return priceGate(j, PATENT_RENEW_COST, `Renewing ${patent.name}`,
        `.patentterm renew ${patent.name}`,
        `Renewal extends the term ${PATENT_TERM_DAYS} days — royalties and license fees keep flowing to you while it stands.`);
    j.stones -= PATENT_RENEW_COST;
    // Renewal extends a live term, restarts a dead/corrupt one from
    // now, and never stacks past one term + one early renewal.
    patent.expiresAt = Math.min(
      (patentActive(patent) ? patent.expiresAt : Date.now())
        + PATENT_TERM_DAYS * DAY,
      Date.now() + 2 * PATENT_TERM_DAYS * DAY);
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
      return riteGate(j, `A ${variant[1]} variant booster (herbs with the dose)`, `.patentterm booster ${strain}`, [
      { label: 'herbs', kind: 'herbs', have: j.mats.herbs, need: 10 }], n);
    if (!spendEnergy(j, 12)) return energyWall(ctx, j, 12, 'Patent expiry/renewal + vaccine booster variants per poison');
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
      return crystalGate(j, n, 150, `Void fusion`, '.petvoid');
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
      return stoneGate(j, cost, `Building the ${label}`, `.hallpool upgrade ${id}`);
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
        return priceGate(j, amount, `Underwriting-pool contribution`,
          `.hallpool pool contribute ${amount}`,
          'The pool is the mutual cover behind bonded hunts — claims settle from it, contributors carry the guild.');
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
      if (!spendEnergy(j, 15)) return energyWall(ctx, j, 15, 'The rank trial');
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
}
