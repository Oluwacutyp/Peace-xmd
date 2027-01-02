// Novel gaps wave 2 — targeted reading 2026-12-30/31:
// Vampire ch.1497-1503 (Energy Share permanent transfer, doppelganger
// copies strength/ability, blood energy attracts more, opponent-swap
// counter), ch.1702-1706 (Nest Crystal drain/slumber, celestial
// balance, God Slayer crystal), ch.1885 (celestial energy into Nest
// Crystal revives cells); Werewolf ch.1523 (full-moon curse follows
// every new pack, Alpha-pack vows exempt two packs, Gluttons raised
// by feasting) + Glutton arc recaps (regen, predictability, medallion
// cure); Cultivation Online ch.1905 (material buyback bulk points,
// 1 contribution = 1000 points, audience/debt/question pricing);
// Dragon ch.57/258/284/448 (mana outside vs ki inside, mutually
// exclusive for normal humans, shadow/dragon exception, shared pool
// drain, crystal overfill breaks, body limit).
// Original text. VIP dormant, gear combat-only, body levels.
import { ensureJ, attributes, coreGate, stoneGate } from './jianghu.js';
import { loadNovel } from './novellazy.js';
import { attachCard } from './cardart.js';
import { energyGate } from './energy.js';
import { doorReply } from './corepack.js';
import { existingOperative } from './geography.js';
let ensureNovel; // bound on first command (lazy novelsystems)

const R = (text, buttons = []) => ({ text, buttons });
const trailing = (ctx, max, what, usage) => ctx.args.length > max ? R(`⚠️ Extra “${ctx.args.slice(max).join(' ').slice(0, 40)}” — nothing ${what}. Usage: ${usage}`) : null;
// Compound-door guard: bare = status, known sub-doors only, exact arity.
const door = (ctx, usage, subs) => {
  const sub = (ctx.args[0] || '').toLowerCase();
  if (!sub) return null;
  if (!(sub in subs)) return R(`⚠️ Unknown “${String(ctx.args[0]).slice(0, 40)}” — nothing done. Usage: ${usage}`);
  return trailing(ctx, subs[sub], 'done', usage);
};
const plain = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
const int = (v, lo, hi, dflt) => Number.isFinite(v) ? Math.min(hi, Math.max(lo, Math.floor(v))) : dflt;
const C = [];
export const NOVEL2_LORE = {
  doppelganger: ['Your exact copy, your exact strength — only a swapped opponent breaks the mirror.', 'photorealistic doppelganger beast mirroring warrior in misty swamp duel'],
  energyshare: ['Energy given is given forever; influence fades as they grow stronger.', 'photorealistic vampire sharing glowing energy with ally under moonlight'],
  nestcrystal: ['An indestructible crystal drinks slowly while celestials watch the balance.', 'photorealistic nest crystal glowing in celestial cavern with energy streams'],
  celestialmark: ['Black sparks on skin — heaven marks what grows too fast.', 'photorealistic celestial marking black sparks on warrior arm, cosmic light'],
  gluttonraise: ['Feast and regenerate, hunger and thin judgement — strongest kind, at a price.', 'photorealistic glutton werewolf feasting in dark hall, red eyes, cinematic'],
  alphavow: ['Two packs swore and the moon looked away; new packs still pay.', 'photorealistic alpha werewolf pack vowing under full moon in pine forest'],
  sectbuyback: ['Months of grinding become one number at the clerk window.', 'photorealistic sect buyback clerk weighing monster materials and cores, ledger open'],
  contributionexchange: ['Points buy contribution, audiences cost fortunes, answers are never free.', 'photorealistic sect contribution exchange hall with points ledger and leader throne'],
  manaki: ['Mana outside, ki inside — two sides of one coin, rarely one body.', 'photorealistic cultivator holding blue mana orb and golden ki flame in balance'],
  crystaloverfill: ['Channel precisely or shards — gathered too much breaks the crystal.', 'photorealistic beast crystal cracking with overfilled mana energy in hand'],
};
export const novel2LoreOf = id => { const k = String(id || '').toLowerCase();
  return Object.hasOwn(NOVEL2_LORE, k) ? NOVEL2_LORE[k] : null; };
export const novel2ArtDoorOf = id => { const l = novel2LoreOf(id);
  return l ? `.imagine ${l[1]}`.slice(0, 200) : null; };
const cmd = (name, desc, run) => C.push({ name, category: 'jianghu', desc,
  run: async ctx => { ensureNovel ??= (await loadNovel()).ensureNovel;
    const l = novel2LoreOf(name);
    if (l && ctx.args.length === 1 && String(ctx.args[0]).toLowerCase() === 'info')
      return attachCard(R(`🎙️ *${name}* — ${l[0]}\n${desc}`,
        [{ label: `▶ Open .${name}`, id: `.${name}` },
         { label: '🎨 Photoreal art', id: novel2ArtDoorOf(name) }]), `lore/novel-${name}.jpg`, `🎙️ ${name}`);
    const out = await run(ctx);
    if (l && !ctx.args.length && out && typeof out.text === 'string' && !out.text.includes('🎙️')) {
      out.text += `\n🎙️ ${l[0]}`;
      out.buttons = [...(out.buttons || []), { label: '🎨 Photoreal art', id: novel2ArtDoorOf(name) }];
      attachCard(out, `lore/novel-${name}.jpg`, `🎙️ ${name}`);
    }
    return out; },
  usage: `.${name}`, aliases: [], ownerOnly: false, groupOnly: false, adminOnly: false });

function deep(u) {
  const n = ensureNovel(u);
  n.deep = plain(n.deep);
  const d = n.deep;
  d.energy = int(d.energy, 0, 100000, 100); // personal energy reserve
  d.sharedOut = int(d.sharedOut, 0, 1000000, 0);
  d.sharedIn = int(d.sharedIn, 0, 1000000, 0);
  d.doppel = plain(d.doppel);
  d.doppel.fights = int(d.doppel.fights, 0, 1000000, 0);
  d.doppel.wins = int(d.doppel.wins, 0, 1000000, 0);
  d.doppel.swaps = int(d.doppel.swaps, 0, 1000000, 0);
  d.nest = plain(d.nest);
  d.nest.sync = int(d.nest.sync, 0, 100, 0);
  d.nest.drain = int(d.nest.drain, 0, 1000000, 0);
  d.nest.celestial = int(d.nest.celestial, 0, 1000000, 0);
  d.nest.points = int(d.nest.points, 0, 1000000, 0);
  d.nest.slumber = int(d.nest.slumber, 0, 1000000, 0);
  d.glutton = plain(d.glutton);
  d.glutton.stage = int(d.glutton.stage, 0, 4, 0);
  d.glutton.feasts = int(d.glutton.feasts, 0, 1000000, 0);
  d.glutton.hunger = int(d.glutton.hunger, 0, 100, 50);
  d.glutton.cured = int(d.glutton.cured, 0, 1000000, 0);
  d.vow = plain(d.vow);
  d.vow.sworn = d.vow.sworn === true;
  d.vow.exempt = d.vow.exempt === true;
  d.vow.breaks = int(d.vow.breaks, 0, 1000000, 0);
  d.sectPoints = int(d.sectPoints, 0, 1000000000000, 0);
  d.buyback = plain(d.buyback);
  d.buyback.lots = int(d.buyback.lots, 0, 1000000, 0);
  d.buyback.earned = int(d.buyback.earned, 0, 1000000000000, 0);
  d.pool2 = plain(d.pool2);
  d.pool2.mana = int(d.pool2.mana, 0, 300, 50);
  d.pool2.ki = int(d.pool2.ki, 0, 300, 50);
  d.pool2.path = ['mana', 'ki', 'both'].includes(d.pool2.path) ? d.pool2.path : 'undecided';
  d.pool2.strain = int(d.pool2.strain, 0, 1000, 0);
  return d;
}
export const CONTRIB_PRICE = 1000; // points per contribution (ch.1905)
export const buybackValue = (mats, cores) => mats * 400 + cores * 2500;
export const imbalanceOf = d => d.sharedOut - d.sharedIn;
export const gluttonStageName = s => ['Dormant', 'Hungry', 'Feasting', 'Glutton', 'Apex Glutton'][Math.min(4, s)];

cmd('doppelganger', 'Doppelganger beasts copy your strength and ability — swap opponents to win (.doppelganger fight [swap|blood])', ctx => {
  const _d = door(ctx, '.doppelganger [fight [swap|blood]]', { fight: 2 }); if (_d) return _d;
  const j = ensureJ(ctx.u), d = deep(ctx.u), sub = (ctx.args[1] || ctx.args[0] || '').toLowerCase();
  if ((ctx.args[0] || '').toLowerCase() === 'fight' && ctx.args[1] && !['swap', 'blood'].includes(ctx.args[1].toLowerCase()))
    return R(`⚠️ Unknown “${String(ctx.args[1]).slice(0, 40)}” — nothing done. Usage: .doppelganger fight [swap|blood]`);
  if ((ctx.args[0] || '').toLowerCase() !== 'fight')
    return R(`👥 *DOPPELGANGER SWAMP* — copies match your speed, strength and ability exactly\nFights ${d.doppel.fights} · wins ${d.doppel.wins} · swaps ${d.doppel.swaps}\nEqual fight is a coin toss. Blood energy attracts MORE copies. Counter: swap opponents with an ally.\nFight: .doppelganger fight [swap|blood]`, ['.doppelganger fight swap']);
  if (j.energy < 15) return energyGate(ctx.u, j, 15, 'Doppelganger fight');
  j.energy -= 15; d.doppel.fights++;
  let chance = 0.5, note = 'Mirror fight — it knows every move you know.';
  if (sub === 'swap') { chance = 0.78; d.doppel.swaps++; note = 'You swap opponents mid-fight — the copy was tuned to YOU, not your ally.'; }
  if (sub === 'blood') { chance = 0.35; note = 'Blood energy flares — two more copies rise from the swamp.'; }
  if (ctx.peace.rng() < chance) {
    d.doppel.wins++; j.cores += 2;
    return R(`👥 *COPY DOWN* — ${note} +2 monster cores. Wins ${d.doppel.wins}/${d.doppel.fights}.`, ['.doppelganger fight swap', '.nestcrystal']);
  }
  return R(`👥 The copy wins the exchange — ${note} Retreat, rethink: .doppelganger fight swap`, ['.doppelganger fight swap']);
});

// Celestial gate (scenedelta15): revive/mark walls named a price and
// stopped. Name exact missing on both pools, how many absorbs cover
// it (+10 celestial/+5 points each, -20% sync), and the earn door
// that works now — absorb at 50%+ sync, else sync (20 energy,
// +5-14% a pass) with the exact points still to climb.
function celestialGate(d, needCel, needPts, action, retry) {
  const mc = Math.max(0, needCel - d.nest.celestial);
  const mp = Math.max(0, needPts - d.nest.points);
  const absorbs = Math.max(Math.ceil(mc / 10), Math.ceil(mp / 5));
  const doors = [];
  if (d.nest.sync >= 50) doors.push({ label: '💎 Absorb (+10 celestial, +5 points)',
    id: '.nestcrystal absorb', why: `sync ${d.nest.sync}% · lands ${d.nest.celestial + 10} celestial/${d.nest.points + 5} points` });
  else {
    const climb = 50 - d.nest.sync;
    doors.push({ label: '💎 Sync the crystal', id: '.nestcrystal sync',
      why: `20 energy · +5–14% sync · ${climb} points to 50% (${Math.ceil(climb / 14)}–${Math.ceil(climb / 5)} syncs)` });
  }
  const missing = [mc && `${mc} more celestial`, mp && `${mp} more points`].filter(Boolean).join(' + ');
  return doorReply(
    `💎 *Celestial ${d.nest.celestial} · points ${d.nest.points} · sync ${d.nest.sync}%* — ` +
    `${action} wants ${needCel} celestial${needPts ? ` + ${needPts} points` : ''}: ${missing}. ` +
    `${absorbs} absorb${absorbs === 1 ? '' : 's'} (+10/+5 each) cover${absorbs === 1 ? 's' : ''} it; ` +
    `the crystal only pays out at 50%+ sync:\n` +
    doors.map(x => `• ${x.label.replace(/^[^\w]+/, '')} — ${x.why}`).join('\n') +
    `\nThen ${retry}. The balance notices power that grows too fast — grow anyway.`,
    doors, 'Earn celestial — applied at once');
}

cmd('energyshare', 'Energy Share: permanently give your energy to another — imbalance is real (.energyshare @user <amount>)', ctx => {
  const d = deep(ctx.u);
  const j = ensureJ(ctx.u);
  // Reserve refill source: stones buy reserve back up to the 100
  // starting cap (received energy may sit above it). Priced and
  // exact — a full reserve or short stones burns nothing.
  const refillDoor = () => (d.energy < 100 && (j.stones || 0) >= 10)
    ? [{ label: `🔋 Refill reserve +${Math.min(25, 100 - d.energy)} (10 stones)`,
        id: '.energyshare refill',
        why: `reserve ${d.energy} → ${Math.min(100, d.energy + 25)} · stones ${j.stones} → ${j.stones - 10}` }]
    : [];
  if ((ctx.args[0] || '').toLowerCase() === 'refill' && !ctx.mentions?.[0]) {
    const tr = trailing(ctx, 1, 'refilled', '.energyshare refill'); if (tr) return tr;
    if (d.energy >= 100)
      return doorReply(`🔋 *Reserve full at ${d.energy}* — refill caps at 100 and burns no stones (you hold ${j.stones || 0}). Received energy can sit above the cap; giving is the door that spends it.`,
        [{ label: '🔋 Give energy now', id: '.energyshare', why: `reserve ${d.energy} · imbalance ${imbalanceOf(d)}` }],
        'Energy share — applied at once');
    if ((j.stones || 0) < 10) {
      const short = 10 - (j.stones || 0);
      return doorReply(`🔋 Refill wants *10 stones* for +${Math.min(25, 100 - d.energy)} reserve — you hold ${j.stones || 0}, ${short} short, nothing burned. Reserve ${d.energy}/100, imbalance ${imbalanceOf(d)}.`,
        [{ label: '🧭 Earn stones — explore', id: '.explore', why: `${short} more stones opens the refill` },
         { label: '🔋 Give what you hold', id: '.energyshare', why: `reserve ${d.energy} in hand now` }],
        'Energy share — applied at once');
    }
    const before = d.energy, gain = Math.min(25, 100 - d.energy);
    j.stones -= 10; d.energy += gain;
    return doorReply(`🔋 *Reserve refilled* ${before} → ${d.energy}/100 (+${gain}) for 10 stones — stones ${j.stones} left. Given energy stays permanent; this only buys back your own well.`,
      [...refillDoor(),
       { label: '🔋 Give energy now', id: '.energyshare', why: `reserve ${d.energy} · imbalance ${imbalanceOf(d)}` }],
      'Energy share — applied at once');
  }
  // Tag shapes (scenedelta15): a resolved @name is stripped by the
  // engine seam (args = [amount], mentions = [jid]); an unresolved
  // @token stays in args. Reading args[1] blindly lost every real
  // tag's amount and fell through to the status receipt.
  const tokenInArgs = typeof ctx.args[0] === 'string' && ctx.args[0].startsWith('@');
  const tr = trailing(ctx, tokenInArgs || !ctx.mentions?.[0] ? 2 : 1, 'given', '.energyshare @user <1-50>'); if (tr) return tr;
  const target = ctx.mentions?.[0] || ctx.args[0];
  const targetUser = ctx.mentions?.[0] ? existingOperative(ctx.peace, ctx.mentions[0]) : null;
  const targetLabel = tokenInArgs ? ctx.args[0]
    : targetUser?.name ? `@${targetUser.name}` : target;
  if (target && String(target).length > 80) return R('🔋 Target name too long — nothing given. Usage: .energyshare @user <1-50>');
  const amountArg = tokenInArgs || !ctx.mentions?.[0] ? ctx.args[1] : ctx.args[0];
  if (amountArg !== undefined && !/^[1-9]\d?$/.test(amountArg))
    return R(`⚠️ “${String(amountArg).slice(0, 40)}” is not an amount — nothing given. Usage: .energyshare @user <1-50>`);
  const amount = amountArg === undefined ? NaN : parseInt(amountArg);
  if (!target || !Number.isFinite(amount))
    return doorReply(`🔋 *ENERGY SHARE* — reserve ${d.energy}/100, shared out ${d.sharedOut}, received ${d.sharedIn}, imbalance ${imbalanceOf(d)}.\nTransfer is PERMANENT: the recipient's reserve rises by what yours falls, and they may evolve — your influence weakens as they grow. Refill buys +25 reserve (cap 100) for 10 stones; you hold ${j.stones || 0}.\nGive: .energyshare @user <1-50>`,
      [...refillDoor(),
       { label: '👥 Doppelganger', id: '.doppelganger', why: 'your copy, your strength' }],
      'Energy share — applied at once');
  // Mechanics: energy only moves to a real, played recipient.
  // An unresolved name used to deduct into nobody; a self-give
  // would farm the evolve line. Both refuse, nothing deducted.
  if (!targetUser)
    return doorReply(`🔋 *No one by that name has played here* — nothing given, reserve still ${d.energy}. Tag them, reply to their message, or use the exact name they play under: .energyshare @user ${amount}.`,
      [{ label: '🔋 Energy share status', id: '.energyshare', why: `reserve ${d.energy} · imbalance ${imbalanceOf(d)}` }],
      'Energy share — applied at once');
  if (targetUser === ctx.u)
    return doorReply(`🔋 *That is your own reserve* — giving to yourself moves nothing and burns nothing. Reserve ${d.energy}/100, imbalance ${imbalanceOf(d)}. Name another cultivator to share, or refill your own well.`,
      [...refillDoor(),
       { label: '🔋 Energy share status', id: '.energyshare', why: `reserve ${d.energy} in hand` }],
      'Energy share — applied at once');
  if (amount < 1 || amount > 50) {
    const maxGive = Math.min(50, d.energy);
    const doors = [...(maxGive >= 1 ? [{ label: `🔋 Give ${maxGive} to ${targetLabel} now`,
      id: `.energyshare ${String(targetLabel).replace(/^@/, '')} ${maxGive}`,
      why: `largest give your reserve ${d.energy} allows · permanent` }] : []),
      ...refillDoor()];
    return doorReply(
      `🔋 Amount 1-50 a transfer — you named ${amount}. One give moves at most 50, ` +
      `and every point given is permanent: reserve ${d.energy}, imbalance ${imbalanceOf(d)}.` +
      (maxGive >= 1 ? `\n• Give ${maxGive} to ${targetLabel} now — ${doors[0].why}` :
        '\nYour reserve is empty — refill buys +25 (cap 100) for 10 stones.'),
      doors, 'Give energy — applied at once');
  }
  if (d.energy < amount) {
    const maxGive = Math.min(50, d.energy);
    const doors = [...(maxGive >= 1 ? [{ label: `🔋 Give ${maxGive} to ${targetLabel} now`,
      id: `.energyshare ${String(targetLabel).replace(/^@/, '')} ${maxGive}`,
      why: `all your reserve holds · leaves 0 · permanent` }] : []),
      ...refillDoor()];
    return doorReply(
      `🔋 *Reserve ${d.energy}* — giving ${amount} to ${targetLabel} is ${amount - d.energy} short. ` +
      `Shared energy is permanent; refill buys +25 reserve (cap 100) for 10 stones ` +
      `(you hold ${j.stones || 0}), and imbalance ${imbalanceOf(d)} already leans on you.` +
      (maxGive >= 1 ? `\n• Give ${maxGive} to ${targetLabel} now — ${doors[0].why}` :
        '\nNothing in hand to give — refill first, then the give door opens.'),
      doors, 'Give energy — applied at once');
  }
  const td = deep(targetUser);
  const theirBefore = td.energy;
  d.energy -= amount; d.sharedOut += amount;
  td.energy += amount; td.sharedIn += amount;
  const evolved = amount >= 25;
  return doorReply(`🔋 Gave *${amount} energy* to ${targetLabel} permanently — your reserve falls to ${d.energy}, theirs rises ${theirBefore} → ${td.energy}, imbalance ${imbalanceOf(d)}.${evolved ? ' They surge and evolve — your hold on them loosens. That is the price.' : ''}`,
    [...refillDoor(),
     { label: '🔋 Energy share status', id: '.energyshare', why: `reserve ${d.energy} · received ${d.sharedIn}` }],
    'Energy share — applied at once');
});

cmd('nestcrystal', 'Nest Crystal: sync, drain and celestial balance (.nestcrystal sync|absorb|revive)', ctx => {
  const _d = door(ctx, '.nestcrystal [sync|absorb|revive]', { sync: 1, absorb: 1, revive: 1 }); if (_d) return _d;
  const j = ensureJ(ctx.u), d = deep(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'sync') {
    if (j.energy < 20) return energyGate(ctx.u, j, 20, 'Nest crystal sync');
    j.energy -= 20;
    d.nest.sync = Math.min(100, d.nest.sync + 5 + Math.floor(ctx.peace.rng() * 10));
    d.nest.drain += 3;
    return R(`💎 Crystal sync ${d.nest.sync}% — it drinks as it bonds (drain ${d.nest.drain}). Slow consumption stretches slumber years beyond prediction.`, ['.nestcrystal absorb']);
  }
  if (sub === 'absorb') {
    if (d.nest.sync < 50) return doorReply(
      `💎 *Sync ${d.nest.sync}%* — below 50% the crystal rejects absorption: ` +
      `${50 - d.nest.sync} more points of sync to climb. Each sync costs 20 energy and ` +
      `lands +5–14% (${Math.ceil((50 - d.nest.sync) / 14)}–${Math.ceil((50 - d.nest.sync) / 5)} syncs), ` +
      `then absorb pays +10 celestial +5 points. It drinks slowly; feed it anyway.`,
      [{ label: '💎 Sync the crystal', id: '.nestcrystal sync',
         why: `20 energy · +5–14% sync · ${50 - d.nest.sync} points to 50%` }],
      'Sync — applied at once');
    d.nest.celestial += 10; d.nest.points += 5; d.nest.sync -= 20;
    return R(`💎 *ABSORBED* — celestial energy ${d.nest.celestial}, celestial points ${d.nest.points}. Balance notices power that grows too fast.`, ['.celestialmark']);
  }
  if (sub === 'revive') {
    if (d.nest.celestial < 10) return celestialGate(d, 10, 0, 'Reviving the weak crystal', '.nestcrystal revive');
    d.nest.celestial -= 10;
    return R('💎 You channel celestial energy into the crystal — dormant cells stir and revive. What was fading, returns.', ['.nestcrystal']);
  }
  return R(`💎 *NEST CRYSTAL* — sync ${d.nest.sync}% · drain ${d.nest.drain} · celestial ${d.nest.celestial} · points ${d.nest.points}\nGod Slayer power passes into an indestructible crystal; celestials keep the balance.\nSync: .nestcrystal sync · Absorb (50%+): .nestcrystal absorb · Revive: .nestcrystal revive`, ['.nestcrystal sync']);
});

cmd('celestialmark', 'Celestial marking: spend energy and points, the balance answers (.celestialmark spend)', ctx => {
  const _d = door(ctx, '.celestialmark [spend]', { spend: 1 }); if (_d) return _d;
  const d = deep(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'spend') {
    if (d.nest.celestial < 20 || d.nest.points < 10) {
      const g = celestialGate(d, 20, 10, 'Marking removal', '.celestialmark spend');
      g.text = '🌌 Marking removal costs 20 celestial energy + 10 points.\n' + g.text;
      return g;
    }
    d.nest.celestial -= 20; d.nest.points -= 10;
    return R('🌌 Black sparks fade as the marking lifts. Celestial energy reshapes what it touches — shield, blade, bloodline.', ['.nestcrystal']);
  }
  return R(`🌌 *CELESTIAL MARKING* — energy ${d.nest.celestial} · points ${d.nest.points}\nSpend both to lift/forge a marking: .celestialmark spend`, ['.celestialmark spend']);
});

cmd('gluttonraise', 'Raise a Glutton: feast to grow, hunger to pay (.gluttonraise feast|cure)', ctx => {
  const _d = door(ctx, '.gluttonraise [feast|cure]', { feast: 1, cure: 1 }); if (_d) return _d;
  const j = ensureJ(ctx.u), d = deep(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'feast') {
    if (j.cores < 3) return coreGate(j, 3, 'Feasting to raise the Glutton', '.gluttonraise feast');
    j.cores -= 3; d.glutton.feasts++;
    d.glutton.hunger = Math.min(100, d.glutton.hunger + 15);
    if (d.glutton.feasts % 4 === 0 && d.glutton.stage < 4) d.glutton.stage++;
    return R(`🍖 *${gluttonStageName(d.glutton.stage)}* — feasts ${d.glutton.feasts}, hunger ${d.glutton.hunger}. Regeneration near-instant, judgement thinning, moves predictable. Strongest kind — at a price.`, ['.gluttonraise feast', '.gluttonraise cure']);
  }
  if (sub === 'cure') {
    if (d.glutton.stage === 0) return R('🍖 No Glutton corruption to cure.');
    if (j.stones < 50) return stoneGate(j, 50, 'The medallion + qi cure rite', '.gluttonraise cure');
    j.stones -= 50; d.glutton.stage = 0; d.glutton.hunger = 50; d.glutton.cured++;
    return R('🪙 Medallion pressed to chest, qi drives the red corruption out as mist. Human again — no Glutton abilities remain.', ['.gluttonraise']);
  }
  return R(`🍖 *GLUTTON* — stage ${gluttonStageName(d.glutton.stage)} · feasts ${d.glutton.feasts} · hunger ${d.glutton.hunger} · cured ${d.glutton.cured}\nFeast (3 cores): .gluttonraise feast · Cure (50 stones): .gluttonraise cure`, ['.gluttonraise feast']);
});

cmd('alphavow', 'Alpha-pack vows: the full-moon curse exemption is sworn, not free (.alphavow swear|break)', ctx => {
  const _d = door(ctx, '.alphavow [swear|break]', { swear: 1, break: 1 }); if (_d) return _d;
  const d = deep(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'swear') {
    if (d.vow.sworn) return R('🐺 Vow already sworn — your pack stands exempt from the full-moon curse.');
    d.vow.sworn = true; d.vow.exempt = true;
    return R('🐺 *VOW SWORN* — like the two Alpha packs, the curse no longer applies to yours. Every NEW pack forged under the progenitor still carries it.', ['.alphavow']);
  }
  if (sub === 'break') {
    if (!d.vow.sworn) return R('🐺 No vow to break.');
    d.vow.sworn = false; d.vow.exempt = false; d.vow.breaks++;
    return R('🐺 *VOW BROKEN* — exemption gone. Full moon: hunger consumes, transformation forced. Breaks: ' + d.vow.breaks, ['.alphavow swear']);
  }
  return R(`🐺 *ALPHA VOW* — sworn ${d.vow.sworn ? 'yes' : 'no'} · curse exempt ${d.vow.exempt ? 'YES' : 'no'} · breaks ${d.vow.breaks}\nSwear: .alphavow swear`, ['.alphavow swear']);
});

cmd('sectbuyback', 'Sect material buyback: bulk grind becomes points (.sectbuyback sell)', ctx => {
  const _d = door(ctx, '.sectbuyback [sell]', { sell: 1 }); if (_d) return _d;
  const j = ensureJ(ctx.u), d = deep(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  const mats = (j.mats?.ore || 0) + (j.mats?.herbs || 0);
  if (sub === 'sell') {
    const tr = trailing(ctx, 1, 'sold', '.sectbuyback sell'); if (tr) return tr;
    if (mats < 5 && j.cores < 1) return R(`🏪 Clerk shakes his head — bring 5+ materials or a core (mats ${mats}, cores ${j.cores}).`);
    const value = buybackValue(mats, j.cores);
    j.mats.ore = 0; j.mats.herbs = 0; j.cores = 0;
    d.sectPoints += value; d.buyback.lots++; d.buyback.earned += value;
    return R(`🏪 *SOLD* — clerk offers ${value.toLocaleString()} points for the lot. Balance ${d.sectPoints.toLocaleString()} points. Months of grinding, one number.`, ['.contributionexchange']);
  }
  return R(`🏪 *SECT BUYBACK* — points ${d.sectPoints.toLocaleString()} · lots sold ${d.buyback.lots} · lifetime ${d.buyback.earned.toLocaleString()}\nCarrying mats ${mats}, cores ${j.cores} (worth ~${buybackValue(mats, j.cores).toLocaleString()} points)\nSell all: .sectbuyback sell`, ['.sectbuyback sell']);
});

cmd('contributionexchange', 'Buy contribution with points: 1 = 1,000 (.contributionexchange buy <n>|audience|debt)', ctx => {
  const _d = door(ctx, '.contributionexchange [buy <n>|audience|debt]', { buy: 2, audience: 1, debt: 1 }); if (_d) return _d;
  const j = ensureJ(ctx.u), d = deep(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'buy') {
    const tr = trailing(ctx, 2, 'bought', '.contributionexchange buy <n>'); if (tr) return tr;
    if (!/^[1-9]\d{0,9}$/.test(ctx.args[1] || ''))
      return R(`🏯 “${String(ctx.args[1] ?? '').slice(0, 40)}” is not a count — nothing bought. Usage: .contributionexchange buy <n> — 1 contribution = 1,000 points.`);
    const n = parseInt(ctx.args[1]);
    const cost = n * CONTRIB_PRICE;
    if (d.sectPoints < cost) return R(`🏯 Need ${cost.toLocaleString()} points (have ${d.sectPoints.toLocaleString()}). Sell materials: .sectbuyback sell`);
    if (!j.sect) return R('🏯 Join a sect first — contribution belongs to a banner. .sect');
    d.sectPoints -= cost; j.contribution += n;
    return R(`🏯 Bought *${n} contribution* for ${cost.toLocaleString()} points. Contribution now ${j.contribution}.`, ['.contributionexchange']);
  }
  if (sub === 'audience') {
    const tr = trailing(ctx, 1, 'bought', '.contributionexchange audience'); if (tr) return tr;
    if (d.sectPoints < 100000) return R(`🏯 Audience with the Sect Leader: 100,000 points here (have ${d.sectPoints.toLocaleString()}).`);
    d.sectPoints -= 100000;
    return R('🏯 Audience granted tomorrow. Questions are not free either — the leader prices every answer.', ['.contributionexchange']);
  }
  if (sub === 'debt') {
    return R('🏯 *DEBT* — no debt stands on your ledger here, so there is nothing to repay and nothing was paid. The leader prices repayment only when a debt exists. Buy: .contributionexchange buy <n>', ['.contributionexchange']);
  }
  return R(`🏯 *CONTRIBUTION EXCHANGE* — points ${d.sectPoints.toLocaleString()} · contribution ${j.contribution}\n1 contribution = 1,000 points · audience 100,000 · debt repayment priced by the leader\nBuy: .contributionexchange buy <n> · Earn points: .sectbuyback`, ['.sectbuyback']);
});

cmd('manaki', 'Mana vs ki: outside force vs inside force, normally exclusive (.manaki path mana|ki|both|train)', ctx => {
  const _d = door(ctx, '.manaki [path mana|ki|both|train]', { path: 2, train: 1 }); if (_d) return _d;
  const j = ensureJ(ctx.u), d = deep(ctx.u), sub = (ctx.args[0] || '').toLowerCase(), arg = (ctx.args[1] || '').toLowerCase();
  if (sub === 'path') {
    if (arg === 'both') {
      const a = attributes(ctx.u);
      if (a.vit < 40) return R(`☯️ Both paths tear a normal body — VIT 40+ required (have ${a.vit}). Dragon/shadow exception is earned, not chosen. Train the body first.`);
      d.pool2.path = 'both'; d.pool2.strain += 20;
      return R(`☯️ *BOTH PATHS* — mana and ki are two sides of one coin, and now you hold both. Strain ${d.pool2.strain}: shared pool, every ki blast starves your spells.`, ['.manaki train']);
    }
    if (arg === 'mana' || arg === 'ki') {
      d.pool2.path = arg;
      return R(arg === 'mana'
        ? '🔮 *MANA PATH* — borrow the world force. Beast crystals grow your pool; your inner force stays locked.'
        : '🥋 *KI PATH* — power from inside the body. Body strength caps your ki; crystals are only weapons/armour to you.', ['.manaki train']);
    }
    return R(arg ? `⚠️ Unknown “${arg.slice(0, 40)}” — path unchanged. Choose: .manaki path mana|ki|both (both needs VIT 40+)`
      : '☯️ Choose: .manaki path mana|ki|both (both needs VIT 40+)');
  }
  if (sub === 'train') {
    if (d.pool2.path === 'undecided') return R('☯️ Choose a path first: .manaki path mana|ki|both');
    if (j.energy < 15) return energyGate(ctx.u, j, 15, 'Mana/ki training');
    j.energy -= 15;
    if (d.pool2.path !== 'ki') d.pool2.mana = Math.min(300, d.pool2.mana + 5);
    if (d.pool2.path !== 'mana') d.pool2.ki = Math.min(300, d.pool2.ki + 5);
    if (d.pool2.path === 'both') d.pool2.strain = Math.max(0, d.pool2.strain - 2);
    return R(`☯️ Mana ${d.pool2.mana} · Ki ${d.pool2.ki} · path ${d.pool2.path} · strain ${d.pool2.strain}. Gathering outside vs inside — same feeling, opposite direction.`, ['.manaki train', '.crystaloverfill']);
  }
  return R(`☯️ *MANA / KI* — path ${d.pool2.path} · mana ${d.pool2.mana} · ki ${d.pool2.ki} · strain ${d.pool2.strain}\nNormal humans: one or the other, divine balance. Exceptions exist.\nChoose: .manaki path mana|ki|both · Train: .manaki train`, ['.manaki path mana', '.manaki path ki']);
});

cmd('crystaloverfill', 'Beast crystal channeling: overfill breaks it, body limit caps you (.crystaloverfill channel)', ctx => {
  const _d = door(ctx, '.crystaloverfill [channel]', { channel: 1 }); if (_d) return _d;
  const j = ensureJ(ctx.u), d = deep(ctx.u), sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'channel') {
    if (j.cores < 1) return R('💠 Need a beast crystal (monster core) to channel.');
    if (d.pool2.path === 'ki') return R('💠 Ki path: crystals cannot grow your inner force — forge them into gear instead (.forge).');
    j.cores--;
    const over = ctx.peace.rng() < 0.25;
    if (over) { d.pool2.strain += 10; return R(`💥 *CRYSTAL BROKE* — gathered too much, added your own by accident. Strain ${d.pool2.strain}. Precise control or shards.`, ['.crystaloverfill channel']); }
    d.pool2.mana = Math.min(300, d.pool2.mana + 15);
    return R(`💠 Channeled clean — mana pool ${d.pool2.mana}${d.pool2.mana >= 300 ? ' (body limit)' : ''}.`, ['.manaki']);
  }
  return R(`💠 *CRYSTAL CHANNELING* — mana ${d.pool2.mana}/300 · cores ${j.cores}\nChannel: .crystaloverfill channel (25% overfill break)`, ['.crystaloverfill channel']);
});

export const NOVELGAP2_COMMANDS = C;
