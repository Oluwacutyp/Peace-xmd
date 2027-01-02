// XMD all-repos gap lane — top command names mined across the 2.3k-repo
// XMD enumeration that Peace-xmd did not have yet (pair, vcf, getpp,
// tempmail, emojimix, apk, …). Reimplemented from scratch on Peace's
// existing shapes: registry handlers + adapter actions in whatsapp.js,
// yt-dlp downloader, ffmpeg maker, update.js, pairing.js. No stubs:
// key-gated services (removebg, Telegram stickers) say so honestly when
// the owner has not configured them, same as .ai/.gemini.
import fs from 'node:fs';
import { checkForUpdate, updateMessage } from './update.js';
import { normalizePhone, pairingInstructions, sessionStatus } from './pairing.js';

import { drawFromPool, EIGHTBALL_BANK } from './gamepools.js';
import { friendlyError } from './replyquality.js';
import { readBoundedJson, readBoundedText } from './mediaguard.js';
import { OWNER_VARIABLES, ownerVariable, variableValue } from './settings.js';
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
  const res = await ctx.peace.fetch(url, { signal: AbortSignal.timeout(20000), ...opts });
  if (!res.ok) throw new Error(`source returned ${res.status}`);
  return readBoundedJson(res, 2 * 1024 * 1024);
}
const media = (type, url, caption, extra = {}) =>
  R(caption || '', { media: { type, url, caption, ...extra } });
const act = (type, extra = {}) => ({ type, ...extra });
const pick = (ctx, arr) => arr[Math.floor(ctx.peace.rng() * arr.length)];
const who = ctx => ctx.mentions[0] ? '@' + ctx.mentions[0].split('@')[0]
  : (ctx.arg || ctx.name || 'you');
const toggle = (ctx, store, key, label, emoji = '🛡️') => {
  const on = (ctx.args[0] || '').toLowerCase();
  if (ctx.args.length > 1 || !['on', 'off'].includes(on))
    return R(`Usage: .${key} on|off (now: ${store[key] ? 'on' : 'off'}) — nothing changed.`);
  store[key] = on === 'on';
  return R(`${on === 'on' ? emoji : '⚪'} ${label} ${on}.`);
};

// ── Pairing / update / env (owner) ───────────────────────────────────────
cmd('pair', 'owner', 'Pairing status + how to pair a number', ctx => {
  const st = sessionStatus(process.env.PEACE_CREDS || '.creds');
  const head = st.paired
    ? `📲 Session paired${st.me ? ` as +${String(st.me).split('@')[0].split(':')[0]}` : ''}.`
    : `📲 No paired session yet (${st.reason}).`;
  const number = ctx.args[0] ? normalizePhone(ctx.args[0]) : null;
  if (ctx.args[0] && !number)
    return R(`${head}\nUsage: .${ctx.cmd || 'pair'} <number with country code, e.g. 2348xxxxxxxxx>`);
  return R(number
    ? `${head}\n\n${pairingInstructions(number, null)}\nStart with PEACE_PAIRING=${number} — the code prints in the logs.`
    : `${head}\nPair a number: .${ctx.cmd || 'pair'} <2348xxxxxxxxx> for steps, or set PEACE_PAIRING and restart.`);
}, { ownerOnly: true, usage: '.pair [number]' });
cmd('update', 'owner', 'Check for a newer Peace-xmd release', guarded(async ctx => {
  const version = JSON.parse(fs.readFileSync(
    new URL('../package.json', import.meta.url), 'utf8')).version;
  const info = await checkForUpdate(version, ctx.peace.fetch);
  if (!info.latest)
    return R(`⬆️ Running v${version}. Could not reach GitHub to check — try again later.`);
  return R(info.updateAvailable ? updateMessage(info)
    : `✅ Peace-xmd v${version} is up to date (latest v${info.latest}).`);
}), { ownerOnly: true });
cmd('env', 'owner', 'Bot variables (whitelisted settings, never secrets)', ctx => {
  if (ctx.args.length > 1) return R(`⚠️ Extra "${ctx.args.slice(1).join(' ').slice(0, 40)}" — nothing shown. Usage: .env [name]`);
  const def = ctx.args[0] ? ownerVariable(ctx.args[0]) : null;
  if (ctx.args[0] && !def)
    return R(`⚠️ Unknown variable "${ctx.args[0].slice(0, 40)}". Variables: ${OWNER_VARIABLES.map(v => v.key).join(', ')}`);
  const vars = def ? [def] : OWNER_VARIABLES;
  return R('⚙️ *Environment*\n' +
    vars.map(v => `${v.key} = ${JSON.stringify(variableValue(ctx.peace.db, v))}`).join('\n') +
    '\nChange: .setvar <name> <value>');
}, { ownerOnly: true, usage: '.env [name]' });
cmd('clearsession', 'owner', 'Clear session junk (pre-keys etc, keeps login)', ctx =>
  ctx.args.length === 1 && (ctx.args[0] || '').toLowerCase() === 'confirm'
    ? R('🧹 Clearing session files (creds.json kept — no re-pair needed)…',
        { action: act('clearSession') })
    : R('⚠️ This deletes session pre-key/sender-key files (login kept, keys regenerate).\nConfirm: .clearsession confirm'),
  { ownerOnly: true, trueOwnerOnly: true, usage: '.clearsession confirm' });

// ── Automation toggles on existing machinery ─────────────────────────────
cmd('chatbot', 'owner', 'AI chatbot on/off (DM replies + group mentions)', ctx => {
  const on = (ctx.args[0] || '').toLowerCase();
  const s = settings(ctx);
  if (ctx.args.length > 1 || !['on', 'off'].includes(on))
    return R(`Usage: .chatbot on|off (DM: ${s.chatbotpm ? 'on' : 'off'} · group mentions: ${s.autoai ? 'on' : 'off'}) — nothing changed.`);
  s.chatbotpm = s.autoai = on === 'on';
  return R(`${on === 'on' ? '🤖' : '⚪'} Chatbot ${on} — DMs and group @mentions. Fine-tune: .chatbotpm / .autoai`);
}, { ownerOnly: true, usage: '.chatbot on|off' });
import { statusAutoReport, cleanStatusList } from './statusauto.js';
import { statusAutoMenu } from './auditnext.js';
cmd('autostatus', 'owner', 'Auto-view + auto-react statuses on/off/status', ctx => {
  const s = settings(ctx);
  const a = (ctx.args[0] || '').toLowerCase();
  const on = !!(s.autoview || s.autostatus || s.autolike);
  if (a === 'menu') { const m = statusAutoMenu(ctx.peace.db); return R(m.text, { buttons: m.buttons, exactButtons: true }); }
  if (a === 'fallback') { const v=(ctx.args[1]||'').toLowerCase(); if(!['on','off'].includes(v)) return R('Usage: .autostatus fallback on|off — readMessages fallback is opt-in, never invisible.'); s.statusPrivacyFallback = v==='on' ? 'readMessages' : false; return R(`👁️ Status fallback ${v}.`); }
  if (['allow','deny','unallow','undeny'].includes(a)) {
    const digits = String(ctx.args[1] || '').replace(/\D/g, '').slice(-15);
    if (digits.length < 7) return R(`Usage: .autostatus ${a} <number> — full international digits, e.g. .autostatus deny 2348012345678. Nothing changed.`);
    const key = a.includes('allow') ? 'statusAllow' : 'statusDeny';
    const list = cleanStatusList(s[key]);
    s[key] = a.startsWith('un') ? list.filter(d => d !== digits)
      : [...new Set([...list, digits])].slice(0, 200);
    return R(`👁️ Status ${key === 'statusAllow' ? 'allow' : 'deny'} list: ${s[key].length} number(s)${a.startsWith('un') ? ` — ${digits} removed` : ` — ${digits} added`}. Deny wins over allow; empty allow = everyone. .autostatus lists`);
  }
  if (a === 'lists') return R(`👁️ *Status lists*\nAllow (${cleanStatusList(s.statusAllow).length || 'everyone'}): ${cleanStatusList(s.statusAllow).join(', ') || '—'}\nDeny (${cleanStatusList(s.statusDeny).length}): ${cleanStatusList(s.statusDeny).join(', ') || '—'}\n.autostatus allow|deny|unallow|undeny <number>`);
  if (a === 'clearlists') { s.statusAllow = []; s.statusDeny = [];
    return R('👁️ Status allow/deny lists cleared — everyone allowed again.'); }
  if (ctx.args.length > 1 || (a && !['on', 'off', 'status'].includes(a)))
    return R(`👁️ Auto-status is ${on ? 'on' : 'off'} (view ${s.autoview || s.autostatus ? 'on' : 'off'} · react ${s.autolike || s.autostatus ? 'on' : 'off'}) — nothing changed. Use .autostatus on, off, status, menu, lists, allow|deny <number>.`,
      { buttons: [`.autostatus ${on ? 'off' : 'on'}`, '.autostatus status'],
        exactButtons: true });
  if (a === 'status' || !a) return R(statusAutoReport(ctx.peace.db),
    { buttons: [`.autostatus ${on ? 'off' : 'on'}`], exactButtons: true });
  // One switch drives both halves — no stale half-on state where
  // autostatus off still views because autoview was left on.
  s.autostatus = s.autoview = s.autolike = a === 'on';
  const mode = ['content', 'random', 'fixed'].includes(s.statusReactMode)
    ? s.statusReactMode : 'content';
  return R(`${a === 'on' ? '👁️' : '⚪'} Auto-status ${a} — view + react ` +
    `(${mode} emoji). Check: .autostatus status`,
    { buttons: [`.autostatus ${a === 'on' ? 'off' : 'on'}`, '.autostatus status'],
      exactButtons: true });
}, { ownerOnly: true, usage: '.autostatus on|off|status' });
cmd('antivv', 'group', 'Anti view-once on/off (same guard as .antiviewonce)', ctx =>
  toggle(ctx, gset(ctx), 'antiviewonce', 'Anti view-once'),
  { groupOnly: true, adminOnly: true, usage: '.antivv on|off' });

// ── Group ────────────────────────────────────────────────────────────────
export function buildVcf(participants = [], groupName = 'Peace-xmd group') {
  const esc = s => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;')
    .replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
  const cards = [];
  for (const p of participants) {
    const jid = p.phoneNumber || p.id || '';
    if (!String(jid).endsWith('@s.whatsapp.net')) continue; // LID-only: no number to export
    const digits = String(jid).split('@')[0].replace(/\D/g, '');
    if (digits.length < 7) continue;
    cards.push(['BEGIN:VCARD', 'VERSION:3.0',
      `FN:${esc(p.name || p.notify || `+${digits}`)}`,
      `TEL;TYPE=CELL:+${digits}`,
      `item1.TEL;waid=${digits}:+${digits}`, 'item1.X-ABLabel:Mobile',
      `ORG:${esc(groupName)}`, 'END:VCARD'].join('\r\n'));
  }
  return { vcf: cards.join('\r\n') + (cards.length ? '\r\n' : ''), count: cards.length };
}
cmd('vcf', 'group', 'Export group members as a .vcf contacts file', () =>
  R('', { action: act('vcfExport') }), { groupOnly: true, adminOnly: true });
cmd('resetlink', 'group', 'Revoke + reset the group invite link', () =>
  R('♻️ Invite link reset — old link is dead. New one: .grouplink',
    { action: act('groupRevoke') }),
  { groupOnly: true, adminOnly: true });
cmd('tag', 'group', 'Tag a member with a message', ctx => {
  if (!ctx.mentions.length) return R('🏷️ Who gets tagged? ' +
    'Usage: .tag @user <message>\n' +
    '• mention them, reply to their message with .tag <message>, ' +
    'or .tag 2348012345678 <message> by number');
  const text = ctx.arg.replace(/@\d+/g, '').trim();
  return R(`🏷️ ${ctx.mentions.map(m => '@' + m.split('@')[0]).join(' ')}${text ? ` — ${text}` : ''}`,
    { mentions: ctx.mentions });
}, { groupOnly: true, usage: '.tag @user <message>' });
cmd('getpp', 'tools', 'Profile picture of a user (or .getpp group)', ctx => {
  const target = (ctx.args[0] || '').toLowerCase() === 'group' && ctx.isGroup
    ? ctx.chat : (ctx.mentions[0] || ctx.from);
  return R('', { action: act('getpp', { target }) });
}, { usage: '.getpp [@user|group]' });
cmd('setpp', 'owner', 'Set bot profile pic from replied image (.setpp group = group pic)', ctx => {
  const sub = (ctx.args[0] || '').toLowerCase();
  if (ctx.args.length > 1 || (sub && sub !== 'group'))
    return R(`⚠️ Unknown option "${ctx.arg.slice(0, 40)}" — nothing changed. Usage: .setpp [group] (reply to image)`);
  return R('🖼️ Profile picture updating…',
    { action: act('setpp', { scope: sub === 'group' ? 'group' : 'bot' }) });
},
  { ownerOnly: true, usage: '.setpp [group] (reply to image)' });

// ── Fun ──────────────────────────────────────────────────────────────────
cmd('eightball', 'fun', 'Magic 8-ball (full 20 answers)', ctx => ctx.arg
  ? R(`🎱 *${ctx.arg}*\n${drawFromPool(ctx.peace, `8ball:${ctx.chat}`, EIGHTBALL_BANK)}`)
  : R('Usage: .eightball <question>'), { usage: '.eightball <question>' });
const INSULTS = ['your brain has more lag than village network on a rainy day.',
  'even your shadow avoids walking with you in public.',
  'you are the human version of a loading screen that never finishes.',
  'your Wi-Fi has more bars than your life has direction.',
  'if brains were data, you would still be on free browsing.',
  'you bring the whole group joy — the moment you go offline.',
  'your comeback speed is measured in business days.',
  'even autocorrect has filed a restraining order against you.'];
cmd('insult', 'fun', 'Insult someone (playful)', ctx =>
  R(`💀 ${who(ctx)} ${pick(ctx, INSULTS)}`, { mentions: ctx.mentions }),
  { usage: '.insult @user' });

// ── Makers / media transforms (adapter ffmpeg) ───────────────────────────
cmd('take', 'makers', 'Steal replied sticker/image as your sticker', () =>
  R('', { action: act('sticker') }), { usage: '.take (reply to sticker/image)' });
cmd('simage', 'makers', 'Sticker → image (reply to sticker)', () =>
  R('', { action: act('toimg') }), { usage: '.simage (reply to sticker)' });
cmd('gif', 'makers', 'Replied video/sticker → GIF', () =>
  R('', { action: act('toGif') }), { usage: '.gif (reply to video/sticker)' });
cmd('imgblur', 'makers', 'Blur a replied image', () =>
  R('', { action: act('imgEffect', { effect: 'blur' }) }),
  { usage: '.imgblur (reply to image)' });
cmd('wasted', 'makers', 'WASTED effect on a replied image', () =>
  R('', { action: act('imgEffect', { effect: 'wasted' }) }),
  { usage: '.wasted (reply to image)' });
cmd('removebg', 'makers', 'Remove image background (owner remove.bg key)', () =>
  R('', { action: act('removebg') }), { usage: '.removebg (reply to image)' });
const TEXT_STYLES = ['logo', 'quote', 'meme', 'attp'];
cmd('textmaker', 'makers', 'Text image: .textmaker [logo|quote|meme|attp] <text>',
  guarded(async ctx => {
    const [first, ...rest] = ctx.args;
    const style = TEXT_STYLES.includes((first || '').toLowerCase())
      ? first.toLowerCase() : 'logo';
    const text = style === (first || '').toLowerCase() ? rest.join(' ') : ctx.arg;
    if (!text) return R('Usage: .textmaker [logo|quote|meme|attp] <text>');
    const buf = await ctx.peace.maker(text, style);
    return { text: '', buttons: [],
      media: { type: 'image', buffer: buf, caption: `🎨 ${text}` } };
  }), { usage: '.textmaker [style] <text>' });
cmd('emojimix', 'makers', 'Mix two emojis (Google Emoji Kitchen)', guarded(async ctx => {
  const parts = [...new Intl.Segmenter('en', { granularity: 'grapheme' })
    .segment(ctx.arg.replace(/\s+/g, ''))].map(s => s.segment)
    .filter(s => /\p{Extended_Pictographic}/u.test(s));
  if (parts.length < 2) return R('Usage: .emojimix 😀😎');
  const url = `https://emojik.vercel.app/s/${encodeURIComponent(parts[0])}` +
    `_${encodeURIComponent(parts[1])}?size=256`;
  const res = await ctx.peace.fetch(url, { method: 'HEAD',
    signal: AbortSignal.timeout(15000) });
  if (!res.ok)
    return R(`😶 No Emoji Kitchen mix for ${parts[0]} + ${parts[1]}. Try 😀😎 or 🥑😍`);
  return media('image', url, `${parts[0]} + ${parts[1]}`);
}), { usage: '.emojimix 😀😎' });
cmd('stickertelegram', 'makers', 'Telegram sticker pack → sticker (owner bot token)', ctx => {
  const m = ctx.arg.match(/addstickers\/([A-Za-z0-9_]{3,})/)
    || ctx.arg.match(/^([A-Za-z0-9_]{3,})/);
  if (!m) return R('✈️ *Telegram sticker* — send a pack name or a ' +
    't.me/addstickers link, plus an optional index:\n' +
    '`.stickertelegram <pack name>` · `.stickertelegram t.me/addstickers/<pack> 2`\n' +
    'No pack handy? Galaxy packs and your own pack are one tap away.',
    { buttons: ['.stickerpack', '.stickermaker Peace'], exactButtons: true });
  const index = Math.max(0, parseInt(ctx.args.find(a => /^\d+$/.test(a))) || 0);
  return R('', { action: act('telegramSticker', { pack: m[1], index }) });
}, { usage: '.stickertelegram <pack> [index]' });

// ── Search / downloaders / tools ─────────────────────────────────────────
cmd('img', 'search', 'Image search (Openverse)', guarded(async ctx => {
  if (!ctx.arg) return R('Usage: .img <query>');
  const j = await getJSON(ctx,
    `https://api.openverse.org/v1/images/?q=${encodeURIComponent(ctx.arg)}&page_size=5&license_type=all`);
  const results = (j.results || []).filter(r => r.url);
  if (!results.length) return R(`🖼️ No image found for *${ctx.arg}*.`);
  const img = results[Math.floor(ctx.peace.rng() * results.length)];
  return media('image', img.url, `🖼️ ${img.title || ctx.arg}`);
}), { usage: '.img <query>' });
cmd('apk', 'downloaders', 'Search + download an Android APK (Aptoide)', guarded(async ctx => {
  if (!ctx.arg) return R('Usage: .apk <app name>');
  const j = await getJSON(ctx,
    `https://ws75.aptoide.com/api/7/apps/search/query=${encodeURIComponent(ctx.arg)}/limit=1`);
  const app = j.datalist?.list?.[0];
  const file = app?.file;
  if (!app || !file?.path) return R(`📦 No APK found for *${ctx.arg}*.`);
  const mb = (file.filesize || 0) / 1048576;
  const head = `📦 *${app.name}* v${file.vername || '?'} · ${mb.toFixed(1)}MB` +
    (app.package ? `\n${app.package}` : '');
  if (mb > 95) // WhatsApp document ceiling — link instead of a doomed upload
    return R(`${head}\nToo big to send here — direct APK:\n${file.path}`);
  return media('document', file.path, head,
    { mimetype: 'application/vnd.android.package-archive',
      fileName: `${app.name.replace(/[^\w.-]+/g, '_')}.apk` });
}), { usage: '.apk <app name>' });
cmd('fbdl', 'downloaders', 'Download a Facebook video', guarded(async ctx => {
  if (!/^https?:\/\//.test(ctx.arg)) return R('Usage: .fbdl <facebook link>');
  const got = await ctx.peace.downloader(ctx.arg, 'video');
  return media('video', got.url, `⬇️ *${got.title}*`);
}), { usage: '.fbdl <link>' });
cmd('forward', 'tools', 'Forward replied message here or to @user', ctx =>
  R('', { action: act('forwardQuoted', { target: ctx.mentions[0] || ctx.chat }) }),
  { usage: '.forward [@user] (reply to a message)' });
cmd('url', 'tools', 'Upload replied media, get a public URL (catbox)', () =>
  R('', { action: act('uploadUrl') }), { usage: '.url (reply to media)' });
cmd('tempmail', 'tools', 'Disposable inbox: .tempmail / .tempmail inbox', guarded(async ctx => {
  // servercap13: tempmail boxes prune stale/corrupt, cap newest
  // 1000 senders so distinct-sender growth cannot bloat db.
  if (!ctx.peace.db.tempmail || typeof ctx.peace.db.tempmail !== 'object'
    || Array.isArray(ctx.peace.db.tempmail)) ctx.peace.db.tempmail = {};
  {
    const now = Date.now();
    const keep = Object.entries(ctx.peace.db.tempmail)
      .filter(([k, v]) => k.length <= 128 && v && typeof v === 'object'
        && typeof v.address === 'string' && v.address.length <= 128
        && typeof v.sid === 'string' && v.sid.length <= 512
        && Number.isFinite(v.at) && now - v.at < 30 * 86400e3)
      .sort((a, b) => b[1].at - a[1].at).slice(0, 1000);
    ctx.peace.db.tempmail = Object.fromEntries(keep);
  }
  const store = ctx.peace.db.tempmail;
  const sub = (ctx.args[0] || '').toLowerCase();
  if (sub === 'inbox' || sub === 'check') {
    const box = store[ctx.from];
    if (!box) return R('📭 No temp inbox yet — .tempmail first.');
    const j = await getJSON(ctx,
      `https://api.guerrillamail.com/ajax.php?f=check_email&seq=0&sid_token=${encodeURIComponent(box.sid)}`);
    const list = (Array.isArray(j.list) ? j.list.slice(0, 100) : []).filter(m => m && !/no-reply@guerrillamail/i.test(String(m.mail_from || '').slice(0, 128)));
    if (!list.length) return R(`📭 *${box.address}* — inbox empty. Check again: .tempmail inbox`);
    return R(`📬 *${box.address}* (${list.length})\n` + list.slice(0, 5).map(m =>
      `• ${String(m.mail_from || '').slice(0, 80)}\n  ${String(m.mail_subject || '(no subject)').slice(0, 120)}\n  ${String(m.mail_excerpt || '').slice(0, 120)}`).join('\n'));
  }
  const j = await getJSON(ctx,
    'https://api.guerrillamail.com/ajax.php?f=get_email_address&ip=127.0.0.1&agent=Peace-xmd');
  if (!j.email_addr || !j.sid_token) throw new Error('temp mail source unavailable');
  store[ctx.from] = { address: String(j.email_addr).slice(0, 128), sid: String(j.sid_token).slice(0, 512), at: Date.now() };
  return R(`📧 Your temp inbox: *${j.email_addr}*\nRead mail: .tempmail inbox · New address: .tempmail`);
}), { usage: '.tempmail [inbox]' });

export const XMDALL_COMMANDS = C;
