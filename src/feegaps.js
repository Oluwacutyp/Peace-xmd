// FEE-XMD gap lane — reimplemented from scratch (feature shapes mined from
// Fred1e/FEE-XMD plugin inventory, no code copied): group protection,
// automation, presence/privacy, AI, media/search, owner/coding.
// No bug/crash/spam commands. Every command is a real handler; adapter
// actions are executed in src/whatsapp.js.
import { execFile } from 'node:child_process';
import { aiDownReply, scrubEnvLeak, friendlyError } from './replyquality.js';
import { imagineReply } from './imagine.js';
import { rssMbSafe } from './corepack.js';
import { resolveGroupTargets } from './grouptargets.js';
import { SETTINGS_SCHEMA, settingDef, settingDoor, resolveSetting,
  setSetting, OWNER_VARIABLES, ownerVariable, variableValue, autobioOf,
  setVariable, jidList }
  from './settings.js';
import vm from 'node:vm';

import { warnCount, warnLimitOf } from './defence.js';
const R = (text, extra = {}) => ({ text, buttons: [], ...extra });
const C = [];
const cmd = (name, category, desc, run, opts = {}) =>
  C.push({ name, category, desc, run, usage: opts.usage || `.${name}`,
    aliases: opts.aliases || [], ownerOnly: !!opts.ownerOnly,
    trueOwnerOnly: !!opts.trueOwnerOnly, groupOnly: !!opts.groupOnly,
    adminOnly: !!opts.adminOnly });
const gset = ctx => (ctx.peace.db.groups[ctx.chat] ??= {});
const settings = ctx => (ctx.peace.db.settings ??= {});
const guarded = fn => async ctx => {
  try { return await fn(ctx); }
  catch (e) { return R(friendlyError(e)); }
};
async function getJSON(ctx, url, opts) {
  const res = await ctx.peace.fetch(url, { signal: AbortSignal.timeout(15000), ...opts });
  if (!res.ok) throw new Error(`source returned ${res.status}`);
  return readBoundedJson(res, 2 * 1024 * 1024);
}
const media = (type, url, caption) => R(caption || '', { media: { type, url, caption } });
const act = (type, extra = {}) => ({ type, ...extra });

// ── AI brain shared with engine auto-reply ───────────────────────────────
// Provider ladder Groq/Gemini/OpenRouter (src/aiintent.js), order from
// db.settings.aiProviders, honest null when no key configured.
import { aiComplete } from './aiintent.js';
import { embodiedSystem } from './embodied.js';
import { antilinkMode } from './groupguards.js';
import { readBoundedJson, readBoundedText } from './mediaguard.js';
export async function aiChat(peace, prompt, system, ctx) {
  // Embodied by default: auto-reply brain knows its body/state.
  const sys = system || embodiedSystem(
    ctx || { peace, from: '', chat: '', isGroup: false }, prompt);
  const out = await aiComplete(prompt, { fetchImpl: peace.fetch,
    order: peace.db?.settings?.aiProviders, system: sys });
  return out ? out.text.slice(0, 3000) : null;
}
const aiCmd = (system, label) => guarded(async ctx => {
  if (!ctx.arg) return R(`Usage: .${label} <prompt>`);
  const out = await aiChat(ctx.peace, ctx.arg,
    embodiedSystem(ctx, ctx.arg) + '\nPersona for this door: ' + system, ctx);
  return out ? R(`🤖 ${out}`) : aiDownReply();
});

// ── Group protection toggles ─────────────────────────────────────────────
// Scene-delta-door narration (zero-token prewritten): a status query is
// a scene, not a receipt — what the guard does, what turning it off
// exposes, and a committing door. Quick-menu list flips any protection
// in one select-and-apply, same pattern as shop quick-buy.
const PROTECTION = [
  ['antitag', 'Anti-tag (mass mentions deleted + warn)',
    'a mass-mention blast is deleted and its sender warned before the group drowns in pings',
    'one tag-all flood pings every member and stands until an admin cleans it by hand'],
  ['antistatusmention', 'Anti status-mention in group',
    'status-mention spam is stopped at the door instead of riding this group\u2019s name',
    'status mentions land freely and borrow this group\u2019s audience'],
  ['antidelete', 'Anti-delete (deleted msgs reposted to group)',
    'a deleted message is reposted to the group — nobody quietly rewrites what they said',
    'a deleted message is gone unseen, no trace left for anyone to answer'],
  ['antiedit', 'Anti-edit (edits announced)',
    'every edit is announced, so a message cannot change its story after people reply',
    'edits pass silently and replies can be made to look foolish after the fact'],
  ['antipromote', 'Anti-promote (unauthorised promotes reverted)',
    'an unauthorised promote is reverted before a stranger holds admin keys',
    'any promote stands until an admin notices and undoes it by hand'],
  ['antidemote', 'Anti-demote (unauthorised demotes reverted)',
    'an unauthorised demote is reverted, so admins cannot be stripped in a coup',
    'a demote stands and the group can lose its own guards in one move'],
  ['antiviewonce', 'Anti view-once (view-once media deleted in group)',
    'view-once media is deleted in this group instead of vanishing after one look',
    'view-once media comes and goes with nothing kept and nothing answerable'],
];
const protectionMenu = g => ({ title: '🛡️ Group protections', sections: [
  { title: 'Select to flip — applied at once', rows: PROTECTION.map(([n, l]) => ({
    id: `.${n} ${g[n] === true ? 'off' : 'on'}`,
    title: `${g[n] === true ? '🛡️' : '⚪'} ${l.split(' (')[0]}: ${g[n] === true ? 'on' : 'off'}`,
    description: `Tap to turn ${g[n] === true ? 'off' : 'on'}` })) },
  { title: 'All settings', rows: [{ id: '.gcsettings', title: '⚙️ Group settings',
    description: 'Every group switch in one board' }] } ] });
for (const [name, label, guard, exposed] of PROTECTION) {
  cmd(name, 'group', `${label} on/off`, ctx => {
    const g = gset(ctx), cur = g[name] === true;
    const on = (ctx.args[0] || '').toLowerCase();
    const doors = [`.${name} ${cur ? 'off' : 'on'}`, `.${name} status`];
    if (ctx.args.length > 1 || (on && !['on', 'off', 'status'].includes(on)))
      return R(`${label} is ${cur ? 'on' : 'off'} — nothing changed. Use .${name} on, .${name} off or .${name} status.`,
        { buttons: doors, exactButtons: true });
    if (!on || on === 'status')
      return R(cur
        ? `🛡️ *${label}* — on, guarding this group.\nWhile it stands: ${guard}.\nTurn it off and ${exposed}.`
        : `⚪ *${label}* — off, this group is exposed.\nRight now ${exposed}.\nTurn it on and ${guard}.`,
        { buttons: [doors[0], '.gcsettings'], exactButtons: true,
          list: protectionMenu(g) });
    g[name] = on === 'on';
    return R(on === 'on'
      ? `🛡️ *${label}* on — from now ${guard}.`
      : `⚪ *${label}* off — the guard steps down: ${exposed}.`,
      { buttons: [`.${name} ${on === 'on' ? 'off' : 'on'}`, `.${name} status`],
        exactButtons: true, list: protectionMenu(g) });
  }, { groupOnly: true, adminOnly: true, usage: `.${name} on|off|status`,
    aliases: name === 'antistatusmention' ? ['antistatus'] : [] });
}
const foreignCode = v => /^[1-9]\d{0,3}$/.test(String(v || '')) ? String(v) : null;
cmd('antiforeign', 'group', 'Only allow one country code to join/stay', ctx => {
  const g = gset(ctx), cur = foreignCode(g.antiforeign);
  const a = (ctx.args[0] || '').toLowerCase();
  const doors = cur ? ['.antiforeign off', '.antiforeign status', '.foreigners']
    : ['.antiforeign status', '.gcsettings'];
  if (ctx.args.length > 1 || (a && a !== 'off' && a !== 'status' && !foreignCode(a)))
    return R(`🛡️ Anti-foreign is ${cur ? 'on (+' + cur + ' only)' : 'off'} — nothing changed. Use .antiforeign <country code 1-9999>, .antiforeign off or .antiforeign status.`,
      { buttons: doors, exactButtons: true });
  const menu = { title: '🛡️ Anti-foreign', sections: [
    { title: 'Select to apply — at once', rows: [
      ...(cur ? [{ id: '.foreigners', title: '🌍 Members outside +' + cur,
        description: 'Who the gate would turn away today' },
        { id: '.antiforeign off', title: '⚪ Open the gate',
          description: 'Any country may join again' }]
        : [{ id: '.antiforeign 234', title: '🛡️ Only +234 may join',
          description: 'Apply the Nigeria gate at once' }]),
      { id: '.gcsettings', title: '⚙️ Group settings',
        description: 'Every group switch in one board' } ] } ] };
  if (!a || a === 'status')
    return R(cur
      ? `🛡️ *Anti-foreign: on* — only +${cur} numbers may join.\nWhile it stands: a joiner from any other country is turned away at the door.\nOpen it and any country joins freely, raid accounts included.`
      : `⚪ *Anti-foreign: off* — this group is exposed.\nRight now any country may join freely, raid accounts included.\nClose the gate and only one country code gets in.`,
      { buttons: doors, exactButtons: true, list: menu });
  if (a === 'off') { g.antiforeign = null;
    return R('⚪ Anti-foreign off — the gate opens: any country may join freely again.',
      { buttons: ['.antiforeign status', '.gcsettings'], exactButtons: true }); }
  g.antiforeign = a;
  return R(`🛡️ Anti-foreign on — only +${a} numbers may join; every other country is turned away. Existing members: .foreigners`,
    { buttons: ['.foreigners', '.antiforeign off', '.antiforeign status'], exactButtons: true });
}, { groupOnly: true, adminOnly: true, usage: '.antiforeign <code>|off|status' });
cmd('foreigners', 'group', 'List members outside the allowed country code', ctx => {
  const code = foreignCode(gset(ctx).antiforeign);
  return code ? R('', { action: act('foreigners', { code }) })
    : R('🌍 No anti-foreign code is set here — set one first: .antiforeign <country code> (e.g. .antiforeign 234).',
        { buttons: ['.antiforeign status', '.gcsettings'], exactButtons: true });
}, { groupOnly: true, adminOnly: true });
cmd('setwarncount', 'group', 'Warnings before kick', ctx => {
  const g = gset(ctx), cur = warnLimitOf(g);
  if (ctx.args.length !== 1 || !/^(10|[1-9])$/.test(ctx.args[0])) {
    if (ctx.args.length)
      return R(`⚠️ Kick limit is *${cur}* warnings — nothing changed. Usage: .setwarncount <1-10>`,
        { buttons: ['.warncount', '.gcsettings'], exactButtons: true });
    return R(`⚠️ *Kick limit: ${cur} warnings* — the ${cur}${cur === 1 ? 'st' : cur === 2 ? 'nd' : cur === 3 ? 'rd' : 'th'} warning removes a member.\nLower it and repeat offenders leave sooner; raise it and they get more rope.`,
      { buttons: ['.warncount', '.gcsettings'], exactButtons: true,
        list: { title: '⚠️ Kick limit', sections: [
          { title: 'Select to apply — at once', rows: [2, 3, 5].filter(n => n !== cur)
            .map(n => ({ id: `.setwarncount ${n}`,
              title: `⚠️ Kick at ${n} warnings`,
              description: n < cur ? 'Stricter — repeat offenders leave sooner'
                : 'More rope before removal' })) },
          { title: 'Check', rows: [{ id: '.warncount',
            title: '⚠️ My warnings', description: 'How close you are to the limit' }] } ] } });
  }
  g.warnLimit = Number(ctx.args[0]);
  return R(`⚠️ Kick limit moved *${cur} → ${g.warnLimit}* warnings — now the ${g.warnLimit}${g.warnLimit === 1 ? 'st' : g.warnLimit === 2 ? 'nd' : g.warnLimit === 3 ? 'rd' : 'th'} warning removes a member.`,
    { buttons: ['.warncount', '.setwarncount'], exactButtons: true });
}, { groupOnly: true, adminOnly: true, usage: '.setwarncount <1-10>' });
cmd('warncount', 'group', 'Check warnings', ctx => {
  if (ctx.arg && !ctx.mentions.length)
    return R(`⚠️ Unknown target *${ctx.arg.slice(0, 60)}* — warnings are checked by mention. Usage: .warncount [@user] (bare = yours)`);
  const targets = ctx.mentions.length ? [...new Set(ctx.mentions)] : [ctx.from];
  const g = gset(ctx);
  return R(targets.map(t =>
    `⚠️ @${t.split('@')[0]}: ${warnCount(g, t)}/${warnLimitOf(g)} warnings`).join('\n'),
    { mentions: targets });
}, { groupOnly: true });
cmd('tagadmins', 'group', 'Tag group admins', ctx =>
  [...ctx.arg].length > 700
    ? R(`👑 That message is ${[...ctx.arg].length} characters — over the 700 cap, no admin was tagged. Shorten it and try again.`)
    : R('', { action: act('tagadmins', { text: ctx.arg }) }),
  { groupOnly: true, usage: '.tagadmins [message]' });
cmd('requests', 'group', 'Pending join requests', () =>
  R('', { action: act('groupRequests') }), { groupOnly: true, adminOnly: true });
cmd('approveall', 'group', 'Approve all join requests', () =>
  R('✅ Approving all join requests…', { action: act('groupRequestsApprove') }),
  { groupOnly: true, adminOnly: true, aliases: ['approve-all'] });
cmd('rejectall', 'group', 'Reject all join requests', () =>
  R('🚫 Rejecting all join requests…', { action: act('groupRequestsReject') }),
  { groupOnly: true, adminOnly: true, aliases: ['reject-all'] });
const pinCmd = (name, pin) => cmd(name, 'group',
  `${pin ? 'Pin' : 'Unpin'} replied message`, ctx => ctx.quotedFrom
    ? R(pin ? '📌 Pinned.' : '📌 Unpinned.', { action: act('pin', { pin }) })
    : R(`📌 Reply to the message you want ${pin ? 'pinned' : 'unpinned'} with bare .${name} — nothing was ${pin ? 'pinned' : 'unpinned'}.`),
  { groupOnly: true, adminOnly: true });
pinCmd('pin', true); pinCmd('unpin', false);
cmd('listonline', 'group', 'Members online now', () =>
  // Placeholder only — the adapter's final message carries buttons/footer.
  R('🟢 Checking presence…', { action: act('listOnline'), noButtons: true }),
  { groupOnly: true, aliases: ['onlinelist', 'usersonline'] });
cmd('setwelcome', 'group', 'Custom welcome text (@user placeholder)', ctx => {
  if ([...ctx.arg].length > 500)
    return R(`👋 That welcome text is ${[...ctx.arg].length} characters — over the 500 cap, nothing was set. Shorten it and try again.`);
  if (!ctx.arg) return R('Usage: .setwelcome Welcome @user to the family!');
  const g = gset(ctx); g.welcome = true;
  g.welcomeText = ctx.arg.replace(/[\u202a-\u202e\u2066-\u2069]/g, '');
  return R('👋 Welcome text set.');
}, { groupOnly: true, adminOnly: true, usage: '.setwelcome <text>' });
cmd('setgoodbye', 'group', 'Custom goodbye text (@user placeholder)', ctx => {
  if ([...ctx.arg].length > 500)
    return R(`👋 That goodbye text is ${[...ctx.arg].length} characters — over the 500 cap, nothing was set. Shorten it and try again.`);
  if (!ctx.arg) return R('Usage: .setgoodbye @user left us.');
  const g = gset(ctx); g.goodbye = true;
  g.goodbyeText = ctx.arg.replace(/[\u202a-\u202e\u2066-\u2069]/g, '');
  return R('👋 Goodbye text set.');
}, { groupOnly: true, adminOnly: true, usage: '.setgoodbye <text>' });
// Every direct group toggle door is listed: antispam/onlyadmin/
// bangroup/antibot/antisticker/antitagadmin used to be invisible
// here even while ON (bangroup/onlyadmin silence the group).
const settingVal = v => typeof v === 'boolean' ? (v ? 'on' : 'off') : v;
const GC_KEYS = ['antilink', 'antibadword', 'antitag',
  'antistatusmention', 'antidelete', 'antiedit', 'antipromote', 'antidemote',
  'antiviewonce', 'antispam', 'antibot', 'antisticker', 'antitagadmin',
  'onlyadmin', 'bangroup', 'autosticker', 'welcome', 'goodbye'];
cmd('gcsettings', 'group', 'Group protection settings — tap to toggle', ctx => {
  const g = gset(ctx);
  // Unified settings (item 10): .gcsettings <key> <value> writes
  // through the one schema — group keys only, admins only, modes
  // validated; owner keys can never be written from a group.
  if (ctx.args.length > 2 && !/^\d+$/.test(ctx.args[0]))
    return R('⚠️ Extra word — nothing changed. Usage: .gcsettings <key> <value>');
  if (ctx.args.length === 2 && !/^\d+$/.test(ctx.args[0])) {
    if (!ctx.isAdmin && !ctx.isOwner)
      return R('⚙️ Group settings are admin-only to change. ' +
        'Bare .gcsettings shows what is on.');
    // Group door writes group keys only — even the owner writing
    // bot-wide mode here was told "in this group".
    const def = settingDef(ctx.args[0]);
    if (def && def.scope !== 'group')
      return R(`⚠️ ${def.key} is ${def.scope}-scope — nothing changed. ` +
        `Use ${settingDoor(def)}.`,
        { buttons: ['.gcsettings', '.settings'] });
    const r = setSetting(ctx.peace.db, ctx.args[0],
      ctx.args[1], { chat: ctx.chat, from: ctx.from, isGroup: true,
        isAdmin: ctx.isAdmin, isOwner: ctx.isOwner });
    return R(r.ok
      ? `⚙️ ${r.def.label} (${r.def.key}) → *${typeof r.value === 'boolean' ? (r.value ? 'on' : 'off') : r.value}* in this group.`
      : `⚠️ ${r.reason} — nothing changed. .gcsettings lists group keys.`,
      { buttons: ['.gcsettings', '.menu group'] });
  }
  // Single-key read: .gcsettings warnLimit used to fall into the
  // page-number branch ("has 4 pages — nothing shown"), so the
  // group door could write a key it could never show. Group keys
  // read this group; other scopes name their real door.
  if (ctx.args.length === 1 && !/^\d+$/.test(ctx.args[0])) {
    const def = settingDef(ctx.args[0]);
    if (!def)
      return R(`⚠️ Unknown setting *${ctx.args[0].slice(0, 40)}* — nothing shown. ` +
        'Group keys: ' + SETTINGS_SCHEMA
          .filter(d => d.scope === 'group').map(d => d.key)
          .join(' · ') + '\nBare .gcsettings shows the board.',
        { buttons: ['.gcsettings', '.settings'] });
    if (def.scope !== 'group')
      return R(`⚠️ ${def.key} is ${def.scope}-scope — nothing shown ` +
        `here. Use ${settingDoor(def)}.`,
        { buttons: ['.gcsettings', '.settings'] });
    const cur = resolveSetting(ctx.peace.db, def.key,
      { chat: ctx.chat, from: ctx.from });
    return R(`⚙️ *${def.label}* (${def.key}, group) = ` +
      `*${settingVal(cur.value)}* (from ${cur.source === 'group'
        ? 'this group' : cur.source})` +
      (def.modes ? `\nModes: ${def.modes.join('|')}` : '') +
      `\nSet: ${settingDoor(def)}`,
      { buttons: ['.gcsettings', '.settings'] });
  }
  const PER = 5, pages = Math.ceil(GC_KEYS.length / PER);
  if (ctx.args.length > 1 || (ctx.args[0] && !/^[1-9]\d*$/.test(ctx.args[0]))
      || Number(ctx.args[0]) > pages)
    return R(`🛡️ Group settings has ${pages} pages — nothing shown. Use .gcsettings${pages > 1 ? ' to .gcsettings ' + pages : ''}.`,
      { buttons: Array.from({ length: pages }, (_, i) =>
          i ? `.gcsettings ${i + 1}` : '.gcsettings'), exactButtons: true });
  const page = Number(ctx.args[0]) || 1;
  const slice = GC_KEYS.slice((page - 1) * PER, page * PER);
  const rows = GC_KEYS.map(k => k === 'antilink'
    ? `${antilinkMode(g) === 'off' ? '⚪' : '🟢'} antilink — ${antilinkMode(g).toUpperCase()}`
    : `${g[k] === true ? '🟢' : '⚪'} ${k} — ${g[k] === true ? 'ON' : 'OFF'}`);
  const buttons = slice.map(k => k === 'antilink'
    // Action label like every other toggle; payload opens the mode
    // picker (off|warn|delete|kick) — never label prose as command.
    ? { label: antilinkMode(g) === 'off' ? '✅ antilink ON'
        : `🛡️ antilink ${antilinkMode(g).toUpperCase()} ▸`, id: '.antilink' }
    : { label: `${g[k] === true ? '🔇' : '✅'} ${k} ${g[k] === true ? 'OFF' : 'ON'}`,
        id: `.${k} ${g[k] === true ? 'off' : 'on'}` });
  if (page < pages) buttons.push({ label: `➡ Toggles ${page + 1}/${pages}`, id: `.gcsettings ${page + 1}` });
  else if (pages > 1) buttons.push({ label: '⬅ Toggles 1/' + pages, id: '.gcsettings 1' });
  const inherited = resolveSetting(ctx.peace.db, 'autosticker',
    { chat: ctx.chat }).source === 'owner'
    ? '\n🎨 autosticker inherits the bot default (admin: .gcsettings autosticker on|off to override here)'
    : '';
  return R(`🛡️ *Group settings* · page ${page}/${pages} (tap a toggle below)\n${rows.join('\n')}` + inherited +
    `\n⚪ antiforeign — ${foreignCode(g.antiforeign) ? 'ON (+' + foreignCode(g.antiforeign) + ')' : 'OFF'} (.antiforeign <code>|off)` +
    `\n⚠️ warn limit: ${warnLimitOf(g)} · world: ${['real','galaxy','blend','cultivation'].includes(g.worldMode) ? g.worldMode : 'blend'}` +
    `\n💓 worldpulse: ${g.worldPulse ? 'ON' : 'OFF'} (.worldpulse status)` +
    `\n🎛️ focus: ${['galaxy','military','yoruba','business','gaming','quiet'].includes(g.emphasis) ? g.emphasis : 'galaxy'} (.focus) · 🔎 finder: ${['admins','everyone','off'].includes(g.finder) ? g.finder : 'admins'} (.find mode)`,
    { buttons, exactButtons: true });
}, { groupOnly: true, aliases: ['groupsettings'] });
cmd('clearchat', 'group', 'Clear this chat for the bot account', () =>
  R('🧹 Chat cleared.', { action: act('clearChat') }),
  { groupOnly: true, adminOnly: true, aliases: ['clear'] });

// ── Automation (owner) ───────────────────────────────────────────────────
const AUTO = [
  ['autoread', 'Auto-read incoming messages (blue ticks)'],
  ['autoview', 'Auto-view statuses'],
  ['autolike', 'Auto-like statuses (reaction)'],
  ['chatbotpm', 'AI auto-reply in DMs'],
  ['autoai', 'AI auto-reply when bot is mentioned in groups'],
  ['stealth', 'Stealth presence (appear offline)'],
  ['startmessage', 'DM owner when bot connects'],
  ['gcevents', 'Welcome/goodbye events master switch'],
  ['multiprefix', 'Accept . ! / # prefixes together'],
];
for (const [name, label] of AUTO) {
  if (name === 'autolike') continue; // richer handler below
  cmd(name, 'owner', `${label} on/off`, ctx => {
    const s = settings(ctx);
    const on = (ctx.args[0] || '').toLowerCase();
    // Effective value, not stored truthiness: gcevents defaults
    // ON (reader is !== false) but bare .gcevents said off and
    // offered ".gcevents on"; legacy junk strings read default.
    const cur = variableValue(ctx.peace.db,
      ownerVariable(name)) === true;
    const doors = [`${name} ${cur ? 'off' : 'on'}`, `${name} status`]
      .map(x => '.' + x);
    if (ctx.args.length > 1 || (on && !['on', 'off', 'status'].includes(on)))
      return R(`🤖 ${label} is ${cur ? 'on' : 'off'} — nothing changed. Use .${name} on, .${name} off or .${name} status.`,
        { buttons: doors, exactButtons: true });
    if (!on || on === 'status')
      return R(cur
        ? `🤖 *${label}: on* — it runs by itself, no tap needed.\nTurn it off and Peace waits for your hand again.`
        : `⚪ *${label}: off* — Peace will not do this on its own.\nTurn it on and it runs by itself, no tap needed.`,
        { buttons: doors.filter(d => !d.endsWith(' status')),
          exactButtons: true });
    s[name] = on === 'on';
    // Stealth sends a real presence state: keep .presence status
    // (last-set) truthful instead of naming the pre-stealth state.
    let prev;
    if (name === 'stealth') {
      const saved = s.presence;
      prev = ['online', 'typing', 'recording', 'unavailable']
        .includes(saved?.value) ? saved : null;
      s.presence = { value: on === 'on' ? 'unavailable' : 'online',
        scope: ctx.isGroup ? 'a group' : 'DM' };
    }
    return R(on === 'on'
      ? `🤖 *${label} on* — from now it runs by itself.`
      : `⚪ *${label} off* — Peace waits for your hand again.`,
      { buttons: [`.${name} ${on === 'on' ? 'off' : 'on'}`, `.${name} status`],
        exactButtons: true,
        ...(name === 'stealth'
          ? { action: act('presence',
              { value: on === 'on' ? 'unavailable' : 'available', prev }) }
          : {}) });
  }, { ownerOnly: true, usage: `.${name} on|off|status` });
}
// Auto-like statuses: mode is settable — content (emoji matches the
// post), random (curated pool), or a fixed emoji. src/statusauto.js.
import { isEmojiToken } from './statusreact.js';
cmd('autolike', 'owner', 'Auto-react to statuses: on/off/content/random/<emoji>', ctx => {
  const s = settings(ctx);
  const a = (ctx.args[0] || '').toLowerCase();
  const mode = ['content', 'random', 'fixed'].includes(s.statusReactMode)
    ? s.statusReactMode : 'content';
  const doors = ['.autolike on', '.autolike off', '.autolike content',
    '.autolike random'];
  if (ctx.args.length > 1)
    return R(`💟 Auto-like statuses: ${s.autolike || s.autostatus ? 'on' : 'off'} · mode ${mode} — nothing changed. One word only: .autolike on, off, status, content, random or one emoji.`,
      { buttons: doors, exactButtons: true });
  if (!a || a === 'status') return R(`💟 Auto-like statuses: ${s.autolike || s.autostatus ? 'on' : 'off'} ` +
    `· mode ${mode}${mode === 'fixed' ? ' ' + (isEmojiToken(s.statusReactEmoji || '') ? s.statusReactEmoji : '❤️') : ''}\n` +
    `Set: .autolike on|off|content|random|<emoji> — content matches the ` +
    `post (birthday 🎂, song 🎵…), random varies, emoji fixes one.`,
    { buttons: doors, exactButtons: true });
  if (a === 'on' || a === 'off') {
    s.autolike = a === 'on';
    return R(`${a === 'on' ? '💟' : '⚪'} Auto-like statuses ${a} (mode ${mode}).`,
      { buttons: [`.autolike ${a === 'on' ? 'off' : 'on'}`, '.autolike status'],
        exactButtons: true });
  }
  if (a === 'content' || a === 'random') {
    s.autolike = true; s.statusReactMode = a;
    return R(`💟 Auto-like on — ${a} emoji ${a === 'content'
      ? 'matching each post' : 'from the pool, different every time'}.`,
      { buttons: ['.autolike off', '.autolike status'], exactButtons: true });
  }
  if (isEmojiToken(ctx.args[0])) {
    s.autolike = true; s.statusReactMode = 'fixed';
    s.statusReactEmoji = ctx.args[0];
    return R(`💟 Auto-like on — fixed ${ctx.args[0]} on every status.`,
      { buttons: ['.autolike off', '.autolike status'], exactButtons: true });
  }
  return R(`💟 Auto-like statuses: ${s.autolike || s.autostatus ? 'on' : 'off'} · mode ${mode} — nothing changed. Use .autolike on, off, status, content, random or one emoji.`,
    { buttons: doors, exactButtons: true });
}, { ownerOnly: true, usage: '.autolike on|off|status|content|random|<emoji>' });
// .selfreply — bot answers its OWN dot commands in groups/DMs, so
// Muse can test from the bot account in the group (owner 2026-12-31).
// Default off: own commands only in self-chat. Loop-guarded in
// src/selfchat.js — bot replies never re-enter as commands.
cmd('selfreply', 'owner', 'Bot replies to its own commands in groups/DMs on/off/status', ctx => {
  const s = settings(ctx);
  const a = (ctx.args[0] || '').toLowerCase();
  const now = s.selfreply ? 'on' : 'off';
  if (ctx.args.length > 1)
    return R(`Usage: .selfreply on|off|status (now: ${now}) — nothing changed.`);
  if (!a || a === 'status') return R(
    `🪞 *Self-reply: ${now}*\n` +
    (s.selfreply
      ? 'Commands sent from the bot account in groups/DMs run as owner ' +
        '(Muse group testing). Bot replies are loop-guarded and never ' +
        're-trigger. Turn off: .selfreply off'
      : 'Own commands only run in the bot self-chat. ' +
        'Turn on for group testing: .selfreply on'));
  if (!['on', 'off'].includes(a))
    return R(`Usage: .selfreply on|off|status (now: ${now})`);
  s.selfreply = a === 'on';
  return R(a === 'on'
    ? '🪞 Self-reply *on* — send a dot command from the bot account in ' +
      'any group/DM and it runs as owner. Bot replies never loop. ' +
      'Off again: .selfreply off'
    : '⚪ Self-reply *off* — own commands back to self-chat only.');
}, { ownerOnly: true, usage: '.selfreply on|off|status' });
cmd('autobio', 'owner', 'Auto bio text (rotates with uptime)', ctx => {
  if (String(ctx.arg || '').trim().toLowerCase() === 'off') { settings(ctx).autobio = null; return R('⚪ Auto-bio off.'); }
  if (!ctx.arg) return R(`Usage: .autobio <text>|off (now: ${autobioOf(ctx.peace.db) || 'off'})`);
  settings(ctx).autobio = ctx.arg.slice(0, 120);
  return R('📝 Auto-bio set — updates hourly with uptime.', { action: act('autobio') });
}, { ownerOnly: true, usage: '.autobio <text>|off' });
cmd('autoreact', 'owner', 'Auto-react to messages with emoji', ctx => {
  const a = ctx.args[0];
  if (ctx.args.length > 1) return R(`⚠️ Extra "${ctx.args.slice(1).join(' ').slice(0, 40)}" — auto-react unchanged. Usage: .autoreact <emoji>|off`);
  if (!a) return R(`Usage: .autoreact <emoji>|off (now: ${variableValue(ctx.peace.db, ownerVariable('autoreact'))})`);
  if (a.toLowerCase() !== 'off' && !isEmojiToken(a))
    return R(`⚠️ "${a.slice(0, 40)}" is not one emoji — auto-react unchanged. Usage: .autoreact <emoji>|off`);
  settings(ctx).autoreact = a.toLowerCase() === 'off' ? null : a;
  return R(settings(ctx).autoreact ? `💟 Auto-react ${a} on.` : '⚪ Auto-react off.');
}, { ownerOnly: true, usage: '.autoreact <emoji>|off', aliases: ['reaction'] });
cmd('gcpresence', 'owner', 'Typing/recording presence in groups before replies', ctx => {
  const s = settings(ctx);
  const cur = s.gcpresence === 'composing' ? 'typing'
    : s.gcpresence === 'recording' ? 'recording' : 'off';
  const doors = ['typing', 'recording', 'off'].filter(x => x !== cur)
    .map(x => `.gcpresence ${x}`);
  const v = (ctx.args[0] || '').toLowerCase();
  if (ctx.args.length > 1 || (v && !['typing', 'recording', 'off', 'status'].includes(v)))
    return R(`👁️ Group presence is ${cur} — nothing changed. Use .gcpresence typing, recording, off or status.`,
      { buttons: doors, exactButtons: true });
  if (!v || v === 'status')
    return R(cur === 'off'
      ? `👁️ *Group presence: off* — replies arrive with no typing sign first.\nTurn typing on and the group sees Peace thinking before it speaks.`
      : `👁️ *Group presence: ${cur}* — the group sees Peace ${cur} before each reply.\nTurn it off and replies land unannounced.`,
      { buttons: doors, exactButtons: true });
  s.gcpresence = v === 'off' ? null : v === 'typing' ? 'composing' : 'recording';
  return R(`👁️ Group presence: ${v}.`,
    { buttons: ['typing', 'recording', 'off'].filter(x => x !== v)
        .map(x => `.gcpresence ${x}`), exactButtons: true });
}, { ownerOnly: true, usage: '.gcpresence typing|recording|off|status' });
cmd('settings', 'owner', 'All bot automation/privacy settings', ctx => {
  const s = settings(ctx);
  // Unified settings (item 10): .settings <key> <value> writes any
  // owner-scope key through the one schema (modes validated).
  if (ctx.args.length > 2)
    return R('⚠️ Extra word — nothing changed. Usage: .settings <key> <value>',
      { buttons: ['.settings', '.menu'] });
  if (ctx.args.length === 2) {
    // Variables .allvar lists but the schema does not carry as
    // owner keys (autostatus/autobio/autoreact/autosticker DM
    // default/statusReact*) write through the same registry.
    const extra = ownerVariable(ctx.args[0]);
    if (extra && !SETTINGS_SCHEMA.some(d => d.key === extra.key
        && d.scope === 'owner')) {
      const r = setVariable(ctx.peace.db, extra.key, ctx.args[1]);
      return R(r.ok
        ? `⚙️ ${extra.label} (${extra.key}) → *${settingVal(r.value)}* (bot-wide).`
        : `⚠️ ${r.reason} — nothing changed. Bare .settings lists keys.`,
        { buttons: ['.settings', '.menu'] });
    }
    // Owner door writes owner keys only: group keys here landed
    // in a phantom DM group (or one group) and personal keys
    // changed the owner only — both labelled bot-wide.
    const def = settingDef(ctx.args[0]);
    if (def && def.scope !== 'owner')
      return R(`⚠️ ${def.key} is ${def.scope}-scope — nothing changed. ` +
        `Use ${settingDoor(def)}.`,
        { buttons: ['.settings', '.gcsettings'] });
    const r = setSetting(ctx.peace.db, ctx.args[0],
      ctx.args[1], { chat: ctx.chat, from: ctx.from,
        isGroup: ctx.isGroup, isAdmin: ctx.isAdmin,
        isOwner: ctx.isOwner });
    return R(r.ok
      ? `⚙️ ${r.def.label} (${r.def.key}) → *${settingVal(r.value)}* (bot-wide).`
      : `⚠️ ${r.reason} — nothing changed. Bare .settings lists keys.`,
      { buttons: ['.settings', '.menu'] });
  }
  if (ctx.args.length === 1) {
    const key = ctx.args[0].toLowerCase();
    const extra = ownerVariable(ctx.args[0]);
    if (extra && !SETTINGS_SCHEMA.some(d => d.key === extra.key
        && d.scope === 'owner'))
      return R(`⚙️ *${extra.label}* (${extra.key}, owner) = ` +
        `*${settingVal(variableValue(ctx.peace.db, extra))}*` +
        (extra.modes ? `\nModes: ${extra.modes.join('|')}` : '') +
        `\nSet: .settings ${extra.key} <value>`,
        { buttons: ['.settings', '.menu'] });
    const def = settingDef(key);
    // A group key read in DM used to resolve against
    // db.groups[<DM jid>] — the phantom store pre-next45 writes
    // created — and report its warnLimit/antilink/bangroup as a
    // real group's. In DM there is no group: show the default /
    // inherited value and name where the real one lives.
    const cur = resolveSetting(ctx.peace.db, key,
      { chat: def?.scope === 'group' && !ctx.isGroup
          ? '' : ctx.chat, from: ctx.from });
    if (!cur.def)
      return R(`⚠️ Unknown setting *${key}*. Owner keys: ` +
        OWNER_VARIABLES.map(d => d.key).join(' · '),
        { buttons: ['.settings', '.menu'] });
    const where = cur.def.scope === 'group' && !ctx.isGroup
      ? `\nPer-group — no group here, so this is the ` +
        `${cur.source === 'owner' ? 'bot default groups inherit'
          : 'schema default'}. In a group: ` +
        `.gcsettings ${cur.def.key} shows that group.`
      : cur.source === 'group' ? ' (from this group)'
      : ` (from ${cur.source})`;
    return R(`⚙️ *${cur.def.label}* (${cur.def.key}, ${cur.def.scope}) = ` +
      `*${settingVal(cur.value)}*${where}` +
      (cur.def.modes ? `\nModes: ${cur.def.modes.join('|')}` : '') +
      `\nSet: ${settingDoor(cur.def)}`,
      { buttons: ['.settings', '.menu'] });
  }
  // Effective state, not raw store: default-true keys
  // (gcevents/autoreply/econseason/…) read OFF here while on,
  // and autostatus/econseason/pulsefx/sanctionfee never listed.
  const rows = OWNER_VARIABLES.filter(d => d.type === 'bool')
    .map(d => `${variableValue(ctx.peace.db, d) ? '🟢' : '⚪'} ${d.key}`);
  return R(`⚙️ *Peace-xmd settings*\n${rows.join('\n')}\n📝 autobio: ${autobioOf(ctx.peace.db) || 'off'}` +
    `\n💟 autoreact: ${variableValue(ctx.peace.db, ownerVariable('autoreact'))} · gcpresence: ${variableValue(ctx.peace.db, ownerVariable('gcpresence'))}` +
    `\n👁️ status react mode: ${variableValue(ctx.peace.db, ownerVariable('statusReactMode'))}${variableValue(ctx.peace.db, ownerVariable('statusReactMode')) === 'fixed' ? ' ' + variableValue(ctx.peace.db, ownerVariable('statusReactEmoji')) : ''} (.autolike content|random|<emoji>)` +
    `\nMode: ${variableValue(ctx.peace.db, ownerVariable('mode'))} · Prefix: ${variableValue(ctx.peace.db, ownerVariable('prefix'))} · Sudo: ${jidList(ctx.peace.db.sudo).length}`);
}, { ownerOnly: true });

// ── Presence / privacy (owner) ───────────────────────────────────────────
const PRIVACY = [
  ['lastseen', 'last', 'Last seen privacy'],
  ['online', 'online', 'Online privacy'],
  ['mypp', 'profile', 'Profile picture privacy'],
  ['mystatus', 'status', 'Status privacy'],
  ['callprivacy', 'calladd', 'Who can call'],
  ['groupadd', 'groupadd', 'Who can add bot to groups'],
];
for (const [name, key, label] of PRIVACY) {
  cmd(name, 'owner', `${label}: all|contacts|contact_blacklist|none`, ctx => {
    const v = (ctx.args[0] || '').toLowerCase();
    if (ctx.args.length > 1)
      return R(`⚠️ Extra "${ctx.args.slice(1).join(' ').slice(0, 40)}" — nothing changed. Usage: .${name} all|contacts|contact_blacklist|none`);
    if (!['all', 'contacts', 'contact_blacklist', 'none'].includes(v))
      return R(`Usage: .${name} all|contacts|contact_blacklist|none`);
    return R(`🔒 ${label} → ${v}.`, { action: act('privacy', { key, value: v }) });
  }, { ownerOnly: true, usage: `.${name} <value>` });
}
cmd('privacy', 'owner', 'Show current WhatsApp privacy settings', () =>
  R('', { action: act('privacyShow') }), { ownerOnly: true });

// ── AI ───────────────────────────────────────────────────────────────────
cmd('imagine', 'ai', 'Generate an image from a prompt', ctx => imagineReply(ctx),
  { usage: '.imagine <prompt>', aliases: ['draw', 'genimg'] });
cmd('vision', 'ai', 'Ask AI about a replied image', ctx =>
  R('', { action: act('vision', { prompt: ctx.arg || 'Describe this image briefly.' }) }),
  { usage: '.vision [question] (reply to image)' });
cmd('transcribe', 'ai', 'Transcribe a replied voice note/audio', () =>
  R('', { action: act('transcribe') }), { aliases: ['stt'] });
cmd('aicode', 'ai', 'AI writes code for you', aiCmd(
  'You are a senior engineer. Reply with clean code and a one-line explanation. No fluff.', 'aicode'),
  { usage: '.aicode <what to build>' });
cmd('codegen', 'ai', 'AI generates a full small program', aiCmd(
  'Generate a complete, runnable small program for the request. Code first, brief usage after.', 'codegen'),
  { usage: '.codegen <spec>' });
cmd('gemini', 'ai', 'Ask Gemini (owner key)', guarded(async ctx => {
  if (!ctx.arg) return R('Usage: .gemini <question>');
  const key = process.env.GEMINI_API_KEY;
  if (!key) return aiDownReply();
  const j = await getJSON(ctx,
    `https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_MODEL || 'gemini-3.8-flash'}:generateContent`,
    { method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({ contents: [{ parts: [{ text: ctx.arg }] }] }) });
  const text = j.candidates?.[0]?.content?.parts?.map(p => p.text).join('') || 'No answer.';
  return R(`♊ ${scrubEnvLeak(text).slice(0, 3000)}`);
}), { usage: '.gemini <question>' });
cmd('hdimage', 'ai', 'Enhance a replied image (upscale+sharpen)', () =>
  R('', { action: act('enhance') }), { aliases: ['remini'] });

// ── Search / media ───────────────────────────────────────────────────────
cmd('google', 'search', 'Web search (DuckDuckGo)', guarded(async ctx => {
  if (!ctx.arg) return R('Usage: .google <query>');
  const j = await getJSON(ctx,
    `https://api.duckduckgo.com/?q=${encodeURIComponent(ctx.arg)}&format=json&no_html=1&skip_disambig=1`);
  const topics = (j.RelatedTopics || []).flatMap(t => t.Topics || [t])
    .filter(t => t.Text).slice(0, 5);
  if (!j.AbstractText && !topics.length) return R(`🔎 No instant answer for *${ctx.arg}*. Try .wiki ${ctx.arg}`);
  return R(`🔎 *${j.Heading || ctx.arg}*\n${j.AbstractText || ''}` +
    (topics.length ? `\n\n${topics.map(t => `• ${t.Text.slice(0, 160)}`).join('\n')}` : ''));
}), { usage: '.google <query>', aliases: ['search'] });
cmd('github', 'search', 'Search GitHub repos', guarded(async ctx => {
  if (!ctx.arg) return R('Usage: .github <query>');
  const j = await getJSON(ctx,
    `https://api.github.com/search/repositories?q=${encodeURIComponent(ctx.arg)}&sort=stars&per_page=5`,
    { headers: { 'user-agent': 'Peace-xmd' } });
  if (!j.items?.length) return R('No repos found.');
  return R('🐙 *GitHub*\n' + j.items.map(r =>
    `• *${r.full_name}* ⭐${r.stargazers_count}\n  ${(r.description || '').slice(0, 100)}\n  ${r.html_url}`).join('\n'));
}), { usage: '.github <query>', aliases: ['ghsearch'] });
cmd('npm', 'search', 'Search npm packages', guarded(async ctx => {
  if (!ctx.arg) return R('Usage: .npm <package>');
  const j = await getJSON(ctx,
    `https://registry.npmjs.org/-/v1/search?text=${encodeURIComponent(ctx.arg)}&size=5`);
  if (!j.objects?.length) return R('No packages found.');
  return R('📦 *npm*\n' + j.objects.map(o =>
    `• *${o.package.name}* v${o.package.version} — ${(o.package.description || '').slice(0, 90)}`).join('\n'));
}), { usage: '.npm <package>' });
cmd('movie', 'search', 'Search movies/shows', guarded(async ctx => {
  if (!ctx.arg) return R('Usage: .movie <title>');
  const j = await getJSON(ctx, `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(ctx.arg)}`);
  const s = j[0]?.show; if (!s) return R('Not found.');
  const summary = (s.summary || '').replace(/<[^>]+>/g, '').slice(0, 350);
  return s.image?.medium
    ? media('image', s.image.medium, `🎬 *${s.name}* (${(s.premiered || '').slice(0, 4)})\n⭐ ${s.rating?.average || '-'} · ${s.genres?.join(', ')}\n${summary}`)
    : R(`🎬 *${s.name}*\n${summary}`);
}), { usage: '.movie <title>' });
cmd('wallpaper', 'search', 'Wallpaper search', guarded(async ctx => {
  const q = ctx.arg || 'nature';
  const j = await getJSON(ctx,
    `https://wallhaven.cc/api/v1/search?q=${encodeURIComponent(q)}&purity=100&sorting=toplist`);
  const w = j.data?.[0]; if (!w) return R('No wallpaper found.');
  return media('image', w.path, `🖼️ ${q} wallpaper · ${w.resolution}`);
}), { usage: '.wallpaper <query>' });
cmd('imagesearch', 'search', 'Image search (Openverse)', guarded(async ctx => {
  if (!ctx.arg) return R('Usage: .imagesearch <query>');
  const j = await getJSON(ctx,
    `https://api.openverse.org/v1/images/?q=${encodeURIComponent(ctx.arg)}&page_size=5&license_type=all`);
  const results = (j.results || []).filter(r => r.url);
  if (!results.length) return R(`🖼️ No image found for *${ctx.arg}*.`);
  const img = results[Math.floor(ctx.peace.rng() * results.length)];
  return media('image', img.url, `🖼️ ${img.title || ctx.arg}`);
}), { usage: '.imagesearch <query>', aliases: ['imgsearch'] });
cmd('songsearch', 'search', 'Search songs (iTunes)', guarded(async ctx => {
  if (!ctx.arg) return R('Usage: .songsearch <song>');
  const j = await getJSON(ctx,
    `https://itunes.apple.com/search?term=${encodeURIComponent(ctx.arg)}&entity=song&limit=5`);
  if (!j.results?.length) return R('No songs found.');
  return R('🎵 *Songs*\n' + j.results.map(r =>
    `• *${r.trackName}* — ${r.artistName} (${r.collectionName || ''})`).join('\n') +
    '\nDownload: .play <song>');
}), { usage: '.songsearch <song>', aliases: ['yts'] });
cmd('screenshot', 'tools', 'Screenshot a website', ctx => /^https?:\/\//.test(ctx.arg)
  ? media('image', `https://image.thum.io/get/width/1200/${ctx.arg}`, `🌐 ${ctx.arg}`)
  : R('Usage: .screenshot <url>'), { usage: '.screenshot <url>', aliases: ['ss'] });
cmd('shorten', 'tools', 'Shorten a link', guarded(async ctx => {
  if (!/^https?:\/\//.test(ctx.arg)) return R('Usage: .shorten <url>');
  const res = await ctx.peace.fetch(
    `https://is.gd/create.php?format=simple&url=${encodeURIComponent(ctx.arg)}`,
    { signal: AbortSignal.timeout(15000) });
  const text = (await readBoundedText(res, 64 * 1024)).trim();
  return R(res.ok && text.startsWith('http') ? `🔗 ${text}` : '⚠️ Shortener refused that link.');
}), { usage: '.shorten <url>', aliases: ['tinyurl'] });
const PRIVATE_HOST = /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|0\.|\[::1\])/i;
cmd('fetchurl', 'tools', 'Fetch a page as text', guarded(async ctx => {
  let u; try { u = new URL(ctx.arg); } catch { return R('Usage: .fetchurl <url>'); }
  if (!/^https?:$/.test(u.protocol) || PRIVATE_HOST.test(u.hostname))
    return R('🚫 Only public http(s) pages.');
  const res = await ctx.peace.fetch(u, { signal: AbortSignal.timeout(15000),
    headers: { 'user-agent': 'Peace-xmd' } });
  const html = (await readBoundedText(res, 2 * 1024 * 1024)).slice(0, 200000);
  const text = html.replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ').trim().slice(0, 1800);
  return R(`🌐 *${u.hostname}* (${res.status})\n${text || '(no text)'}`);
}), { usage: '.fetchurl <url>', aliases: ['fetch', 'inspectweb'] });
cmd('gitclone', 'tools', 'GitHub repo info + zip link', guarded(async ctx => {
  const m = ctx.arg.match(/github\.com\/([\w.-]+\/[\w.-]+)/) || ctx.arg.match(/^([\w.-]+\/[\w.-]+)$/);
  if (!m) return R('Usage: .gitclone <owner/repo or github url>');
  const j = await getJSON(ctx, `https://api.github.com/repos/${m[1].replace(/\.git$/, '')}`,
    { headers: { 'user-agent': 'Peace-xmd' } });
  return R(`🐙 *${j.full_name}* ⭐${j.stargazers_count} 🍴${j.forks_count}\n${j.description || ''}\n` +
    `Clone: git clone ${j.clone_url}\nZip: https://github.com/${j.full_name}/archive/refs/heads/${j.default_branch}.zip`);
}), { usage: '.gitclone <owner/repo>' });
for (const [name, label] of [['spotify', 'Spotify'], ['soundcloud', 'SoundCloud'],
  ['bilibili', 'Bilibili'], ['threadsdl', 'Threads'], ['alldl', 'any site']]) {
  cmd(name, 'downloaders', `Download from ${label}`, guarded(async ctx => {
    if (!/^https?:\/\//.test(ctx.arg)) return R(`Usage: .${name} <link>`);
    const got = await ctx.peace.downloader(ctx.arg, name === 'spotify' || name === 'soundcloud' ? 'audio' : 'video');
    return media(name === 'spotify' || name === 'soundcloud' ? 'audio' : 'video', got.url, `⬇️ *${got.title}*`);
  }), { usage: `.${name} <link>` });
}

// ── Owner / sudo / coding ────────────────────────────────────────────────
cmd('addsudo', 'owner', 'Add sudo user (owner-level commands)', ctx => {
  // Word args never digit-strip into an empty JID (promote-admin
  // live bug family); mention, quoted author, or a real number.
  const t = resolveGroupTargets(ctx).targets[0];
  if (!t) return R('🥷 Who becomes sudo? .addsudo @user, reply to their message with .addsudo, or .addsudo 2348012345678');
  const sudo = (ctx.peace.db.sudo = jidList(ctx.peace.db.sudo));
  if (!sudo.includes(t)) sudo.push(t);
  return R(`🥷 @${t.split('@')[0]} is now sudo.`, { mentions: [t] });
}, { ownerOnly: true, trueOwnerOnly: true, usage: '.addsudo @user' });
cmd('delsudo', 'owner', 'Remove sudo user', ctx => {
  const t = ctx.mentions[0]; if (!t) return R('Usage: .delsudo @user');
  ctx.peace.db.sudo = jidList(ctx.peace.db.sudo).filter(x => x !== t);
  return R(`⚪ @${t.split('@')[0]} sudo removed.`, { mentions: [t] });
}, { ownerOnly: true, trueOwnerOnly: true, usage: '.delsudo @user' });
cmd('sudolist', 'owner', 'List sudo users', ctx => {
  const sudo = jidList(ctx.peace.db.sudo);
  return R(sudo.length ? `🥷 Sudo:\n${sudo.map(s => '@' + s.split('@')[0]).join('\n')}` : 'No sudo users.',
    { mentions: sudo });
}, { ownerOnly: true, aliases: ['checksudo'] });
cmd('banlist', 'owner', 'List banned users', ctx => {
  const b = jidList(ctx.peace.db.banned);
  return R(b.length ? `🚫 Banned:\n${b.map(s => '@' + s.split('@')[0]).join('\n')}` : 'Nobody banned.',
    { mentions: b });
}, { ownerOnly: true });
cmd('alive', 'tools', 'Bot alive card', ctx => R(
  `🥷 *Peace-xmd alive*\n⏱️ Uptime ${Math.floor((Date.now() - ctx.peace.startedAt) / 60000)}m · ` +
  `${Object.keys(ctx.peace.db.users).length} users · Mode ${settings(ctx).mode}\nPowered by peacethefirst`,
  { buttons: ['.menu', '.ping'] }));
cmd('device', 'tools', 'Host/device info', () => R(
  `📱 Node ${process.version} · ${process.platform}/${process.arch}\n` +
  `RAM ${rssMbSafe()}MB · PID ${process.pid}`));
cmd('prefix', 'owner', 'Show/change prefix', ctx => {
  if (!ctx.args[0]) return R(`Prefix: *${settings(ctx).prefix}* (change: .setprefix <symbol>)`);
  if (ctx.args.length > 1) return R(`⚠️ Extra "${ctx.args.slice(1).join(' ').slice(0, 40)}" — prefix unchanged. Usage: .prefix <symbol>`);
  if (ctx.args[0].length > 2) return R('Usage: .prefix <symbol>');
  settings(ctx).prefix = ctx.args[0];
  return R(`⚙️ Prefix is now *${ctx.args[0]}*`);
}, { ownerOnly: true, usage: '.prefix [symbol]' });
const VAR_KEYS = OWNER_VARIABLES.map(v => v.key);
cmd('allvar', 'owner', 'All bot variables', ctx => R('⚙️ *Variables*\n' +
  OWNER_VARIABLES.map(v =>
    `${v.key} = ${JSON.stringify(variableValue(ctx.peace.db, v))}`).join('\n')),
  { ownerOnly: true });
cmd('getvar', 'owner', 'Get a bot variable', ctx => {
  if (ctx.args.length > 1)
    return R(`⚠️ Extra "${ctx.args.slice(1).join(' ').slice(0, 40)}" — nothing shown. Usage: .getvar <name>`);
  const def = ownerVariable(ctx.args[0]);
  if (!def) return R(`⚠️ Unknown variable "${(ctx.args[0] || '').slice(0, 40)}". Variables: ${VAR_KEYS.join(', ')}`);
  return R(`${def.key} = ${JSON.stringify(variableValue(ctx.peace.db, def))}`);
}, { ownerOnly: true, usage: '.getvar <name>' });
cmd('setvar', 'owner', 'Set a bot variable', ctx => {
  const [k, ...rest] = ctx.args;
  const def = ownerVariable(k);
  if (!def || !rest.length)
    return R(`⚠️ ${def ? 'Missing value' : `Unknown variable "${(k || '').slice(0, 40)}"`} — unchanged. Usage: .setvar <${VAR_KEYS.join('|')}> <value>`);
  // Single-token vars must stay single-token: <redacted>
  // prefix="on banana" locks every command behind a phrase.
  if (def.key !== 'autobio' && rest.length > 1)
    return R(`⚠️ Extra "${rest.slice(1).join(' ').slice(0, 40)}" — ${def.key} unchanged. Usage: .setvar ${def.key} <value>`);
  const r = setVariable(ctx.peace.db, def.key, rest.join(' '));
  if (!r.ok) return R(`⚠️ ${r.reason}. Usage: .setvar ${def.key} <value>`);
  return R(`⚙️ ${def.key} = ${JSON.stringify(r.value)}`);
}, { ownerOnly: true, usage: '.setvar <name> <value>' });
cmd('cleartmp', 'owner', 'Clear temp download files', () =>
  R('🧹 Temp cleared.', { action: act('clearTmp') }), { ownerOnly: true });
cmd('leavegc', 'owner', 'Bot leaves this group', () =>
  R('👋 Leaving…', { action: act('leaveGroup') }), { ownerOnly: true, groupOnly: true });
cmd('joingc', 'owner', 'Bot joins group by invite link/code', ctx => {
  const code = (ctx.arg.match(/chat\.whatsapp\.com\/([\w-]+)/) || [])[1] || ctx.args[0];
  if (ctx.args.length > 1) return R(`⚠️ Extra "${ctx.args.slice(1).join(' ').slice(0, 40)}" — not joining. Usage: .joingc <invite link>`);
  if (!code) return R('Usage: .joingc <invite link>');
  return R('🚪 Joining…', { action: act('joinGroup', { code }) });
}, { ownerOnly: true, usage: '.joingc <link>' });
cmd('blocklist', 'owner', 'Blocked numbers', () =>
  R('', { action: act('blocklist') }), { ownerOnly: true });
cmd('fullpp', 'owner', 'Set bot profile pic from replied image (full size)', () =>
  R('🖼️ Profile picture updated.', { action: act('fullpp') }), { ownerOnly: true });
cmd('save', 'owner', 'Save replied media to owner DM', () =>
  R('💾 Saved to owner DM.', { action: act('saveMedia') }), { ownerOnly: true });
cmd('getcmd', 'coding', 'Command info from registry', ctx => {
  if (ctx.args.length > 1) return R(`⚠️ Extra "${ctx.args.slice(1).join(' ').slice(0, 40)}" — nothing shown. Usage: .getcmd <name>`);
  const name = (ctx.args[0] || '').toLowerCase().replace(/^\./, '');
  const all = ctx.peace.allCommands?.() || [];
  const c = all.find(x => x.name === name || x.aliases?.includes(name))
    || (name === 'menu' ? { name: 'menu', category: 'economy',
      desc: 'Command menu by category', usage: '.menu [category|all|me]' } : null);
  if (!c) return R(`Unknown command. Try .menu`);
  return R(`🧩 *.${c.name}* (${c.category})\n${c.desc}\nUsage: ${c.usage}` +
    (c.aliases?.length ? `\nAliases: ${c.aliases.join(', ')}` : '') +
    `\nOwner: ${!!c.ownerOnly} · Admin: ${!!c.adminOnly} · Group: ${!!c.groupOnly}`);
}, { usage: '.getcmd <name>', aliases: ['getfunc'] });
cmd('carbon', 'coding', 'Code snippet image card', guarded(async ctx => {
  if (!ctx.arg) return R('Usage: .carbon <code>');
  const buf = await ctx.peace.maker(ctx.arg.slice(0, 300), 'quote');
  return { text: '', buttons: [], media: { type: 'image', buffer: buf, caption: '💻 code' } };
}), { usage: '.carbon <code>' });
cmd('encrypt', 'coding', 'Obfuscate JS into eval-packed form', ctx => {
  if (!ctx.arg) return R('Usage: .encrypt <javascript>');
  const b64 = Buffer.from(ctx.arg).toString('base64');
  return R(`🔐\n\`\`\`js\neval(Buffer.from("${b64}","base64").toString())\n\`\`\``);
}, { usage: '.encrypt <js>' });
const runSandboxed = (code, lang) => new Promise(resolve => {
  if (lang === 'js') {
    const logs = [];
    const sandbox = { console: { log: (...a) => logs.push(a.map(String).join(' ')) } };
    try {
      const out = vm.runInNewContext(code, sandbox, { timeout: 3000 });
      resolve([...logs, out !== undefined ? String(out) : ''].filter(Boolean).join('\n') || '(no output)');
    } catch (e) { resolve(`❌ ${e.message}`); }
    return;
  }
  const bin = lang === 'py' ? (process.env.PYTHON_BIN || 'python3') : null;
  if (!bin) return resolve('❌ language not available on this host');
  const p = execFile(bin, ['-c', code], { timeout: 5000, maxBuffer: 65536 },
    (err, stdout, stderr) => resolve((stdout + stderr).slice(0, 2000) ||
      (err ? `❌ ${err.message}` : '(no output)')));
  p.stdin.end();
});
cmd('runjs', 'coding', 'Run JavaScript (owner, sandboxed, 3s)', guarded(async ctx => {
  if (!ctx.arg) return R('Usage: .runjs console.log(1+1)');
  return R(`▶️\n${(await runSandboxed(ctx.arg, 'js')).slice(0, 2000)}`);
}), { ownerOnly: true, trueOwnerOnly: true, usage: '.runjs <code>', aliases: ['run-js'] });
cmd('runpy', 'coding', 'Run Python (owner, 5s timeout)', guarded(async ctx => {
  if (!ctx.arg) return R('Usage: .runpy print(1+1)');
  return R(`▶️\n${(await runSandboxed(ctx.arg, 'py')).slice(0, 2000)}`);
}), { ownerOnly: true, trueOwnerOnly: true, usage: '.runpy <code>', aliases: ['run-py'] });
cmd('eval', 'coding', 'Eval JS with bot context (owner)', guarded(async ctx => {
  if (!ctx.arg) return R('Usage: .eval <js expression>');
  const logs = [];
  const sandbox = { console: { log: (...a) => logs.push(a.map(String).join(' ')) },
    peace: ctx.peace, db: ctx.peace.db };
  try {
    const out = vm.runInNewContext(ctx.arg, sandbox, { timeout: 3000 });
    const shown = typeof out === 'object' ? JSON.stringify(out)?.slice(0, 1500) : String(out);
    return R(`▶️ ${[...logs, shown].filter(x => x !== 'undefined').join('\n') || 'undefined'}`);
  } catch (e) { return R(`❌ ${e.message}`); }
}), { ownerOnly: true, trueOwnerOnly: true, usage: '.eval <js>' });
cmd('shell', 'coding', 'Shell command on host (owner, 10s)', guarded(async ctx => {
  if (!ctx.arg) return R('Usage: .shell <command>');
  const out = await new Promise(resolve => {
    execFile('/bin/sh', ['-c', ctx.arg], { timeout: 10000, maxBuffer: 65536 },
      (err, stdout, stderr) => resolve((stdout + stderr).slice(0, 2000) ||
        (err ? `❌ ${err.message}` : '(no output)')));
  });
  return R(`▶️\n${out}`);
}), { ownerOnly: true, trueOwnerOnly: true, usage: '.shell <command>' });

export const FEE_COMMANDS = C;
