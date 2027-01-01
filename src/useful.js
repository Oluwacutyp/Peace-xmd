// Useful systems beyond games (owner 2026-12-31): federation/fedban across
// linked groups, gang war with a join flow, group-admin dashboard, and a
// personal-deploy onboarding path. Group/channel management is why a bot
// earns its place in a group — and why someone deploys their own.
import { warnLimitOf } from './defence.js';
import { randomBytes } from 'node:crypto';
import { antilinkMode } from './groupguards.js';
import { breachPersonalVaults, ensureSyndicate } from './syndicate.js';
import { militaryHeader } from './brand.js';
import { starterQuest, exportSettings, importSettings, syncTreasury } from './coherence.js';

const R = (text, extra = {}) => ({ text, buttons: [], ...extra });
const C = [];
const cmd = (name, category, desc, run, opts = {}) =>
  C.push({ name, category, desc, run, usage: opts.usage || `.${name}`,
    aliases: opts.aliases || [], ownerOnly: !!opts.ownerOnly,
    groupOnly: !!opts.groupOnly, adminOnly: !!opts.adminOnly });
const gset = ctx => (ctx.peace.db.groups[ctx.chat] ??= {});
const slug = s => String(s).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const tag = jid => '@' + String(jid).split('@')[0];

// ── Federation ───────────────────────────────────────────────────────────
// Groups link into a federation; a fedban removes the user from every
// linked group (enforced on speak, engine hook below) — Devon shape.
const feds = ctx => (ctx.peace.db.federations ??= {});
const fedOf = ctx => { const id = gset(ctx).fedId; return id ? feds(ctx)[id] : null; };
const fedAdmin = (ctx, fed) => ctx.isOwner || fed.owner === ctx.from ||
  (fed.admins || []).includes(ctx.from);

cmd('federation', 'group', 'Federation: link groups, shared bans (.federation create <name> | join <code> | info | leave)',
  ctx => {
    if (!ctx.isGroup) return R('👥 Federation links groups — run this inside a group.');
    const [sub, ...rest] = ctx.args; const s = (sub || '').toLowerCase();
    const fed = fedOf(ctx);
    if (s === 'admin') return fedAdminCmd(ctx);
    if (s === 'create') {
      if (!ctx.isAdmin && !ctx.isOwner) return R('🛡️ Group admins only — creating a federation is an admin act.');
      if (fed) return R(`🌐 This group is already in *${fed.name}*. Leave first: .federation leave`);
      const name = rest.join(' ') || 'Federation';
      const id = slug(name) + '-' + randomBytes(2).toString('hex');
      const code = randomBytes(3).toString('hex').toUpperCase();
      feds(ctx)[id] = { id, name, code, owner: ctx.from, admins: [ctx.from],
        groups: [ctx.chat], bans: {}, created: Date.now() };
      gset(ctx).fedId = id;
      return R(`🌐 *Federation created: ${name}*\n` +
        `🔑 Join code: ${code} — other group admins run .federation join ${code}\n` +
        `🚫 .fban @user <reason> bans across every linked group (.ban stays local)\n` +
        `👑 .federation admin @user adds a federation admin`,
        { buttons: ['.federation info', '.fbanlist', '.adminpanel'] });
    }
    if (s === 'join') {
      if (!ctx.isAdmin && !ctx.isOwner) return R('🛡️ Group admins only — linking a group is an admin act.');
      const code = (rest[0] || '').toUpperCase();
      const target = Object.values(feds(ctx)).find(f => f.code === code);
      if (!target) return R('🌐 No federation with that code. Check it with the federation owner.');
      if (fed && fed.id !== target.id) return R(`🌐 Already in *${fed.name}* — .federation leave first.`);
      if (!target.groups.includes(ctx.chat)) target.groups.push(ctx.chat);
      fedLog(target, { type: 'group-join', target: ctx.chat, by: ctx.from });
      gset(ctx).fedId = target.id;
      const banned = Object.keys(target.bans || {}).length;
      return R(`🌐 *Linked to ${target.name}* — ${target.groups.length} group(s) in the federation.\n` +
        `🚫 ${banned} fban(s) now enforced here too. .fbanlist to see them.`,
        { buttons: ['.federation info', '.fbanlist', '.adminpanel'] });
    }
    if (s === 'transfer') {
      if (!fed) return R('🌐 No federation here.');
      if (ctx.from !== fed.owner && !ctx.isOwner) return R('👑 Only the federation owner transfers ownership.');
      const target = ctx.mentions[0];
      if (!target) return R('Usage: .federation transfer @newowner');
      fed.owner = target;
      fed.admins = [...new Set([...(fed.admins || []), target])];
      fedLog(fed, { type: 'transfer', target, by: ctx.from });
      return R(`👑 *${fed.name}* ownership transferred to ${tag(target)}.`, { mentions: [target] });
    }
    if (s === 'leave') {
      if (!fed) return R('🌐 This group is not in a federation.');
      if (!ctx.isAdmin && !ctx.isOwner) return R('🛡️ Group admins only.');
      fed.groups = fed.groups.filter(g => g !== ctx.chat);
      delete gset(ctx).fedId;
      return R(`🌐 Left *${fed.name}*. Fedbans no longer enforced here.`);
    }
    if (!fed) return R('🌐 *Federation* — link your groups, ban once, enforced everywhere.\n' +
      '▶ .federation create <name> (admin, here)\n▶ .federation join <code> (admin, other group)\n' +
      '🚫 Then .fban @user <reason> works across all linked groups. Ordinary .ban stays local to one group.',
      { buttons: ['.adminpanel', '.gcsettings'] });
    return R(`🌐 *${fed.name}*\n👑 Owner ${tag(fed.owner)} · admins ${(fed.admins || []).length}\n` +
      `👥 ${fed.groups.length} linked group(s) · 🚫 ${Object.keys(fed.bans || {}).length} fban(s)\n` +
      (fedAdmin(ctx, fed) ? `🔑 Join code: ${fed.code}\n` : '') +
      '▶ .fban @user <reason> · .fbanlist · .fedlog · .federation admin @user · .federation leave',
      { buttons: ['.fbanlist', '.adminpanel', '.gcsettings'] });
  }, { aliases: ['fed'], usage: '.federation create|join|info|leave' });

const fedLog = (fed, entry) => { (fed.log ??= []).push({ at: Date.now(), ...entry });
  if (fed.log.length > 200) fed.log = fed.log.slice(-200); };

// .fban is its OWN command, separate from ordinary .ban (local to one
// group). Never auto-escalate ban -> fban: federation ban is a deliberate
// fed-admin act with a reason.
cmd('fban', 'group', 'Federation ban: remove from every linked group (.fban @user [7d] <reason>)', ctx => {
  const fed = fedOf(ctx);
  if (!fed) return R('🌐 No federation here. Admin: .federation create <name> or .federation join <code>');
  if (!fedAdmin(ctx, fed) && !ctx.isAdmin) return R('🛡️ Federation/group admins only.');
  const target = ctx.mentions[0];
  if (!target) return R('🚫 Who is federation-banned? .fban @user [7d] <reason>, ' +
    'reply to their message with .fban <reason>, or .fban 2348012345678 <reason>. ' +
    'Reason required — deliberate, logged, appealable. Nothing done.');
  if (target === fed.owner || (fed.admins || []).includes(target) ||
      target === ctx.peace.owner || target === ctx.botJid)
    return R('🛡️ Protected: federation owner/admins, bot owner and the bot cannot be fbanned.');
  let rest = ctx.arg.replace(/@\S+/g, '').trim();
  let expires = null, dur = '';
  const dm = rest.match(/^(\d+)([dh])\b\s*/i);
  if (dm) { const n = parseInt(dm[1]); expires = Date.now() + n * (dm[2].toLowerCase() === 'd' ? 864e5 : 36e5);
    dur = `${n}${dm[2].toLowerCase()}`; rest = rest.slice(dm[0].length).trim(); }
  if (!rest) return R('🚫 Reason required: .fban @user [7d] <reason> — deliberate, logged, appealable.');
  (fed.bans ??= {})[target] = { reason: rest, by: ctx.from, at: Date.now(), expires };
  fedLog(fed, { type: 'fban', target, by: ctx.from, reason: rest, dur });
  return R(`🚫 *Fban* ${tag(target)} — ${rest}${dur ? ` · expires in ${dur}` : ' · permanent'}\n` +
    `Enforced in ${fed.groups.length} linked group(s): removed on sight and on join. ` +
    `Appeal: DM the bot .fedappeal <note>. Lift: .unfban @user`,
    { mentions: [target], actions: [{ type: 'participants', op: 'remove', targets: [target] },
      { type: 'dmNotice', target, text: `🚫 You were federation-banned from *${fed.name}*: ${rest}` +
        `${dur ? ` (expires in ${dur})` : ''}. Appeal: reply .fedappeal <note>` }] });
}, { aliases: ['fedban'], usage: '.fban @user [7d] <reason>' });

// Fed-admin management is a federation MODE (.federation admin),
// not a new primary — consolidation law. It was advertised as
// .fedadmin for weeks with no handler behind it (dead door).
function fedAdminCmd(ctx) {
  const fed = fedOf(ctx);
  if (!fed) return R('🌐 No federation here. Admin: .federation create <name> or .federation join <code>');
  const sub = (ctx.args[1] || '').toLowerCase();
  if (sub === 'list' || !ctx.mentions[0])
    return R(`🌐 *${fed.name} fed admins*\n👑 Owner ${tag(fed.owner)}\n` +
      (fed.admins || []).map(j => `│ 🛡️ ${tag(j)}`).join('\n') +
      '\n▶ Add: .federation admin @user (fed owner) · Remove: .federation admin remove @user',
      { mentions: [fed.owner, ...(fed.admins || [])] });
  if (ctx.from !== fed.owner && !ctx.isOwner)
    return R('👑 Only the federation owner manages fed admins. Your role: .permissions');
  const target = ctx.mentions[0];
  if (sub === 'remove') {
    if (target === fed.owner) return R('👑 The federation owner cannot be removed — transfer first: .federation transfer @user');
    fed.admins = (fed.admins || []).filter(j => j !== target);
    fedLog(fed, { type: 'fedadmin-remove', target, by: ctx.from });
    return R(`🛡️ ${tag(target)} removed from *${fed.name}* fed admins.`, { mentions: [target] });
  }
  fed.admins = [...new Set([...(fed.admins || []), target])];
  fedLog(fed, { type: 'fedadmin-add', target, by: ctx.from });
  return R(`🛡️ *${tag(target)} is now a fed admin of ${fed.name}* — can .fban/.unfban across ${fed.groups.length} linked group(s), logged + appealable.`,
    { mentions: [target], buttons: ['.fbanlist', '.permissions'] });
}

cmd('unfban', 'group', 'Lift a federation ban (.unfban @user)', ctx => {
  const fed = fedOf(ctx);
  if (!fed) return R('🌐 No federation here.');
  if (!fedAdmin(ctx, fed) && !ctx.isAdmin) return R('🛡️ Federation/group admins only.');
  const target = ctx.mentions[0];
  if (!target || !fed.bans?.[target]) return R('✅ Who is unfbanned? .unfban @user, ' +
    'reply to their message with .unfban, or .unfban 2348012345678 (must be fbanned). Nothing done.');
  delete fed.bans[target];
  fedLog(fed, { type: 'unfban', target, by: ctx.from });
  return R(`✅ Fban lifted for ${tag(target)} across *${fed.name}*.`, { mentions: [target] });
}, { aliases: ['unfedban'], usage: '.unfban @user' });

cmd('fbanlist', 'group', 'List federation bans + appeals', ctx => {
  const fed = fedOf(ctx);
  if (!fed) return R('🌐 No federation here. .federation to start one.');
  const rows = Object.entries(fed.bans || {});
  if (!rows.length) return R(`🌐 *${fed.name}* — no fbans. Clean federation.`);
  return R(`🚫 *${fed.name} fbans (${rows.length})*\n` +
    rows.map(([jid, b]) => `│ ${tag(jid)} — ${b.reason}` +
      (b.expires ? ` · expires ${new Date(b.expires).toISOString().slice(0, 10)}` : '') +
      (b.appeal ? `\n│   📩 appeal: ${b.appeal}` : '')).join('\n'),
    { mentions: rows.map(([jid]) => jid) });
}, { aliases: ['fedbans', 'fedlist'] });

cmd('fedlog', 'group', 'Federation audit log (fbans, joins, transfers)', ctx => {
  const fed = fedOf(ctx);
  if (!fed) return R('🌐 No federation here.');
  if (!fedAdmin(ctx, fed) && !ctx.isAdmin) return R('🛡️ Federation/group admins only.');
  const rows = (fed.log || []).slice(-15).reverse();
  if (!rows.length) return R(`🌐 *${fed.name}* — log empty.`);
  return R(`📜 *${fed.name} log*\n` + rows.map(e =>
    `│ ${new Date(e.at).toISOString().slice(0, 10)} ${e.type} ${e.target ? tag(e.target) : ''}` +
    `${e.reason ? ' — ' + e.reason : ''} by ${tag(e.by || '')}`).join('\n'));
});

cmd('fedappeal', 'tools', 'Appeal a federation ban (DM the bot: .fedappeal <note>)', ctx => {
  const note = ctx.arg.trim();
  if (!note) return R('📩 Usage: .fedappeal <why the fban is wrong> — fed admins see it in .fbanlist');
  let found = null;
  for (const fed of Object.values(ctx.peace.db.federations || {}))
    if (fed.bans?.[ctx.from]) { const b = fed.bans[ctx.from];
      b.appeal = note.slice(0, 300);
      (b.appeals ??= []).push({ at: Date.now(), note: b.appeal }); // history, never overwritten
      found = fed; }
  if (!found) return R('📩 No active fban found for you. If you were banned locally, ask that group admin (.unban is local).');
  fedLog(found, { type: 'appeal', target: ctx.from, by: ctx.from, reason: note.slice(0, 120) });
  return R(`📩 Appeal recorded for *${found.name}* (#${found.bans[ctx.from].appeals.length}) — fed admins review it in .fbanlist; history is kept, not overwritten.`);
}, { usage: '.fedappeal <note>' });

// Engine enforcement hook: fedbanned user speaking in a linked group.
export function fedBanHit(db, chat, from) {
  const fedId = db.groups?.[chat]?.fedId;
  if (!fedId) return null;
  const fed = db.federations?.[fedId];
  const ban = fed?.bans?.[from];
  if (!ban) return null;
  if (ban.expires && ban.expires < Date.now()) { delete fed.bans[from]; return null; }
  return { text: `🚫 ${tag(from)} is fbanned from *${fed.name}* (${ban.reason}) — removed.`,
    buttons: [], mentions: [from],
    actions: [{ type: 'participants', op: 'remove', targets: [from] }] };
}

// ── Gang war ─────────────────────────────────────────────────────────────
// Discoverable join flow + leader-vs-leader war. Power = members' level
// + units, so economy play feeds the war instead of a coin flip.
const gangs = ctx => {
  const db = ctx.peace.db;
  if (!db.gangs || typeof db.gangs !== 'object' || Array.isArray(db.gangs)) db.gangs = {};
  // Corrupt persisted gangs never throw or render raw: drop non-objects
  // and empty-id junk, sanitize every survivor through the syndicate
  // ensure (members deduped/JID-shaped, numerics finite, name bounded).
  for (const [key, g] of Object.entries(db.gangs)) {
    if (!g || typeof g !== 'object' || Array.isArray(g)) { delete db.gangs[key]; continue; }
    ensureSyndicate(g);
    if (!g.id) { delete db.gangs[key]; continue; }
    if (key !== g.id) {
      if (db.gangs[g.id]) { delete db.gangs[key]; continue; }
      db.gangs[g.id] = g; delete db.gangs[key];
    }
  }
  return db.gangs;
};
const gangOf = ctx => Object.values(gangs(ctx)).find(g => g.members.includes(ctx.from));
const numOf = (v, hi = 1000000) =>
  (typeof v === 'number' && Number.isFinite(v) && v > 0) ? Math.min(hi, Math.floor(v)) : 0;
const gangPower = (ctx, g) => g.members.reduce((s, jid) => {
  const u = ctx.peace.db.users?.[jid];
  const units = (u?.units && typeof u.units === 'object' && !Array.isArray(u.units))
    ? Object.values(u.units).reduce((a, n) => a + numOf(n), 0) : 0;
  return s + 10 + Math.max(1, numOf(u?.level, 10000)) * 5 +
    numOf(u?.jianghu?.realm, 1000) * 25 + units;
}, 0);
// Resolve a gang by exact id or exact full name (multiword names work).
// A known id followed by extra words is named as extra, never silently
// eaten and never misreported as "no gang".
const resolveGang = (ctx, rest) => {
  const all = gangs(ctx);
  const full = all[slug(rest.join(' '))];
  if (full) return { g: full };
  if (rest.length > 1 && all[slug(rest[0])]) return { extra: rest.slice(1).join(' ') };
  return {};
};
const gangInfo = (ctx, g) => R(`⚔️ *${g.name}* — ${g.members.length} member(s) · ${g.wins}W/${g.losses}L\n` +
  `💪 Power ${gangPower(ctx, g)} · 🏦 Treasury ₦${g.treasury.toLocaleString()} · 🏴 rep ${g.rep} · territory ${g.territoryPts}pts\n` +
  `▶ .gangwar <gang-id> · .gang list · .gang leave`,
  { buttons: ['.gang list', '.hq'], exactButtons: true });

cmd('gang', 'group', 'Gangs: create / join / leave / list / info — then .gangwar', ctx => {
  const [sub, ...rest] = ctx.args; const s = (sub || '').toLowerCase();
  const mine = gangOf(ctx);
  if (s && !['create', 'join', 'leave', 'list', 'info'].includes(s))
    return R(`⚔️ Unknown gang door “${String(sub).slice(0, 40)}” — nothing changed. Doors: create · join · leave · list · info`,
      { buttons: ['.gang list', '.gang info'], exactButtons: true });
  if (s === 'create') {
    if (mine) return R(`⚔️ You are already in *${mine.name}*. .gang leave first.`,
      { buttons: ['.gang leave', '.gang info'], exactButtons: true });
    const raw = rest.join(' ').trim().replace(/\s+/g, ' ');
    const name = raw || `${String(ctx.u.name || 'Peace').slice(0, 30)}'s Gang`;
    if (raw && (raw.length < 2 || raw.length > 40 || raw.includes('@') || !slug(raw)))
      return R(`⚔️ Gang name refused — 2–40 characters, letters/numbers/spaces, never a phone/JID. Nothing founded. Try: .gang create Alpha Crew`,
        { buttons: ['.gang list'], exactButtons: true });
    const id = slug(name);
    const existing = gangs(ctx)[id];
    if (existing) return R(`⚔️ *${existing.name}* exists — join it: .gang join ${id}`,
      { buttons: [`.gang join ${id}`, '.gang list'], exactButtons: true });
    gangs(ctx)[id] = { id, name, leader: ctx.from, members: [ctx.from],
      wins: 0, losses: 0, treasury: 0, created: Date.now() };
    ensureSyndicate(gangs(ctx)[id]);
    return R(`⚔️ *Gang founded: ${name}*\n👑 Leader: you · members 1\n` +
      `▶ Others join: .gang join ${id}\n▶ Declare war: .gangwar <gang-id> · .gang list`,
      { buttons: ['.gang list', '.gang info'], exactButtons: true });
  }
  if (s === 'join') {
    if (!rest.length) return R('⚔️ Which gang? .gang join <id> — .gang list shows gangs and join ids.',
      { buttons: ['.gang list'], exactButtons: true });
    const { g, extra } = resolveGang(ctx, rest);
    if (extra) return R(`⚔️ Extra words “${extra.slice(0, 40)}” — nobody joined. Join with just the id: .gang join ${slug(rest[0])}`,
      { buttons: ['.gang list'], exactButtons: true });
    if (!g) return R(`⚔️ No gang by that name — “${rest.join(' ').slice(0, 40)}” named, nobody joined. .gang list shows gangs and join ids.`,
      { buttons: ['.gang list'], exactButtons: true });
    if (mine && mine.id === g.id) return R(`⚔️ You are already in *${g.name}* — ${g.members.length} member(s), power ${gangPower(ctx, g)}.`,
      { buttons: ['.gang info', '.gang list'], exactButtons: true });
    if (mine) return R(`⚔️ Already in *${mine.name}* — .gang leave first.`,
      { buttons: ['.gang leave', '.gang info'], exactButtons: true });
    if (g.closed) return R(`🔒 *${g.name}* roster is CLOSED (${g.members.length}/75) — an officer must .clan invite you.`);
    if (g.members.length >= 75) return R(`👥 *${g.name}* roster full 75/75.`);
    g.members.push(ctx.from);
    return R(`⚔️ *${ctx.u.name} joined ${g.name}* — ${g.members.length} member(s), power ${gangPower(ctx, g)}.`,
      { buttons: ['.gang info', '.gang list'], exactButtons: true });
  }
  if (s === 'leave') {
    if (rest.length) return R(`⚔️ Extra words “${rest.join(' ').slice(0, 40)}” — you have not left anything. Bare .gang leave leaves your gang.`,
      { buttons: ['.gang info'], exactButtons: true });
    if (!mine) return R('⚔️ You are not in a gang. .gang list to find one.',
      { buttons: ['.gang list'], exactButtons: true });
    const sealed = numOf(mine.personalVaults?.[ctx.from], Number.MAX_SAFE_INTEGER);
    if (sealed) {
      delete mine.personalVaults[ctx.from];
      ctx.u.bank = numOf(ctx.u.bank, Number.MAX_SAFE_INTEGER) + sealed;
    }
    mine.members = mine.members.filter(m => m !== ctx.from);
    if (!mine.members.includes(mine.leader)) mine.leader = mine.members[0] || null;
    if (!mine.members.length) delete gangs(ctx)[mine.id];
    return R(`⚔️ Left *${mine.name}*.` + (sealed ? ` 🔐 Your clan personal vault ${'₦' + sealed.toLocaleString()} returned to your bank — sealed money is never hostage.` : ''),
      { buttons: ['.gang list'], exactButtons: true });
  }
  if (s === 'list') {
    const all = Object.values(gangs(ctx));
    if (!all.length) {
      if (rest.length) return R(`⚔️ Extra words “${rest.join(' ').slice(0, 40)}” — no gangs yet. Found one: .gang create <name>`,
        { buttons: ['.gang create Syndicate'], exactButtons: true });
      return R('⚔️ No gangs yet. Found one: .gang create <name>',
        { buttons: ['.gang create Syndicate'], exactButtons: true });
    }
    const pages = Math.max(1, Math.ceil(all.length / 20));
    let page = 1;
    if (rest.length) {
      if (rest.length > 1 || !/^[1-9][0-9]*$/.test(rest[0]))
        return R(`⚔️ “${rest.join(' ').slice(0, 40)}” is not a page — .gang list shows page 1 of ${pages}; .gang list <page> for more.`,
          { buttons: ['.gang list'], exactButtons: true });
      page = Number(rest[0]);
      if (page > pages) return R(`⚔️ Page ${page} does not exist — ${all.length} gang(s), ${pages} page(s). .gang list ${pages} is the last.`,
        { buttons: [`.gang list ${pages}`], exactButtons: true });
    }
    const rows = all.slice((page - 1) * 20, page * 20);
    return R(`⚔️ *Gangs* (page ${page}/${pages}, ${all.length} total)\n` + rows.map(g =>
      `│ *${g.name}* (${g.id}) — ${g.members.length} member(s) · ${g.wins}W/${g.losses}L · power ${gangPower(ctx, g)}`).join('\n') +
      '\n▶ Join: .gang join <id>' + (page < pages ? `\n▶ More: .gang list ${page + 1}` : ''),
      { buttons: page < pages ? [`.gang list ${page + 1}`] : ['.gang info'], exactButtons: true });
  }
  if (s === 'info' && rest.length) {
    const { g, extra } = resolveGang(ctx, rest);
    if (extra) return R(`⚔️ Extra words “${extra.slice(0, 40)}” — nothing shown. Info takes one gang: .gang info ${slug(rest[0])}`,
      { buttons: ['.gang list'], exactButtons: true });
    if (!g) return R(`⚔️ No gang by that name — “${rest.join(' ').slice(0, 40)}” named. .gang list shows gangs and ids.`,
      { buttons: ['.gang list'], exactButtons: true });
    return gangInfo(ctx, g);
  }
  if (mine) return gangInfo(ctx, mine);
  return R('⚔️ *Gang war* — crew up, grow power, fight other gangs.\n' +
    '▶ .gang create <name> · .gang join <id> · .gang list\n' +
    '💪 Power grows with members, levels and hired units (.hire).',
    { buttons: ['.gang list', '.hq', '.clash'], exactButtons: true });
}, { usage: '.gang create|join|leave|list|info' });

cmd('gangwar', 'group', 'Declare/accept gang war (.gangwar <gang-id> | accept)', ctx => {
  const mine = gangOf(ctx);
  if (!mine) return R('⚔️ Join or found a gang first: .gang list · .gang create <name>',
    { buttons: ['.gang list'], exactButtons: true });
  const s = (ctx.args[0] || '').toLowerCase();
  const db = ctx.peace.db;
  if (!db.gangWars || typeof db.gangWars !== 'object' || Array.isArray(db.gangWars)) db.gangWars = {};
  const wars = db.gangWars;
  // Corrupt war records never fight: drop non-objects and self-wars.
  for (const [key, w] of Object.entries(wars))
    if (!w || typeof w !== 'object' || typeof w.from !== 'string' ||
        typeof w.to !== 'string' || w.from === w.to) delete wars[key];
  if (s === 'accept') {
    if (ctx.args.length > 1) return R(`⚔️ Extra words “${ctx.args.slice(1).join(' ').slice(0, 40)}” — no war accepted. Bare .gangwar accept fights the waiting challenge.`,
      { buttons: ['.gang info'], exactButtons: true });
    const w = Object.values(wars).find(x => x.to === mine.id);
    if (!w) return R('⚔️ No war challenge waiting for your gang.',
      { buttons: ['.gang list'], exactButtons: true });
    if (mine.leader !== ctx.from) return R('👑 Only your gang leader accepts war.');
    delete wars[w.from];
    const atk = gangs(ctx)[w.from], def = mine;
    if (!atk) return R('⚔️ Challenging gang disbanded. War void.');
    ensureSyndicate(atk); ensureSyndicate(def);
    const pa = gangPower(ctx, atk) * (0.8 + ctx.peace.rng() * 0.4);
    const pd = gangPower(ctx, def) * (0.8 + ctx.peace.rng() * 0.4);
    const winner = pa === pd ? null : (pa > pd ? atk : def);
    const loser = winner === atk ? def : atk;
    if (!winner) return R(`⚔️ *${atk.name} vs ${def.name}* — draw. Both gangs stand.`,
      { buttons: ['.gang list', '.gang info'], exactButtons: true });
    winner.wins++; loser.losses++;
    winner.rep += 5; loser.rep += 1;
    winner.territoryPts += 10;
    loser.territoryPts = Math.max(0, loser.territoryPts - 5);
    let loot = Math.min(loser.treasury, 50000);
    loser.treasury -= loot;
    ensureSyndicate(loser); syncTreasury(loser);
    const breach = breachPersonalVaults(loser, winner === atk ? pa : pd, winner === atk ? pd : pa, ctx.peace.rng);
    loot += breach.total;
    winner.treasury += loot; syncTreasury(winner);
    return R(militaryHeader('Galaxy Syndicate Command') + `\n⚔️ *${atk.name} vs ${def.name}*\n🏆 *${winner.name} wins the gang war!*` +
      (breach.total ? ` 🔐 Personal vaults breached: ₦${breach.total.toLocaleString()} cracked (${Math.round(breach.pct * 100)}% each).` : breach.sealed ? ` 🔐 ${loser.name} personal vaults held.` : '') +
      (loot ? ` Loot ₦${loot.toLocaleString()} from the treasury.` : '') +
      `\n🏴 Territory ${winner.name} ${winner.territoryPts}pts · ${loser.name} ${loser.territoryPts}pts · rep ${winner.rep}/${loser.rep}` +
      `\n📊 ${winner.name} ${winner.wins}W/${winner.losses}L · ${loser.name} ${loser.wins}W/${loser.losses}L`,
      { buttons: ['.gang list', '.gang info'], exactButtons: true });
  }
  if (!ctx.args.length) return R('⚔️ Declare on whom? .gangwar <gang-id> — .gang list shows ids. Accept a challenge with .gangwar accept',
    { buttons: ['.gang list'], exactButtons: true });
  const { g: target, extra } = resolveGang(ctx, ctx.args);
  if (extra) return R(`⚔️ Extra words “${extra.slice(0, 40)}” — no war declared. Declare with just the id: .gangwar ${slug(ctx.args[0])}`,
    { buttons: ['.gang list'], exactButtons: true });
  if (!target) return R(`⚔️ No gang by that name — “${ctx.arg.slice(0, 40)}” named, no war declared. .gang list shows ids; accept with .gangwar accept`,
    { buttons: ['.gang list'], exactButtons: true });
  if (target.id === mine.id) return R('⚔️ You cannot declare war on your own gang.');
  if (mine.leader !== ctx.from) return R('👑 Only your gang leader declares war.');
  const pending = wars[mine.id];
  if (pending) return R(`⚔️ *${mine.name}* already has a challenge waiting on *${gangs(ctx)[pending.to]?.name || pending.to}* — it stands until they accept. Nothing overwritten.`,
    { buttons: ['.gang info'], exactButtons: true });
  wars[mine.id] = { from: mine.id, to: target.id, at: Date.now() };
  return R(`⚔️ *${mine.name} declares war on ${target.name}!*\n` +
    `💪 Power ${gangPower(ctx, mine)} vs ${gangPower(ctx, target)}\n` +
    `👑 ${tag(target.leader)} — accept: .gangwar accept`,
    { mentions: target.leader ? [target.leader] : [], buttons: ['.gang list'], exactButtons: true });
}, { usage: '.gangwar <gang-id>|accept' });

// ── Admin dashboard ──────────────────────────────────────────────────────
const PROTECTION_KEYS = ['antibadword', 'antitag', 'antistatusmention', 'antidelete',
  'antiedit', 'antipromote', 'antidemote', 'antiviewonce', 'autosticker',
  'welcome', 'goodbye', 'antiforeign', 'antispam'];
cmd('adminpanel', 'group', 'Group admin dashboard — protection, federation, channel, deploy', ctx => {
  if (ctx.arg) return R(`🛡️ .adminpanel takes no argument — “${ctx.arg.slice(0, 40)}” named, nothing shown. Bare .adminpanel opens it.`, { buttons: ['.adminpanel', '.gcsettings'], exactButtons: true });
  const g = ctx.isGroup ? gset(ctx) : {}; if (ctx.isGroup) g.questPanel = true;
  const on = PROTECTION_KEYS.filter(k => g[k]);
  const fed = ctx.isGroup ? fedOf(ctx) : null;
  const warns = Object.values(g.warns && typeof g.warns === 'object' && !Array.isArray(g.warns) ? g.warns : {}).reduce((a, n) => a + (Number.isFinite(n) && n > 0 ? n : 0), 0);
  return R([
    '🛡️ *ADMIN PANEL* — Peace-xmd',
    `│ 🔗 Antilink: ${ctx.isGroup ? antilinkMode(g).toUpperCase() : '—'} (.antilink off|warn|delete|kick)`,
    `│ 🧱 Protection: ${on.length}/${PROTECTION_KEYS.length} ON${on.length ? ' — ' + on.join(', ') : ''} (.gcsettings)`,
    `│ ⚠️ Warn limit ${warnLimitOf(g)} · active warnings ${warns} (.warnings)`,
    `│ 👋 Welcome ${g.welcome ? 'ON' : 'OFF'} · rules ${g.rules ? 'set' : 'not set'} (.setwelcome .rules)`,
    `│ 🌐 Federation: ${fed ? `*${fed.name}* · ${fed.groups.length} group(s) · ${Object.keys(fed.bans || {}).length} fban(s)` : 'none — .federation create <name>'}`,
    `│ 💓 World pulse: ${g.worldPulse ? 'ON' : 'OFF'} · world ${['real','galaxy','blend','cultivation'].includes(g.worldMode) ? g.worldMode : 'blend'} (.worldpulse .worldmode)`,
    '│ 📡 Channel: .chanauto · .chanpost · .chanstats',
    '│ 🤖 Own bot: .deploy — pair your number, run Peace-xmd yourself',
  ].join('\n'), { buttons: ['.gcsettings', '.federation info', '.groupinfo', '.deploy'] });
}, { aliases: ['panel'], usage: '.adminpanel' });

// ── Personal deploy onboarding ───────────────────────────────────────────
cmd('deploy', 'tools', 'Deploy your own Peace-xmd — pair, starter quest, settings export/import (.deploy quest|export|import <code>)', ctx => {
  const sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'quest') {
    if (!ctx.isGroup) return R('🧭 Starter quest reads live group state — run .deploy quest inside your group.', { buttons: ['.deploy'] });
    const q = starterQuest(ctx.peace.db, ctx.chat);
    return R(q.text, { buttons: ['.adminpanel', '.permissions', '.deploy export'] });
  }
  if (sub === 'export') {
    if (!ctx.isGroup) return R('📦 Settings export is per-group — run .deploy export inside the group whose settings travel.');
    if (!ctx.isAdmin && !ctx.isOwner) return R('🛡️ Group admins export settings.');
    return R(`📦 *Settings bundle* (welcome/rules/protection/federation name — never creds, pair fresh per bot):\n${exportSettings(ctx.peace.db, ctx.chat)}\nImport on the new deploy, inside its group: .deploy import <code>`);
  }
  if (sub === 'import') {
    if (!ctx.isGroup) return R('📦 Settings import applies to a group — run .deploy import <code> inside the target group.');
    if (!ctx.isAdmin && !ctx.isOwner) return R('🛡️ Group admins import settings.');
    const r = importSettings(ctx.peace.db, ctx.chat, ctx.args[1] || '');
    if (!r.ok) return R(`📦 Could not import — ${r.error}. Export a fresh bundle on the old deploy: .deploy export`);
    return R(`📦 *Settings imported* — applied: ${r.applied.join(', ') || 'none'}${r.federation ? `\n🌐 Federation was *${r.federation}* — re-link here: .federation create ${r.federation} or join its code` : ''}\nQuest progress: .deploy quest`,
      { buttons: ['.deploy quest', '.adminpanel'] });
  }
  return R([
  '🤖 *Deploy your own Peace-xmd* 🥷🏼',
  '1️⃣ Pick a spare WhatsApp number for the bot (keep your personal as owner/admin).',
  '2️⃣ Pair it: open the pair page /pair or set PEACE_PAIR_NUMBER + PEACE_PAIR_MODE=code, then WhatsApp → Linked devices → Link with phone number → enter the code.',
  '3️⃣ Host it anywhere Node runs: free bot hosts (256MB is enough — Peace-xmd idles ~115MB), a VPS, or your phone (Termux). Keep .creds persistent or you re-pair every restart.',
  '4️⃣ Set PEACE_OWNER=<your number>, add the bot to your group, make it admin, .adminpanel to configure.',
  '5️⃣ Starter quest: .deploy quest — steps read from live group state (adminpanel, welcome, protection, federation, community).',
  '6️⃣ Import identity/settings: .deploy export on the old deploy → .deploy import <code> in the new group (settings only, never creds — pair fresh per bot; full data/peace.json copy also works).',
  '▶ .pair — pairing status · .permissions — who can run what · .menu group — admin tools',
].join('\n'), { buttons: ['.deploy quest', '.adminpanel', '.house'] });
}, { aliases: ['getbot', 'ownbot'], usage: '.deploy [quest|export|import <code>]' });


// ── WhatsApp Community ───────────────────────────────────────────────────
// Honest visibility: Baileys groupFetchAllParticipating lists only groups
// the bot account participates in; group metadata carries linkedParent
// (community JID) + isCommunityAnnounce for those. There is NO API to
// enumerate community groups the bot is not in, and invite codes need bot
// admin in that group. Federation links onto community groups opt-in.
export function formatCommunity(groups, hereJid, parentJid) {
  const mine = (groups || []).filter(g => parentJid && g.linkedParent === parentJid);
  if (!parentJid) return '🌌 This group is not linked to a WhatsApp Community (or metadata not visible to the bot).\n' +
    'I can only see groups I am a member of — add me to community groups to list them here. .federation links groups for shared bans.';
  const rows = mine.map(g => `│ ${g.isCommunityAnnounce ? '📣' : '👥'} *${g.subject || g.jid}*` +
    `${g.jid === hereJid ? ' (here)' : ''} · bot ${g.botAdmin ? 'admin 🛡️' : 'member'}` +
    (g.invite ? `\n│   🔗 ${g.invite}` : ''));
  return `🌌 *Community groups I can see (${mine.length})*\n${rows.join('\n')}\n` +
    'ℹ️ WhatsApp only exposes groups I am a member of — I can\'t see community groups I haven\'t joined, ' +
    'and invite links need me as admin in that group.\n' +
    '🌐 Link them for shared bans: .federation create <name> here, .federation join <code> in each group (opt-in).\n' +
    '📡 Channel: .house · .chanauto for channel posting.';
}
cmd('community', 'group', 'WhatsApp Community: groups the bot can see/admins + channel', ctx => {
  if (ctx.isGroup) gset(ctx).questCommunity = true;
  return R('🌌 Checking community groups…', { action: { type: 'communityList' } });
},
  { aliases: ['communities'], usage: '.community' });


cmd('permissions', 'group', 'Permission matrix: who can run what (member/admin/owner/fed-admin)', ctx => {
  const fed = ctx.isGroup ? fedOf(ctx) : null;
  const roles = [ctx.isOwner ? 'bot owner' : null, ctx.isAdmin ? 'group admin' : 'member',
    fed && fed.owner === ctx.from ? 'fed owner' : fed && (fed.admins || []).includes(ctx.from) ? 'fed admin' : null]
    .filter(Boolean).join(' + ');
  return R([
  '🛡️ *PERMISSION MATRIX*',
  `│ 👤 You here: *${roles}*${fed ? ` · federation *${fed.name}*` : ''}`, 
  '│ 👤 Member: games, economy, Galaxy, .groupinfo .rules (view), .community',
  '│ 🛡️ Group admin: .kick .warn .ban (local) .antilink .gcsettings toggles .tagall .lock .setwelcome',
  '│ 🌐 Fed admin: .fban/.unfban (reason required, logged, appealable) — never auto from .ban',
  '│ 👑 Bot owner: .broadcast .restart .sudo .mode — group admins cannot',
  '│ 🤖 Bot must be group admin for removals/settings to execute.',
  'Ordinary members cannot trigger admin commands even though the bot is admin — proven in test/security.test.js.',
].join('\n'), { buttons: ['.adminpanel', '.federation info'] });
}, { aliases: ['perms'], usage: '.permissions' });

export const USEFUL_COMMANDS = C;
