// Novel wave-4 command bodies (split from novelsystems.js, audit
// novel command-body split continuation): immortalsect, guildraid, mayor, tideboss, antidote, petfusion, factionpact, pastlife.
// Bodies register through the host cmd() with injected deps;
// order, census, narration and lazy loading unchanged.
export function registerNovelWave4(cmd, deps) {
  const { BUILDINGS, CITIZEN_TIERS, CLEANSING_TRAITS, DAY, GUILD_GRADES, HIGHER_FACTIONS, HIGHER_REGIONS, MAYOR_TERM_LIMIT, PATENT_ROYALTY, R, REALMS, RECIPES, REGIONS, SECTS, ULTIMATE_CHARGE, WORLD_STAGES, antidoteResistanceFactor, attributes, beastTideHp, bodyPower, buildingCondition, capStat, citizenTier, cleansingTraitFor, crystalGate, decayBuildings, decreeActive, effectiveBuilding, energyWall, ensureJ, ensureNovel, escrowGate, fmt, gainQi, guildGrade, impurityBand, impurityGainFor, mutationBonus, noteCleansing, pactActive, pactKey, patentActive, petServantPower, priceGate, raidEnrageThreshold, raidSynergies, repairCost, riteGate, sectDecreeActive, spendEnergy, stoneGate, syncOffspring, tideScarLevel, world, worldStage } = deps;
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
    return riteGate(j, `Repairing ${b[1]} (condition ${condition}${condition < 50 ? ', half effect' : ''}${isMayor ? ', mayor rate' : ''})`,
      `.settlementbuild repair ${id}`, [{ label: 'citizen points', kind: 'citizen', have: n.citizen.pts, need: cost }], n);
  if (!spendEnergy(j, 10)) return energyWall(ctx, j, 10, 'Haul timbers');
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
const IMMORTAL_SECTS = {
  jadecourt: { name: 'Jade Court Sect', icon: '🟢', region: 'jadeheaven', stat: 'wil',
    desc: 'Native immortals of the Jade Steps. Law written in green stone.' },
  drownedstar: { name: 'Drowned Star Palace', icon: '🌊', region: 'starfall', stat: 'int',
    desc: 'Palace beneath the Starfall Sea, lit by drowned constellations.' },
  voidwardens: { name: 'Shattered Void Wardens', icon: '🪞', region: 'shatteredvoid', stat: 'agi',
    desc: 'They patrol the cracks in reality and charge reality rent.' },
  daoremnant: { name: 'Primordial Dao Remnant', icon: '☯️', region: 'primordial', stat: 'per',
    desc: 'Older than the first sect. They remember gods as children.' },
};
const IMMORTAL_RANKS = ['Outer Disciple', 'Inner Disciple', 'Core Disciple', 'Native Elder', 'Sect Heir'];
const immortalRankFor = merit =>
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
      if (j.stones < amount) return escrowGate(j, amount, `immortalsect bid (escrows ${amount} while you lead)`, '.immortalsect');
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
const guildRaidHp = members => 9000 + members * 2500;
const gradeIdx = grade => GUILD_GRADES.findIndex(([g]) => g === (grade || 'F'));
cmd('guildraid', 'Guild S-rank raid party: S-tag leader, A+ party, boss grades bodies', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  const raid = w.guildRaid;
  if (sub === 'open' || sub === 'start') {
    if (raid) return R(`🏷️🐉 An S-rank raid already rages (${Object.keys(raid.party).length} in party, boss ${raid.hp}/${raid.maxHp} HP). Join: .guildraid join · strike: .guildraid strike`);
    if (n.guildTag !== 'S')
      return R(`🏷️🔒 Only an *S-tag* adventurer opens an S-rank raid (your tag: ${n.guildTag || 'unassessed'}). The board reads paper; the raid reads the leader's paper first. Climb: .guildtag assess · .guildboard`);
    if (!spendEnergy(j, 25)) return energyWall(ctx, j, 25, 'Open the raid');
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
    if (!spendEnergy(j, 20)) return energyWall(ctx, j, 20, 'Guild S-rank raid party');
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
const tideBossHp = stage => Math.round(beastTideHp(stage) * 1.5);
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
    if (!spendEnergy(j, 20)) return energyWall(ctx, j, 20, 'Beast-tide boss wave + tide-scarred regions');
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
      return riteGate(j, `Cleansing the Lv${scar} scar on ${REGIONS[region].name} (or kill its boss: .tideboss summon)`,
        '.tideboss cleanse', [
        { label: 'citizen points', kind: 'citizen', have: n.citizen.pts, need: cost },
        { label: 'herbs', kind: 'herbs', have: j.mats.herbs, need: 10 }], n);
    if (!spendEnergy(j, 20)) return energyWall(ctx, j, 20, 'Beast-tide boss wave + tide-scarred regions');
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
const ANTIDOTE_RECIPES = {
  cleardew: { name: 'Clear-Dew Antidote', herbs: 6, stones: 20, crystals: 0, cleanse: 30,
    desc: 'Morning dew and bitter root. The working cultivator\'s answer.' },
  meridian: { name: 'Meridian-Cleansing Antidote', herbs: 12, stones: 60, crystals: 1, cleanse: 70,
    desc: 'Crystal fire burns the channels clean; eases injury too.' },
  saint: { name: 'Saint\'s Absolution Antidote', herbs: 24, stones: 150, crystals: 3, cleanse: 130,
    desc: 'Dao herbs, crystal marrow, absolution. Severe poison ends here.' },
};
const antidotePotency = (recipe, quality) =>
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
      return riteGate(j, `${r.name}${royalty ? ` (incl. ${royalty} patent royalty to ${patent.ownerName})` : ''}`,
        `.antidote brew ${(ctx.args[1] || 'cleardew').toLowerCase()}`, [
        { label: 'herbs', kind: 'herbs', have: j.mats.herbs, need: r.herbs },
        { label: 'stones', kind: 'stones', have: j.stones, need: r.stones + royalty },
        ...(r.crystals ? [{ label: 'beast crystals', kind: 'crystals', have: n.beastCrystals, need: r.crystals }] : [])], n);
    if (!spendEnergy(j, 12)) return energyWall(ctx, j, 12, 'Furnace work');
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
const GEN3_FORMS = {
  'apex+apex': 'World-Devouring Apex', 'apex+guardian': 'Unbroken Mountain Sovereign',
  'apex+mystic': 'Fate-Hunting Starbeast', 'guardian+guardian': 'Eternal Bastion Tortoise',
  'guardian+mystic': 'Oracle of the Deep Roots', 'mystic+mystic': 'Void-Crowned Dragon God',
};
const gen3Form = (a, b) => GEN3_FORMS[[a, b].sort().join('+')] || 'Primordial Chimera';
cmd('petfusion', 'Pet third-generation apex fusion + breeding market (offspring for stones)', ctx => {
  const j = ensureJ(ctx.u), n = ensureNovel(ctx.u), w = world(ctx), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'fuse') {
    const ready = n.offspring.filter(o => o.gen === 2 && o.branch2);
    if (ready.length < 2)
      return R(`🐾🧬 Apex fusion needs TWO second-generation offspring that each chose a branch (apex/guardian/mystic) — you have ${ready.length} ready of ${n.offspring.length} offspring. Breed: .petbreed breed <name> · branch: .petbreed evolve <branch>`);
    if (n.beastCrystals < 8)
      return crystalGate(j, n, 8, `Apex fusion`, '.petfusion');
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
      if (j.stones < lot.price) return stoneGate(j, lot.price, `Breeding lot #${lot.id}`, `.petfusion market buy ${lot.id}`);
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
      if (j.stones < tribute) return escrowGate(j, tribute, `Tribute`, '.factionpact');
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
    if (stones < 25) return R(`Usage: .factionpact tribute <faction> <stones≥25> — each 25 stones extends the truce a day and pays faction merit`);
    if (j.stones < stones) return priceGate(j, stones,
      `Truce tribute to ${factionName(other)} (+${Math.floor(stones / 25)} day${Math.floor(stones / 25) === 1 ? '' : 's'} of truce)`,
      `.factionpact tribute ${other} ${stones}`,
      `Each 25 stones buys a day no tree war can cross, and merit +${Math.floor(stones / 5)}.`);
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
    if (!spendEnergy(j, 25)) return energyWall(ctx, j, 25, 'Faction alliances/tribute truces + tree-heart theft');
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
const PAST_LIFE_QUESTS = [
  ['The Granary Fire', 'Smoke, a jade pendant, a rider you almost caught. Remember the form he used.', 'per'],
  ['The Tablet Room', 'Your ancestor sat before the comprehension tablet for nine days. Sit the tenth.', 'int'],
  ['The Drowned General', 'You have faced the Abyss Court before. Your body remembers the tide-line.', 'wil'],
  ['The First Tree', 'Hands that were yours planted roots that still breathe. Find them.', 'cha'],
  ['The Gate', 'You stood where the world tore open. Remember what looked back.', 'wil'],
];
const inheritedTalent = (talent, bequeathed) => {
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
    if (!spendEnergy(j, 20)) return energyWall(ctx, j, 20, 'Sit with the memory');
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
  return { repairBuilding, IMMORTAL_SECTS, IMMORTAL_RANKS, immortalRankFor, guildRaidHp, gradeIdx, tideBossHp, ANTIDOTE_RECIPES, antidotePotency, GEN3_FORMS, gen3Form, PAST_LIFE_QUESTS, inheritedTalent };
}
