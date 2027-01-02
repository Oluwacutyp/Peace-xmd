// Useful systems beyond games (owner 2026-12-31): federation/fedban across
// linked groups, gang war with a join flow, group-admin dashboard, and a
// personal-deploy onboarding path. Group/channel management is why a bot
// earns its place in a group — and why someone deploys their own.
import { warnLimitOf } from './defence.js';
import { leftText } from './corepack.js';
import { randomBytes } from 'node:crypto';
import { antilinkMode } from './groupguards.js';
import { breachPersonalVaults, ensureSyndicate } from './syndicate.js';
import { militaryHeader } from './brand.js';
import { starterQuest, exportSettings, importSettings, syncTreasury } from './coherence.js';
import { recordLedger, treasuryIn } from './groupfocus.js';
import { recordEvent } from './smdpack.js';
import { travelPlan, recordRegroup, regroupRefusal, waitText } from './regroup.js';
import { resolveForces } from './forces.js';

const R = (text, extra = {}) => ({ text, buttons: [], ...extra });
const C = [];
const cmd = (name, category, desc, run, opts = {}) =>
  C.push({ name, category, desc, run, usage: opts.usage || `.${name}`,
    aliases: opts.aliases || [], ownerOnly: !!opts.ownerOnly,
    groupOnly: !!opts.groupOnly, adminOnly: !!opts.adminOnly });
const gset = ctx => (ctx.peace.db.groups[ctx.chat] ??= {});
const slug = s => String(s).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const tag = jid => '@' + String(jid).split('@')[0];
// servercap25: live-tail law (servercap24 sibling) — finite, future,
// <=31d, no coercion; corrupt tails grant no benefit.
const liveUntil=(v,now=Date.now())=>typeof v==='number'&&Number.isFinite(v)&&v>now&&v<=now+31*864e5?v:null;

// ── Federation ───────────────────────────────────────────────────────────
// Groups link into a federation; a fedban removes the user from every
// linked group (enforced on speak, engine hook below) — Devon shape.
// Coherence: bogus/extra doors named with nothing changed (leave extra
// used to actually leave, admin bogus @user used to add an admin);
// corrupt persisted federations sanitized before any read (admins as a
// string used to substring-grant fban, groups as a string threw on
// leave, null ban / junk log dates threw on fbanlist/fedlog).
// next55: finite-but-absurd dates (expires/log at = 1e20) still threw
// Invalid time value on fbanlist/fedlog, a prototype fedId
// (constructor/__proto__) resolved through Object.prototype and
// crashed every federation door, expired bans were counted/listed
// as active, and newline name/reason/appeal forged extra rows.
const FED_JID = /^[^\s@]{1,64}@(s\.whatsapp\.net|lid)$/;
const FED_GROUP = /^[^\s@]{1,64}@g\.us$/;
// Single-line only: a stored newline must never forge a list row.
const fedStr = (v, cap) => (typeof v === 'string'
  ? v.replace(/[\s\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, cap) : '');
// Door-produced stamps are Date.now(); allow clock skew, nothing absurd.
const fedTime = v => (typeof v === 'number' && Number.isFinite(v) &&
  v > 0 && v <= Date.now() + 31 * 864e5) ? v : 0;
// Door durations cap at 365d; a corrupt expiry reads permanent (the
// existing junk-string rule), never a crash date or a free pass.
const fedExpiry = v => (typeof v === 'number' && Number.isFinite(v) &&
  v > 0 && v <= Date.now() + 366 * 864e5) ? v : null;
const fedActiveBans = fed => Object.entries(fed.bans || {})
  .filter(([, b]) => !(b.expires && b.expires < Date.now()));
const fedCode = () => randomBytes(3).toString('hex').toUpperCase();
function ensureFed(fed, key) {
  if (!fed || typeof fed !== 'object' || Array.isArray(fed)) return null;
  fed.id = slug(fed.id || key || '') || slug(key || '') || 'fed';
  const name = fedStr(fed.name, 40);
  fed.name = (name && !name.includes('@')) ? name : 'Federation';
  if (typeof fed.code !== 'string' || !/^[A-Za-z0-9]{4,12}$/.test(fed.code))
    fed.code = fedCode();
  fed.code = fed.code.toUpperCase();
  fed.owner = (typeof fed.owner === 'string' && FED_JID.test(fed.owner)) ? fed.owner : '';
  fed.admins = [...new Set((Array.isArray(fed.admins) ? fed.admins : [])
    .filter(j => typeof j === 'string' && FED_JID.test(j)))].slice(0, 50);
  if (fed.owner && !fed.admins.includes(fed.owner)) fed.admins.unshift(fed.owner);
  fed.groups = [...new Set((Array.isArray(fed.groups) ? fed.groups : [])
    .filter(g => typeof g === 'string' && FED_GROUP.test(g)))].slice(0, 500);
  const bans = {};
  if (fed.bans && typeof fed.bans === 'object' && !Array.isArray(fed.bans))
    for (const [jid, b] of Object.entries(fed.bans)) {
      if (!FED_JID.test(jid) || !b || typeof b !== 'object' || Array.isArray(b)) continue;
      const clean = { reason: fedStr(b.reason, 200) || 'no reason recorded',
        by: (typeof b.by === 'string' && FED_JID.test(b.by)) ? b.by : '',
        at: fedTime(b.at),
        expires: fedExpiry(b.expires) };
      const appeal = fedStr(b.appeal, 300);
      if (appeal) clean.appeal = appeal;
      if (Array.isArray(b.appeals))
        clean.appeals = b.appeals.filter(a => a && typeof a === 'object' &&
          fedStr(a.note, 300)).slice(-20)
          .map(a => ({ at: fedTime(a.at), note: fedStr(a.note, 300) }));
      bans[jid] = clean;
      if (Object.keys(bans).length >= 1000) break;
    }
  fed.bans = bans;
  fed.log = (Array.isArray(fed.log) ? fed.log : [])
    .filter(e => e && typeof e === 'object' && !Array.isArray(e) && fedTime(e.at))
    .slice(-200)
    .map(e => ({ at: fedTime(e.at), type: fedStr(e.type, 40) || 'event',
      target: fedStr(e.target, 80), by: fedStr(e.by, 80),
      ...(fedStr(e.reason, 200) ? { reason: fedStr(e.reason, 200) } : {}),
      ...(fedStr(e.dur, 12) ? { dur: fedStr(e.dur, 12) } : {}) }));
  fed.created = fedTime(fed.created);
  return fed;
}
function fedStore(db) {
  if (!db.federations || typeof db.federations !== 'object' ||
      Array.isArray(db.federations)) db.federations = {};
  const codes = new Set();
  for (const [key, raw] of Object.entries(db.federations)) {
    const fed = ensureFed(raw, key);
    if (!fed) { delete db.federations[key]; continue; }
    if (key !== fed.id) {
      if (Object.hasOwn(db.federations, fed.id)) { delete db.federations[key]; continue; }
      db.federations[fed.id] = fed; delete db.federations[key];
    }
    // Join codes are the only key in: a duplicate code would link a
    // group to whichever federation happened to be first.
    while (codes.has(fed.code)) fed.code = fedCode();
    codes.add(fed.code);
  }
  return db.federations;
}
const feds = ctx => fedStore(ctx.peace.db);
const fedOf = ctx => { const store = feds(ctx); const id = gset(ctx).fedId;
  const fed = (typeof id === 'string' && Object.hasOwn(store, id)) ? store[id] : null;
  // next75: fedId is what enforcement reads, so the record's
  // group list must contain this group — junk membership
  // drift made info count a different federation than the
  // one banning here. Reconcile on read, cap honoured.
  if (fed && ctx.isGroup && typeof ctx.chat === 'string' &&
      ctx.chat.endsWith('@g.us') && !fed.groups.includes(ctx.chat) &&
      fed.groups.length < 500) fed.groups.push(ctx.chat);
  return fed; };
const fedAdmin = (ctx, fed) => ctx.isOwner || fed.owner === ctx.from ||
  fed.admins.includes(ctx.from);
const fedExtra = tokens => tokens.filter(t => !t.startsWith('@'));

cmd('federation', 'group', 'Federation: link groups, shared bans (.federation create <name> | join <code> | info | leave)',
  ctx => {
    if (!ctx.isGroup) return R('👥 Federation links groups — run this inside a group.');
    const [sub, ...rest] = ctx.args; const s = (sub || '').toLowerCase();
    const fed = fedOf(ctx);
    if (s === 'admin') return fedAdminCmd(ctx);
    if (!['', 'info', 'create', 'join', 'leave', 'transfer'].includes(s))
      return R(`🌐 Unknown federation door “${s.slice(0, 30)}” — nothing changed. ` +
        'Doors: .federation create <name> · join <code> · info · leave · admin @user · transfer @user');
    if (s === 'create') {
      if (!ctx.isAdmin && !ctx.isOwner) return R('🛡️ Group admins only — creating a federation is an admin act.');
      if (fed) return R(`🌐 This group is already in *${fed.name}*. Leave first: .federation leave`);
      const name = rest.join(' ').trim() || 'Federation';
      if (name.length < 2 || name.length > 40 || name.includes('@') || !slug(name))
        return R('🌐 Federation name refused — 2–40 characters, never a number/JID. ' +
          'Try .federation create Shield Crew. Nothing created.');
      const store = feds(ctx);
      if (Object.keys(store).length >= 1000)
        return R('🌐 Federation store is full (1000) — nothing created.');
      let id = slug(name) + '-' + randomBytes(2).toString('hex');
      while (store[id]) id = slug(name) + '-' + randomBytes(2).toString('hex');
      let code = fedCode();
      while (Object.values(store).some(f => f.code === code)) code = fedCode();
      store[id] = { id, name, code, owner: ctx.from, admins: [ctx.from],
        groups: [ctx.chat], bans: {}, log: [], created: Date.now() };
      gset(ctx).fedId = id;
      return R(`🌐 *Federation created: ${name}*\n` +
        `🔑 Join code: ${code} — other group admins run .federation join ${code}\n` +
        `🚫 .fban @user <reason> bans across every linked group (.ban stays local)\n` +
        `👑 .federation admin @user adds a federation admin`,
        { buttons: ['.federation info', '.fbanlist', '.adminpanel'] });
    }
    if (s === 'join') {
      if (!ctx.isAdmin && !ctx.isOwner) return R('🛡️ Group admins only — linking a group is an admin act.');
      if (!rest.length) return R('🌐 Which code? .federation join <code> — the federation owner has it (.federation info there). Nothing linked.');
      if (rest.length > 1) return R('🌐 Extra words after the join code — nothing linked. Exact form: .federation join <code>');
      const code = rest[0].toUpperCase();
      const target = Object.values(feds(ctx)).find(f => f.code === code);
      if (!target) return R('🌐 No federation with that code. Check it with the federation owner.');
      if (fed && fed.id === target.id)
        return R(`🌐 This group is already linked to *${target.name}* — nothing changed.`);
      if (fed) return R(`🌐 Already in *${fed.name}* — .federation leave first.`);
      if (target.groups.length >= 500)
        return R(`🌐 *${target.name}* is full (500 groups) — nothing linked.`);
      target.groups.push(ctx.chat);
      fedLog(target, { type: 'group-join', target: ctx.chat, by: ctx.from });
      gset(ctx).fedId = target.id;
      const banned = fedActiveBans(target).length;
      return R(`🌐 *Linked to ${target.name}* — ${target.groups.length} group(s) in the federation.\n` +
        `🚫 ${banned} fban(s) now enforced here too. .fbanlist to see them.`,
        { buttons: ['.federation info', '.fbanlist', '.adminpanel'] });
    }
    if (s === 'transfer') {
      if (!fed) return R('🌐 No federation here.');
      if (ctx.from !== fed.owner && !ctx.isOwner) return R('👑 Only the federation owner transfers ownership.');
      if (ctx.mentions.length > 1) return R('👑 One new owner at a time — tag exactly one person. Nothing transferred.');
      if (fedExtra(rest).length) return R('👑 Extra words — nothing transferred. Exact form: .federation transfer @newowner');
      const target = ctx.mentions[0];
      if (!target) return R('Usage: .federation transfer @newowner');
      if (target === fed.owner) return R(`👑 ${tag(target)} already owns *${fed.name}* — nothing changed.`, { mentions: [target] });
      if (target === ctx.botJid) return R('👑 The bot cannot own a federation — nothing transferred.');
      fed.owner = target;
      if (!fed.admins.includes(target)) fed.admins.push(target);
      fedLog(fed, { type: 'transfer', target, by: ctx.from });
      return R(`👑 *${fed.name}* ownership transferred to ${tag(target)}.`, { mentions: [target] });
    }
    if (s === 'leave') {
      if (rest.length) return R('🌐 Extra words after leave — this group has NOT left. Exact form: .federation leave');
      if (!fed) return R('🌐 This group is not in a federation.');
      if (!ctx.isAdmin && !ctx.isOwner) return R('🛡️ Group admins only.');
      fed.groups = fed.groups.filter(g => g !== ctx.chat);
      delete gset(ctx).fedId;
      return R(`🌐 Left *${fed.name}*. Fedbans no longer enforced here.`);
    }
    if (rest.length) return R('🌐 Extra words after info — nothing shown or changed. Exact form: .federation info');
    if (!fed) return R('🌐 *Federation* — link your groups, ban once, enforced everywhere.\n' +
      '▶ .federation create <name> (admin, here)\n▶ .federation join <code> (admin, other group)\n' +
      '🚫 Then .fban @user <reason> works across all linked groups. Ordinary .ban stays local to one group.',
      { buttons: ['.adminpanel', '.gcsettings'] });
    return R(`🌐 *${fed.name}*\n👑 Owner ${fed.owner ? tag(fed.owner) : 'unknown'} · admins ${fed.admins.length}\n` +
      `👥 ${fed.groups.length} linked group(s) · 🚫 ${fedActiveBans(fed).length} fban(s)\n` +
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
  if (ctx.mentions.length > 1) return R('🚫 One fban at a time — tag exactly one person. Nothing done.');
  const target = ctx.mentions[0];
  if (!target) return R('🚫 Who is federation-banned? .fban @user [7d] <reason>, ' +
    'reply to their message with .fban <reason>, or .fban 2348012345678 <reason>. ' +
    'Reason required — deliberate, logged, appealable. Nothing done.');
  if (target === fed.owner || fed.admins.includes(target) ||
      target === ctx.peace.owner || target === ctx.botJid)
    return R('🛡️ Protected: federation owner/admins, bot owner and the bot cannot be fbanned.');
  if (target === ctx.from) return R('🚫 You cannot fban yourself — nothing done.');
  const existing = fed.bans[target];
  if (existing && !(existing.expires && existing.expires < Date.now()))
    return R(`🚫 ${tag(target)} is already fbanned from *${fed.name}* (${existing.reason}) — ` +
      'appeal history kept. Lift first: .unfban @user', { mentions: [target] });
  let rest = ctx.arg.replace(/@\S+/g, '').trim();
  let expires = null, dur = '';
  const dm = rest.match(/^(\d+)([dh])\b\s*/i);
  if (dm) { const n = parseInt(dm[1]);
    const cap = dm[2].toLowerCase() === 'd' ? 365 : 8760;
    if (!n || n > cap) return R(`🚫 Duration refused — 1${dm[2].toLowerCase()} to ${cap}${dm[2].toLowerCase()}, or none for permanent. Nothing done.`);
    expires = Date.now() + n * (dm[2].toLowerCase() === 'd' ? 864e5 : 36e5);
    dur = `${n}${dm[2].toLowerCase()}`; rest = rest.slice(dm[0].length).trim(); }
  if (!rest) return R('🚫 Reason required: .fban @user [7d] <reason> — deliberate, logged, appealable.');
  if (rest.length > 200) return R('🚫 Reason too long (200 characters max) — shorten it. Nothing done.');
  if (fedActiveBans(fed).length >= 1000 && !existing)
    return R(`🚫 *${fed.name}* fban list is full (1000) — lift old bans first. Nothing done.`);
  fed.bans[target] = { reason: rest, by: ctx.from, at: Date.now(), expires };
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
  const rest = ctx.args.slice(1);
  const sub = (rest[0] || '').toLowerCase();
  const list = () => R(`🌐 *${fed.name} fed admins*\n👑 Owner ${fed.owner ? tag(fed.owner) : 'unknown'}\n` +
    fed.admins.map(j => `│ 🛡️ ${tag(j)}`).join('\n') +
    '\n▶ Add: .federation admin @user (fed owner) · Remove: .federation admin remove @user',
    { mentions: [...new Set([fed.owner, ...fed.admins].filter(Boolean))] });
  if (!rest.length && !ctx.mentions.length) return list();
  if (sub === 'list') {
    if (rest.length > 1) return R('🌐 Extra words after list — nothing shown or changed. Exact form: .federation admin list');
    return list();
  }
  const removing = sub === 'remove';
  if (!removing && rest.length && !rest[0].startsWith('@') && !ctx.mentions.length)
    return R(`🌐 Unknown fed-admin door “${sub.slice(0, 30)}” — nothing changed. ` +
      'Doors: .federation admin list · admin @user · admin remove @user');
  if (ctx.mentions.length > 1) return R('🛡️ One fed admin at a time — tag exactly one person. Nothing changed.');
  if (fedExtra(removing ? rest.slice(1) : rest).length)
    return R('🛡️ Extra words — nothing changed. Exact form: .federation admin [remove] @user');
  if (ctx.from !== fed.owner && !ctx.isOwner)
    return R('👑 Only the federation owner manages fed admins. Your role: .permissions');
  const target = ctx.mentions[0];
  if (!target) return R(removing
    ? '🛡️ Who is removed? .federation admin remove @user — nothing changed.'
    : '🛡️ Who is added? .federation admin @user — nothing changed.');
  if (removing) {
    if (target === fed.owner) return R('👑 The federation owner cannot be removed — transfer first: .federation transfer @user');
    if (!fed.admins.includes(target))
      return R(`🛡️ ${tag(target)} is not a fed admin of *${fed.name}* — nothing changed.`, { mentions: [target] });
    fed.admins = fed.admins.filter(j => j !== target);
    fedLog(fed, { type: 'fedadmin-remove', target, by: ctx.from });
    return R(`🛡️ ${tag(target)} removed from *${fed.name}* fed admins.`, { mentions: [target] });
  }
  if (target === ctx.botJid) return R('🛡️ The bot cannot be a fed admin — nothing changed.');
  if (fed.admins.includes(target))
    return R(`🛡️ ${tag(target)} is already a fed admin of *${fed.name}* — nothing changed.`, { mentions: [target] });
  if (fed.admins.length >= 50) return R(`🛡️ *${fed.name}* fed admins full (50) — nothing changed.`);
  fed.admins.push(target);
  fedLog(fed, { type: 'fedadmin-add', target, by: ctx.from });
  return R(`🛡️ *${tag(target)} is now a fed admin of ${fed.name}* — can .fban/.unfban across ${fed.groups.length} linked group(s), logged + appealable.`,
    { mentions: [target], buttons: ['.fbanlist', '.permissions'] });
}

cmd('unfban', 'group', 'Lift a federation ban (.unfban @user)', ctx => {
  const fed = fedOf(ctx);
  if (!fed) return R('🌐 No federation here.');
  if (!fedAdmin(ctx, fed) && !ctx.isAdmin) return R('🛡️ Federation/group admins only.');
  if (ctx.mentions.length > 1) return R('✅ One unfban at a time — tag exactly one person. Nothing done.');
  if (fedExtra(ctx.args).length)
    return R('✅ Extra words — nothing lifted. Exact form: .unfban @user');
  const target = ctx.mentions[0];
  if (!target || !fed.bans[target]) return R('✅ Who is unfbanned? .unfban @user, ' +
    'reply to their message with .unfban, or .unfban 2348012345678 (must be fbanned). Nothing done.');
  const expired = fed.bans[target].expires && fed.bans[target].expires < Date.now();
  delete fed.bans[target];
  fedLog(fed, { type: 'unfban', target, by: ctx.from });
  return R(expired
    ? `✅ ${tag(target)}'s fban from *${fed.name}* had already expired — record cleared.`
    : `✅ Fban lifted for ${tag(target)} across *${fed.name}*.`, { mentions: [target] });
}, { aliases: ['unfedban'], usage: '.unfban @user' });

cmd('fbanlist', 'group', 'List federation bans + appeals', ctx => {
  const fed = fedOf(ctx);
  if (!fed) return R('🌐 No federation here. .federation to start one.');
  const rows = fedActiveBans(fed);
  if (!rows.length) return R(`🌐 *${fed.name}* — no fbans. Clean federation.`);
  const shown = rows.slice(0, 20);
  return R(`🚫 *${fed.name} fbans (${rows.length})*\n` +
    shown.map(([jid, b]) => `│ ${tag(jid)} — ${b.reason}` +
      (b.expires ? ` · expires ${new Date(b.expires).toISOString().slice(0, 10)}` : '') +
      (b.appeal ? `\n│   📩 appeal: ${b.appeal}` : '')).join('\n') +
    (rows.length > shown.length ? `\n│ …and ${rows.length - shown.length} more (lift old bans to see the rest)` : ''),
    { mentions: shown.map(([jid]) => jid) });
}, { aliases: ['fedbans', 'fedlist'] });

cmd('fedlog', 'group', 'Federation audit log (fbans, joins, transfers)', ctx => {
  const fed = fedOf(ctx);
  if (!fed) return R('🌐 No federation here.');
  if (!fedAdmin(ctx, fed) && !ctx.isAdmin) return R('🛡️ Federation/group admins only.');
  const rows = fed.log.slice(-15).reverse();
  if (!rows.length) return R(`🌐 *${fed.name}* — log empty.`);
  return R(`📜 *${fed.name} log*\n` + rows.map(e =>
    `│ ${new Date(e.at).toISOString().slice(0, 10)} ${e.type} ${e.target ? tag(e.target) : ''}` +
    `${e.reason ? ' — ' + e.reason : ''} by ${e.by ? tag(e.by) : 'unknown'}`).join('\n'));
});

cmd('fedappeal', 'tools', 'Appeal a federation ban (DM the bot: .fedappeal <note>)', ctx => {
  const note = ctx.arg.trim();
  if (!note) return R('📩 Usage: .fedappeal <why the fban is wrong> — fed admins see it in .fbanlist');
  if (note.length > 300) return R('📩 Appeal too long (300 characters max) — shorten it. Nothing recorded.');
  const found = [];
  for (const fed of Object.values(fedStore(ctx.peace.db))) {
    const b = fed.bans[ctx.from];
    if (!b) continue;
    if (b.expires && b.expires < Date.now()) { delete fed.bans[ctx.from]; continue; }
    b.appeal = note;
    (b.appeals ??= []).push({ at: Date.now(), note }); // history, never overwritten
    if (b.appeals.length > 20) b.appeals = b.appeals.slice(-20);
    fedLog(fed, { type: 'appeal', target: ctx.from, by: ctx.from, reason: note.slice(0, 120) });
    found.push(fed);
  }
  if (!found.length) return R('📩 No active fban found for you. If you were banned locally, ask that group admin (.unban is local).');
  const first = found[0];
  return R(`📩 Appeal recorded for *${first.name}* (#${first.bans[ctx.from].appeals.length})` +
    (found.length > 1 ? ` and ${found.length - 1} other federation(s)` : '') +
    ' — fed admins review it in .fbanlist; history is kept, not overwritten.');
}, { usage: '.fedappeal <note>' });

// Engine enforcement hook: fedbanned user speaking in a linked group.
export function fedBanHit(db, chat, from) {
  const fedId = db.groups?.[chat]?.fedId;
  if (typeof fedId !== 'string') return null;
  const store = fedStore(db);
  const fed = Object.hasOwn(store, fedId) ? store[fedId] : null;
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

cmd('gangwar', 'group', 'Clan-war sim: declare/accept/intel/ambush/surrender/prisoners/territory (.gangwar <gang-id>|accept|intel|ambush|surrender <gang-id>)', ctx => {
  const mine = gangOf(ctx);
  if (!mine) return R('⚔️ Join or found a gang first: .gang list · .gang create <name>',
    { buttons: ['.gang list'], exactButtons: true });
  const s = (ctx.args[0] || '').toLowerCase();
  const db = ctx.peace.db;
  if (!db.gangWars || typeof db.gangWars !== 'object' || Array.isArray(db.gangWars)) db.gangWars = {};
  const wars = db.gangWars;
  // Corrupt war records never fight: drop non-objects and self-wars.
  // next75: generated challenges key by challenger (wars[from]);
  // a key-mismatched record was never consumed on accept, so it
  // farmed repeat wars. Challenger/defender must be real gangs
  // and the stamp a real Date.now() envelope.
  for (const [key, w] of Object.entries(wars))
    if (!w || typeof w !== 'object' || Array.isArray(w) ||
        typeof w.from !== 'string' || typeof w.to !== 'string' ||
        w.from === w.to || key !== w.from ||
        !gangs(ctx)[w.from] || !gangs(ctx)[w.to] ||
        typeof w.at !== 'number' || !Number.isFinite(w.at) ||
        w.at <= 0 || w.at > Date.now() + 31 * 864e5) delete wars[key];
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
  // ── Clan-war sim (item 31): intel/ambush/surrender/prisoners/
  // reparations/territory over the same gangwar door. Loot only ever
  // moves treasury->treasury (ledgered), troops die (never dupe),
  // calm+regroup stop farming, surrender pays reparations once and
  // buys a real peace window.
  if (['intel','ambush','surrender','prisoners','ransom','territory'].includes(s)) {
    const troopsOfG = g => g.members.reduce((n,j)=>n+Object.values(ctx.peace.db.users?.[j]?.units||{}).reduce((a,q)=>a+numOf(q),0),0);
    const fmtG = n => '₦'+Math.max(0,Math.floor(n||0)).toLocaleString();
    if (s==='territory') return R(`🏴 *${mine.name} territory ${mine.territoryPts||0}pts* · rep ${mine.rep||0} · heat ${mine.heat||0}/100 · prisoners held ${mine.prisoners||0}\nTerritory moves in war: ambush wins +10/−5, surrender cedes 5. Intel first: .gangwar intel <gang-id>`,
      { buttons:['.gang list','.gang info'], exactButtons:true });
    if (s==='prisoners'||s==='ransom') {
      const held = mine.prisoners||0;
      if (!held) return R('⛓️ No prisoners held. Ambush victories capture troops: .gangwar ambush <gang-id>',
        { buttons:['.gang list','.gang info'], exactButtons:true });
      if (s==='prisoners') return R(`⛓️ *${mine.name} holds ${held} prisoner(s)* from ${mine.prisonersFrom||'the last war'}. Ransom them back at ${fmtG(50000)} each (paid by their clan): .gangwar ransom — or surrender/peace releases them free.`,
        { buttons:['.gangwar ransom','.gang info'], exactButtons:true });
      const foe = gangs(ctx)[mine.prisonersFrom];
      if (!foe) { mine.prisoners=0; return R('⛓️ Their clan disbanded — prisoners released free.', { buttons:['.gang info'], exactButtons:true }); }
      ensureSyndicate(foe);
      const due = Math.min(foe.treasury, held*50000);
      foe.treasury-=due; mine.treasury+=due; syncTreasury(foe); syncTreasury(mine);
      recordLedger(db,{kind:'loot',from:'treasury:clan:'+foe.id,to:'treasury:clan:'+mine.id,amount:due,detail:'prisoner ransom'});
      mine.prisoners=0;
      return R(`⛓️ *Prisoners ransomed* — ${foe.name} paid ${fmtG(due)} reparations, ${held} troop(s) released. Treasury ${fmtG(mine.treasury)}.`,
        { buttons:['.gang info','.clan'], exactButtons:true });
    }
    const { g: target, extra } = resolveGang(ctx, ctx.args.slice(1));
    if (extra||!target) return R(`⚔️ Usage: .gangwar ${s} <gang-id> — .gang list shows ids. Nothing changed.`,
      { buttons:['.gang list'], exactButtons:true });
    if (target.id===mine.id) return R('⚔️ Your own gang is not a war target.', { buttons:['.gang list'], exactButtons:true });
    ensureSyndicate(mine); ensureSyndicate(target);
    const plan = travelPlan(ctx.u, ctx.peace.db.users[target.leader]||{});
    if (s==='intel') {
      const cost=100000;
      if (mine.treasury<cost) return R(`🕵️ Intel run costs ${fmtG(cost)} treasury (have ${fmtG(mine.treasury)}). Deposit: .clan deposit 100k`,
        { buttons:['.clan deposit 100k','.gang info'], exactButtons:true });
      mine.treasury-=cost; syncTreasury(mine);
      treasuryIn(db,cost,{kind:'sink',from:'treasury:clan:'+mine.id,detail:'clan war intel'});
      return R(`🕵️ *INTEL — ${target.name}*\n💪 Power ${gangPower(ctx,target)} · troops ${troopsOfG(target)} · members ${target.members.length} · treasury ${fmtG(target.treasury)} · heat ${target.heat||0}/100 · shield ${liveUntil(target.shieldUntil)?'ACTIVE':'down'} · territory ${target.territoryPts||0}pts\n${plan.text} · your troops ${troopsOfG(mine)} · regroup ladder 4→5→16 after a strike. Ambush: .gangwar ambush ${target.id}`,
        { buttons:[`.gangwar ambush ${target.id}`,'.gang list'], exactButtons:true });
    }
    if (mine.leader!==ctx.from) return R(`👑 Only your gang leader orders ${s}.`, { buttons:['.gang info'], exactButtons:true });
    if (s==='surrender') {
      const atWar = mine.warFoe===target.id || target.warFoe===mine.id || wars[mine.id]?.to===target.id || wars[target.id]?.to===mine.id;
      if (!atWar || liveUntil(mine.peaceUntil))
        return R(`🕊️ No live war with ${target.name} — already at peace, nothing paid. Declare: .gangwar ${target.id}`,
          { buttons:['.gang list','.gang info'], exactButtons:true });
      const reparations = Math.min(mine.treasury, Math.max(50000, Math.floor(mine.treasury*0.05)));
      mine.treasury-=reparations; target.treasury+=reparations;
      const released = target.prisoners||0; target.prisoners=0; mine.prisoners=0;
      mine.territoryPts=Math.max(0,(mine.territoryPts||0)-5);
      target.territoryPts=(target.territoryPts||0)+5;
      mine.peaceUntil=Date.now()+24*3600e3; target.peaceUntil=mine.peaceUntil;
      mine.warFoe=null; target.warFoe=null;
      delete wars[mine.id]; delete wars[target.id];
      syncTreasury(mine); syncTreasury(target);
      recordLedger(db,{kind:'loot',from:'treasury:clan:'+mine.id,to:'treasury:clan:'+target.id,amount:reparations,detail:'surrender reparations'});
      return R(`🏳️ *${mine.name} surrenders to ${target.name}* — reparations ${fmtG(reparations)} paid once, ${released} prisoner(s) released, territory ceded 5pts.\n🕊️ Peace window 24h both ways — ambushes refused, heat cools.`,
        { buttons:['.gang info','.clan'], exactButtons:true });
    }
    // ambush
    if (liveUntil(mine.peaceUntil) && mine.warFoe!==target.id && liveUntil(target.peaceUntil))
      return R(`🕊️ Peace window with ${target.name} holds — ${waitText(mine.peaceUntil-Date.now())} left on the surrender terms, and Peace honours them: no ambush until the clock runs out. Pick another rival meanwhile:`,
        { buttons:['.gang list','.gang info'], exactButtons:true });
    const rr = regroupRefusal(ctx.u);
    if (rr) return R(rr, { buttons:['.trainall','.gang list','.deposit all'], exactButtons:true });
    if (liveUntil(target.calmUntil))
      return R(`🕊️ *${target.name} is in a calm window* — ${waitText(target.calmUntil-Date.now())} left. Peace does not let one gang be farmed (ladder 4→5→16) — pick another rival meanwhile:`,
        { buttons:['.gang list','.trainall'], exactButtons:true });
    if (liveUntil(target.shieldUntil)) { mine.heat=Math.min(100,(mine.heat||0)+3);
      return R(`🛡️ *${target.name} shield ACTIVE* — ${leftText(target.shieldUntil)} left, ambush bounced, heat +3 (${mine.heat}/100). Their vault sleeps behind glass until the clock runs out; wait it out or pick another target: .gang list`,
        { buttons:['.gang list','.clan heat'], exactButtons:true }); }
    const pa = gangPower(ctx,mine)*(0.8+ctx.peace.rng()*0.4);
    const pd = gangPower(ctx,target)*(0.8+ctx.peace.rng()*0.4);
    mine.warFoe=target.id; target.warFoe=mine.id;
    mine.heat=Math.min(100,(mine.heat||0)+6);
    target.calmStreak=(typeof target.calmUntil==='number'&&Number.isFinite(target.calmUntil)&&Date.now()>target.calmUntil+45*60e3)?1:(target.calmStreak||0)+1;
    target.calmUntil=Date.now()+[4,5,16][Math.min(target.calmStreak-1,2)]*60e3;
    const regroup = recordRegroup(ctx.u,{kind:'clash',travelMin:plan.travelMin});
    // Troop casualties: real units removed from real rosters, bounded.
    const casualties = (g,n)=>{ let left=n, dead=0;
      for (const j of g.members) { const u=ctx.peace.db.users?.[j]; if(!u?.units) continue;
        for (const [id,q] of Object.entries(u.units)) { if(!left) break;
          const take=Math.min(numOf(q),left); u.units[id]=numOf(q)-take; left-=take; dead+=take; } }
      return dead; };
    const forces = resolveForces({u:ctx.u,heat:mine.heat,stakes:Math.min(target.treasury,5000000),rng:ctx.peace.rng,fmt:fmtG,success:pa>pd});
    if (forces.fine+forces.seized>0) treasuryIn(db,forces.fine+forces.seized,{kind:'seizure',from:ctx.from,detail:'clan war forces'});
    if (pa<=pd) {
      const dead = casualties(mine, Math.min(5, Math.ceil(troopsOfG(mine)*0.1)));
      mine.losses++; target.wins++;
      recordEvent(db, { type: 'clan.war', from: ctx.from, detail: `${mine.name} ambush repelled by ${target.name}` });
      return R(`⚔️ *Ambush on ${target.name} repelled* (power ${Math.round(pa)} vs ${Math.round(pd)}) — ${dead} troop(s) lost, heat ${mine.heat}/100.\n${forces.text}\n${plan.text} · ${regroup.text}`,
        { buttons:['.gangwar intel '+target.id,'.hq'], exactButtons:true });
    }
    const loot = Math.min(target.treasury, Math.floor(target.treasury*0.10)+25000);
    target.treasury-=loot; mine.treasury+=loot;
    const dead = casualties(target, Math.min(8, Math.ceil(troopsOfG(target)*0.15)));
    const captured = Math.min(dead, 3);
    mine.prisoners=(mine.prisoners||0)+captured; mine.prisonersFrom=target.id;
    mine.wins++; target.losses++;
    mine.territoryPts=(mine.territoryPts||0)+10;
    target.territoryPts=Math.max(0,(target.territoryPts||0)-5);
    mine.rep=(mine.rep||0)+5;
    syncTreasury(mine); syncTreasury(target);
    recordLedger(db,{kind:'loot',from:'treasury:clan:'+target.id,to:'treasury:clan:'+mine.id,amount:loot,detail:'clan war ambush loot'});
    recordEvent(db, { type: 'clan.war', from: ctx.from, amount: loot, detail: `${mine.name} ambushed ${target.name}` });
    return R(`🏴‍☠️ *${mine.name} ambushes ${target.name}!* (power ${Math.round(pa)} vs ${Math.round(pd)}, troops ${troopsOfG(mine)} vs ${troopsOfG(target)})\n💎 Loot ${fmtG(loot)} treasury→treasury · ${dead} enemy troop(s) down, ${captured} prisoner(s) held (.gangwar prisoners) · territory ${mine.territoryPts}pts · heat ${mine.heat}/100\n${forces.text}\n${plan.text} · ${regroup.text}\n🕊️ ${target.name} calm ${[4,5,16][Math.min(target.calmStreak-1,2)]}m — cannot be farmed. They may surrender: .gangwar surrender ${mine.id}`,
      { buttons:['.gangwar prisoners','.clan share 100k'], exactButtons:true });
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
  // next75: warn counts step by one to a small limit; junk
  // 1e12 summed into the panel. Clamp each to its envelope.
  const warns = Object.entries(g.warns && typeof g.warns === 'object' && !Array.isArray(g.warns) ? g.warns : {})
    .reduce((a, [k, n]) => a + (k.includes('@') && Number.isFinite(n) && n > 0 ? Math.min(1000, Math.floor(n)) : 0), 0);
  return R([
    '🛡️ *ADMIN PANEL* — Peace-xmd',
    `│ 🔗 Antilink: ${ctx.isGroup ? antilinkMode(g).toUpperCase() : '—'} (.antilink off|warn|delete|kick)`,
    `│ 🧱 Protection: ${on.length}/${PROTECTION_KEYS.length} ON${on.length ? ' — ' + on.join(', ') : ''} (.gcsettings)`,
    `│ ⚠️ Warn limit ${warnLimitOf(g)} · active warnings ${warns} (.warnings)`,
    `│ 👋 Welcome ${g.welcome === true ? 'ON' : 'OFF'} · rules ${typeof g.rules === 'string' && g.rules.trim() ? 'set' : 'not set'} (.setwelcome .rules)`,
    `│ 🌐 Federation: ${fed ? `*${fed.name}* · ${fed.groups.length} group(s) · ${fedActiveBans(fed).length} fban(s)` : 'none — .federation create <name>'}`,
    `│ 💓 World pulse: ${g.worldPulse ? 'ON' : 'OFF'} · world ${['real','galaxy','blend','cultivation'].includes(g.worldMode) ? g.worldMode : 'blend'} (.worldpulse .worldmode)`,
    '│ 📡 Channel: .chanauto · .chanpost · .chanstats',
    '│ 🤖 Own bot: .deploy — pair your number, run Peace-xmd yourself',
  ].join('\n'), { buttons: ['.gcsettings', '.federation info', '.groupinfo', '.deploy'] });
}, { aliases: ['panel'], usage: '.adminpanel' });

// ── Personal deploy onboarding ───────────────────────────────────────────
cmd('deploy', 'tools', 'Deploy your own Peace-xmd — pair, starter quest, settings export/import (.deploy quest|export|import <code>)', ctx => {
  const sub = (ctx.args[0] || '').toLowerCase();
  const extra = n => ctx.args.length > n
    ? R(`🤖 .deploy ${sub} takes ${n === 1 ? 'no extra words' : 'exactly one code'} — “${String(ctx.args[n]).slice(0, 40)}” named, nothing done. Usage: .deploy [quest|export|import <code>]`,
      { buttons: ['.deploy'], exactButtons: true }) : null;
  if (sub && !['quest', 'export', 'import'].includes(sub))
    return R(`🤖 Unknown .deploy door “${sub.slice(0, 40)}” — nothing done. Doors: quest, export, import <code>. Bare .deploy onboards.`,
      { buttons: ['.deploy', '.deploy quest'], exactButtons: true });
  if (sub === 'quest') {
    const x = extra(1); if (x) return x;
    if (!ctx.isGroup) return R('🧭 Starter quest reads live group state — run .deploy quest inside your group.', { buttons: ['.deploy'] });
    const q = starterQuest(ctx.peace.db, ctx.chat);
    return R(q.text, { buttons: ['.adminpanel', '.permissions', '.deploy export'] });
  }
  if (sub === 'export') {
    const x = extra(1); if (x) return x;
    if (!ctx.isGroup) return R('📦 Settings export is per-group — run .deploy export inside the group whose settings travel.');
    if (!ctx.isAdmin && !ctx.isOwner) return R('🛡️ Group admins export settings.');
    return R(`📦 *Settings bundle* (welcome/rules/protection/federation name — never creds, pair fresh per bot):\n${exportSettings(ctx.peace.db, ctx.chat)}\nImport on the new deploy, inside its group: .deploy import <code>`);
  }
  if (sub === 'import') {
    const x = extra(2); if (x) return x;
    if (!ctx.args[1]) return R('📦 .deploy import needs the bundle code — nothing imported. Get one with .deploy export on the old deploy.');
    if (!ctx.isGroup) return R('📦 Settings import applies to a group — run .deploy import <code> inside the target group.');
    if (!ctx.isAdmin && !ctx.isOwner) return R('🛡️ Group admins import settings.');
    const r = importSettings(ctx.peace.db, ctx.chat, ctx.args[1]);
    if (!r.ok) return R(`📦 Could not import — ${r.error}. Export a fresh bundle on the old deploy: .deploy export`);
    return R(`📦 *Settings imported* — applied: ${r.applied.join(', ') || 'none'}${r.skipped?.length ? `\n⚠️ Skipped invalid: ${r.skipped.join(', ')}` : ''}${r.federation ? `\n🌐 Federation was *${r.federation}* — re-link here: .federation create ${r.federation} or join its code` : ''}\nQuest progress: .deploy quest`,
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
  const parent = (typeof parentJid === 'string' && parentJid) ? parentJid : null;
  const mine = (Array.isArray(groups) ? groups : [])
    .filter(g => parent && g && typeof g === 'object' && !Array.isArray(g)
      && g.linkedParent === parent);
  if (!parent) return '🌌 This group is not linked to a WhatsApp Community (or metadata not visible to the bot).\n' +
    'I can only see groups I am a member of — add me to community groups to list them here. .federation links groups for shared bans.';
  const rows = mine.slice(0, 20).map(g => {
    const subject = (typeof g.subject === 'string' && g.subject.trim())
      ? g.subject.trim().slice(0, 80) : 'Unnamed group';
    const invite = (typeof g.invite === 'string'
      && /^https:\/\/chat\.whatsapp\.com\/[A-Za-z0-9_-]{6,64}$/.test(g.invite))
      ? g.invite : null;
    return `│ ${g.isCommunityAnnounce ? '📣' : '👥'} *${subject}*` +
      `${g.jid === hereJid ? ' (here)' : ''} · bot ${g.botAdmin ? 'admin 🛡️' : 'member'}` +
      (invite ? `\n│   🔗 ${invite}` : '');
  });
  if (mine.length > 20) rows.push(`│ …and ${mine.length - 20} more`);
  return `🌌 *Community groups I can see (${mine.length})*\n${rows.join('\n')}\n` +
    'ℹ️ WhatsApp only exposes groups I am a member of — I can\'t see community groups I haven\'t joined, ' +
    'and invite links need me as admin in that group.\n' +
    '🌐 Link them for shared bans: .federation create <name> here, .federation join <code> in each group (opt-in).\n' +
    '📡 Channel: .house · .chanauto for channel posting.';
}
cmd('community', 'group', 'WhatsApp Community: groups the bot can see/admins + channel', ctx => {
  if (!ctx.isGroup) return R('🌌 Community view is per-group — run .community inside a group linked to a WhatsApp Community.', { buttons: ['.deploy quest'] });
  gset(ctx).questCommunity = true;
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
