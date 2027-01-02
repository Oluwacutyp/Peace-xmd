// XMD all-repos gap wave 2 — next mined names by repo frequency that
// Peace-xmd did not have (flirt, sudo, dltiktok, gitstalk, autoreply, …).
// Reimplemented from scratch on Peace's existing machinery: antilink /
// antibadword / antiviewonce group guards (engine.js), keyword filters
// (xmdgaps cfilter), yt-dlp downloader, ffmpeg sticker/maker actions
// (whatsapp.js), aiChat (feegaps), update.js, pairing.js, sudo list.
// Category words (group/misc/staff/reactions/extrafun/ownersetting/
// mainmenu) are menu labels in the mined repos, not commands — skipped.
// No stubs: key-gated AI says so honestly when unconfigured.
import { warnLimitOf, filterMap, setFilter, FILTER_MAX, FILTER_KW_MAX } from './defence.js';
import { jidList } from './settings.js';
import fs from 'node:fs';
import { publicUrlGuard } from './smdpack.js';
import { aiDownText, scrubEnvLeak, friendlyError } from './replyquality.js';
import { aiChat } from './feegaps.js';
import { checkForUpdate, updateMessage } from './update.js';
import { normalizePhone, pairingInstructions, sessionStatus } from './pairing.js';
import { readBoundedJson, readBoundedText } from './mediaguard.js';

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
  if (res.status === 404) throw new Error('not found');
  if (!res.ok) throw new Error(`source returned ${res.status}`);
  return readBoundedJson(res, 2 * 1024 * 1024);
}
const media = (type, url, caption, extra = {}) =>
  R(caption || '', { media: { type, url, caption, ...extra } });
const act = (type, extra = {}) => ({ type, ...extra });
const pick = (ctx, arr) => arr[Math.floor(ctx.peace.rng() * arr.length)];
const who = ctx => ctx.mentions[0] ? '@' + ctx.mentions[0].split('@')[0]
  : (ctx.arg.replace(/@\d+/g, '').trim() || ctx.name || 'you');
const toggle = (ctx, store, key, label, emoji = '🛡️', name = key) => {
  const cur = !!store[key];
  const on = (ctx.args[0] || '').toLowerCase();
  const doors = [`.${name} ${cur ? 'off' : 'on'}`, `.${name} status`];
  if (ctx.args.length > 1 || (on && !['on', 'off', 'status'].includes(on)))
    return R(`${label} is ${cur ? 'on' : 'off'} — nothing changed. Use .${name} on, .${name} off or .${name} status.`,
      { buttons: doors, exactButtons: true });
  if (!on || on === 'status')
    return R(`${label}: ${cur ? 'on' : 'off'} — nothing changed.`,
      { buttons: [doors[0], '.gcsettings'], exactButtons: true });
  store[key] = on === 'on';
  return R(`${on === 'on' ? emoji : '⚪'} ${label} ${on}.`,
    { buttons: [`.${name} ${on === 'on' ? 'off' : 'on'}`, `.${name} status`],
      exactButtons: true });
};
const dl = (name, label, kind = 'video', mediaType = 'video') =>
  guarded(async ctx => {
    if (!/^https?:\/\//.test(ctx.arg)) return R(`Usage: .${name} <${label} link>`);
    const got = await ctx.peace.downloader(ctx.arg, kind);
    return media(mediaType, got.url,
      `⬇️ *${got.title}*${got.duration ? ` · ${got.duration}` : ''}`);
  });

// ── Fun (varied content, mention-aware) ──────────────────────────────────
const FLIRT = [
  'are you a magician? Because whenever you appear, everyone else disappears.',
  'your smile must be a black hole — nothing escapes it, least of all me.',
  'are you made of copper and tellurium? Because you are Cu-Te.',
  'if beauty were time, you would be eternity.',
  'do you have a name, or can I call you mine?',
  'are you a camera? Every time I look at you, I smile.',
  'your hand looks heavy — let me hold it for you.',
  'are you French? Because Eiffel for you.',
  'if kisses were snowflakes, I would send you a blizzard.',
  'you must be tired from running through my mind all day.',
  'are you a parking ticket? You have fine written all over you.',
  'is your aura always this loud, or is it just when I am around?'];
cmd('flirt', 'fun', 'Flirt with someone', ctx =>
  R(`😘 ${who(ctx)}, ${pick(ctx, FLIRT)}`, { mentions: ctx.mentions }),
  { usage: '.flirt @user' });
const SIMP = [
  'would cross an ocean of unread messages just to be left on read by you.',
  'has your name as their password, wallpaper, and personality.',
  'would sell their last data bundle to reply to your status.',
  'practises your name in the mirror like it is a prayer.',
  'would fight the whole group chat for your honour, unprompted.',
  'keeps your voice notes like they are family heirlooms.',
  'would queue in the rain just to hold your umbrella.',
  'has already planned the wedding; you just have not been informed.'];
cmd('simp', 'fun', 'Simp meter for someone', ctx => {
  const pct = Math.floor(ctx.peace.rng() * 101);
  return R(`🥺 ${who(ctx)} is *${pct}% simp* — ${pick(ctx, SIMP)}`,
    { mentions: ctx.mentions });
}, { usage: '.simp @user' });
const STUPID = [
  'could get lost in a one-room apartment with the lights on.',
  'once tried to drown a fish.',
  'thinks a quarterback is a refund.',
  'would fail a blood test by studying for it.',
  'argues with the GPS and still loses.',
  'puts the phone on airplane mode and throws it to see if it flies.',
  'needs a manual to operate a spoon.',
  'is the reason shampoo bottles have instructions.'];
cmd('stupid', 'fun', 'Stupid meter for someone (playful)', ctx => {
  const pct = Math.floor(ctx.peace.rng() * 101);
  return R(`🤪 ${who(ctx)} is *${pct}% stupid* — ${pick(ctx, STUPID)}`,
    { mentions: ctx.mentions });
}, { usage: '.stupid @user' });
const GOODNIGHT = [
  'may your dreams be soft and your alarm merciful. 🌙',
  'sleep well — tomorrow owes you a good day. ✨',
  'close your eyes; the stars are on night duty now. ⭐',
  'rest now, champion. Even heroes recharge. 🔋',
  'may your pillow be cool on both sides tonight. 🛏️',
  'dream big, snore small. See you at sunrise. 🌅',
  'the moon called — it is keeping watch so you can sleep. 🌕',
  'goodnight, and may your worries clock out before you do. 💤'];
cmd('goodnight', 'fun', 'Wish someone goodnight', ctx =>
  R(`🌙 Goodnight ${who(ctx)} — ${pick(ctx, GOODNIGHT)}`,
    { mentions: ctx.mentions }), { usage: '.goodnight [@user]' });
const ROSEDAY = [
  'a rose for you — every petal is a reason you matter. 🌹',
  'roses are red, violets are blue, this whole garden envies you. 🌹',
  'one rose, a thousand feelings, zero chill. 🌹',
  'you are the rose; everyone else is just the garden. 🌹',
  'sending you a rose that never wilts — unlike my courage to say this. 🌹',
  'if roses could talk, this one would say your name first. 🌹'];
cmd('roseday', 'fun', 'Rose Day greeting for someone', ctx =>
  R(`🌹 ${who(ctx)}, ${pick(ctx, ROSEDAY)}`, { mentions: ctx.mentions }),
  { usage: '.roseday @user' });
const SHAYARI = [
  'Teri muskurahat se roshan hai meri har subah,\nTu jo mile to lagta hai khuda bhi qareeb hai.',
  'Chand ko dekha to teri yaad aayi,\nHar sitara jaise teri baat sunayi.',
  'Mohabbat mein nahi hai farq jeene aur marne ka,\nUsi ko dekh kar jeete hain jis kaafir pe dam nikle.',
  'Dil ki gali mein tera naam likha hai,\nHar dhadkan ne tera paighaam likha hai.',
  'Tum aaye to laga jaise bahar aayi ho,\nWarna ye zindagi to bas guzar rahi thi.',
  'Aankhon mein teri tasveer basi hai,\nHar khwab mein teri hi hansi hai.',
  'Ishq ne hum ko nikamma kar diya,\nWarna hum bhi aadmi the kaam ke.',
  'Teri ek jhalak se dil ko qaraar aaya,\nBarson ka bhatka hua musafir ghar aaya.'];
cmd('shayari', 'fun', 'Romantic shayari couplet', ctx =>
  ctx.arg && !ctx.mentions[0]
    ? R(`⚠️ Unknown option "${ctx.arg.slice(0, 40)}" — nothing shown. Usage: .shayari [@user]`)
    : R(`🌹 *Shayari*${ctx.mentions[0] ? ` for ${who(ctx)}` : ''}\n${pick(ctx, SHAYARI)}`,
      { mentions: ctx.mentions }), { usage: '.shayari [@user]' });

// ── Fancy text (real unicode styles) ─────────────────────────────────────
const range = (s, upper, lower, digit) => [...s].map(c => {
  if (/[A-Z]/.test(c) && upper) return String.fromCodePoint(upper + c.charCodeAt(0) - 65);
  if (/[a-z]/.test(c) && lower) return String.fromCodePoint(lower + c.charCodeAt(0) - 97);
  if (/[0-9]/.test(c) && digit) return String.fromCodePoint(digit + c.charCodeAt(0) - 48);
  return c;
}).join('');
const SMALLCAPS = { a: 'ᴀ', b: 'ʙ', c: 'ᴄ', d: 'ᴅ', e: 'ᴇ', f: 'ꜰ', g: 'ɢ', h: 'ʜ',
  i: 'ɪ', j: 'ᴊ', k: 'ᴋ', l: 'ʟ', m: 'ᴍ', n: 'ɴ', o: 'ᴏ', p: 'ᴘ', q: 'ǫ', r: 'ʀ',
  s: 'ꜱ', t: 'ᴛ', u: 'ᴜ', v: 'ᴠ', w: 'ᴡ', x: 'x', y: 'ʏ', z: 'ᴢ' };
const UPSIDE = { a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ',
  i: 'ᴉ', j: 'ɾ', k: 'ʞ', l: 'l', m: 'ɯ', n: 'u', o: 'o', p: 'd', q: 'b', r: 'ɹ',
  s: 's', t: 'ʇ', u: 'n', v: 'ʌ', w: 'ʍ', x: 'x', y: 'ʎ', z: 'z', '?': '¿', '!': '¡' };
export function fancyText(text) {
  const s = String(text);
  const dbl = [...s].map(c => ({ C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ',
    Z: 'ℤ' })[c] || range(c, 0x1D538, 0x1D552, 0x1D7D8)).join('');
  const circled = [...s].map(c => c === '0' ? '⓪'
    : range(c, 0x24B6, 0x24D0, 0x2460 - 1)).join('');
  return [
    ['bold', range(s, 0x1D400, 0x1D41A, 0x1D7CE)],
    ['italic', [...s].map(c => c === 'h' ? 'ℎ' : range(c, 0x1D434, 0x1D44E, 0)).join('')],
    ['bolditalic', range(s, 0x1D468, 0x1D482, 0)],
    ['sans', range(s, 0x1D5A0, 0x1D5BA, 0x1D7E2)],
    ['sansbold', range(s, 0x1D5D4, 0x1D5EE, 0x1D7EC)],
    ['mono', range(s, 0x1D670, 0x1D68A, 0x1D7F6)],
    ['double', dbl],
    ['circled', circled],
    ['fullwidth', range(s, 0xFF21, 0xFF41, 0xFF10)],
    ['smallcaps', [...s.toLowerCase()].map(c => SMALLCAPS[c] || c).join('')],
    ['upsidedown', [...s.toLowerCase()].reverse()
      .map(c => UPSIDE[c] || c).join('')],
    ['strikethrough', [...s].map(c => c + '̶').join('')],
    ['underline', [...s].map(c => c + '̲').join('')],
    ['vaporwave', [...range(s, 0xFF21, 0xFF41, 0xFF10)].join(' ')],
  ];
}
cmd('fancytext', 'makers', 'Fancy unicode text in 14 styles', ctx => {
  if (!ctx.arg) return R('Usage: .fancytext <text>');
  const styles = fancyText(ctx.arg.slice(0, 100));
  return R('✨ *Fancy text*\n' + styles.map(([n, v]) => `${n}: ${v}`).join('\n'));
}, { usage: '.fancytext <text>' });

// ── Sudo / pairing / update (owner) ──────────────────────────────────────
cmd('sudo', 'owner', 'Sudo list, or .sudo @user / .sudo del @user (true owner)', ctx => {
  const list = (ctx.peace.db.sudo = jidList(ctx.peace.db.sudo));
  const sub = (ctx.args[0] || '').toLowerCase();
  const target = ctx.mentions[0]
    || (ctx.args.find(a => /^\d{8,15}$/.test(a.replace(/\D/g, '')))
      ? ctx.args.find(a => /^\d{8,15}$/.test(a.replace(/\D/g, '')))
        .replace(/\D/g, '') + '@s.whatsapp.net' : null);
  if (sub === 'del' || sub === 'remove') {
    if (!ctx.isTrueOwner) return R('True owner only.');
    if (!target) return R('Usage: .sudo del @user');
    ctx.peace.db.sudo = list.filter(x => x !== target);
    return R(`⚪ @${target.split('@')[0]} sudo removed.`, { mentions: [target] });
  }
  if (target) {
    if (!ctx.isTrueOwner) return R('True owner only.');
    if (!list.includes(target)) list.push(target);
    return R(`🥷 @${target.split('@')[0]} is now sudo (owner-level commands).`,
      { mentions: [target] });
  }
  return R(list.length
    ? `🥷 *Sudo* (${list.length})\n${list.map(x => '@' + x.split('@')[0]).join('\n')}\nAdd: .sudo @user · Remove: .sudo del @user`
    : '🥷 No sudo users. Add: .sudo @user', { mentions: list });
}, { ownerOnly: true, usage: '.sudo [@user|del @user]' });
cmd('getpair', 'owner', 'Pairing info: session state + how to pair', ctx => {
  const st = sessionStatus(process.env.PEACE_CREDS || '.creds');
  const head = st.paired
    ? `📲 Paired${st.me ? ` as +${String(st.me).split('@')[0].split(':')[0]}` : ''}` +
      `${st.registered ? ' (registered)' : ''}.`
    : `📲 Not paired yet (${st.reason}).`;
  const number = ctx.args[0] ? normalizePhone(ctx.args[0]) : null;
  if (ctx.args[0] && !number)
    return R(`${head}\nUsage: .getpair <number with country code, e.g. 2348xxxxxxxxx>`);
  return R(number
    ? `${head}\n\n${pairingInstructions(number, null)}\nStart with PEACE_PAIRING=${number} — the code prints in the logs.`
    : `${head}\nPair a number: .getpair <2348xxxxxxxxx> for steps, or set PEACE_PAIRING and restart.`);
}, { ownerOnly: true, usage: '.getpair [number]' });
cmd('checkupdate', 'owner', 'Check for a newer Peace-xmd release', guarded(async ctx => {
  const version = JSON.parse(fs.readFileSync(
    new URL('../package.json', import.meta.url), 'utf8')).version;
  const info = await checkForUpdate(version, ctx.peace.fetch);
  if (!info.latest)
    return R(`⬆️ Running v${version}. Could not reach GitHub to check — try again later.`);
  return R(info.updateAvailable ? updateMessage(info)
    : `✅ Peace-xmd v${version} is up to date (latest v${info.latest}).`);
}), { ownerOnly: true });

// ── Automation: autoreply / autosticker / statussaver ────────────────────
cmd('autoreply', 'tools',
  'Keyword auto-reply: on|off|list|del <kw>|<kw> => <reply>', ctx => {
    const s = settings(ctx);
    const chatMap = filterMap(ctx.peace.db, 'chat', ctx.chat);
    const sub = (ctx.args[0] || '').toLowerCase();
    const canEdit = !ctx.isGroup || ctx.isAdmin || ctx.isOwner;
    if (sub === 'on' || sub === 'off') {
      if (ctx.args.length > 1) return R('Usage: .autoreply on|off — nothing changed.');
      if (!ctx.isOwner) return R('Owner only — .autoreply <keyword> => <reply> sets a trigger here.');
      s.autoreply = sub === 'on';
      return R(`${sub === 'on' ? '💬' : '⚪'} Auto-reply ${sub}` +
        `${sub === 'off' ? ' — keyword triggers (.cfilter/.autoreply) paused everywhere' : ''}.`);
    }
    if (sub === 'list' && ctx.args.length > 1) return R('Usage: .autoreply list — nothing changed.');
    if (sub === 'list' || !ctx.arg) {
      const rows = [...Object.entries(chatMap).map(([k, v]) => `here: "${k}" → ${v.slice(0, 60)}`),
        ...Object.keys(filterMap(ctx.peace.db, 'group')).map(k => `all groups: "${k}"`),
        ...Object.keys(filterMap(ctx.peace.db, 'dm')).map(k => `all DMs: "${k}"`)];
      return R(`💬 *Auto-reply* (${s.autoreply === false ? 'off' : 'on'})\n` +
        (rows.length ? rows.join('\n') : 'No triggers yet.') +
        '\nSet: .autoreply hi => hello · Delete: .autoreply del hi · Toggle: .autoreply on|off (owner)');
    }
    if (sub === 'del' || sub === 'delete') {
      if (!canEdit) return R('Admins only in groups.');
      const kw = ctx.args.slice(1).join(' ').toLowerCase();
      if (!kw || !Object.hasOwn(chatMap, kw)) return R(`No trigger "${kw.slice(0, 60)}" here. .autoreply list`);
      delete chatMap[kw];
      return R(`🗑️ Auto-reply trigger "${kw.slice(0, 60)}" deleted.`);
    }
    const m = ctx.arg.match(/^(.+?)\s*=>\s*(.+)$/s);
    if (!m) return R('Usage: .autoreply <keyword> => <reply> · .autoreply list|del <kw>|on|off');
    if (!canEdit) return R('Admins only in groups.');
    const kw = m[1].trim().toLowerCase();
    const gate = setFilter(chatMap, kw, m[2].trim());
    if (gate === 'too-long')
      return R(`⚠️ Keyword too long (max ${FILTER_KW_MAX}) — nothing set.`);
    if (gate === 'full')
      return R(`⚠️ Trigger limit reached (${FILTER_MAX} here) — delete one first (.autoreply list). Nothing set.`);
    if (gate !== 'ok') return R('⚠️ That keyword is reserved — nothing set.');
    if (s.autoreply === false)
      return R(`🔑 Trigger "${kw}" saved, but auto-reply is OFF — owner: .autoreply on`);
    return R(`🔑 Auto-reply set: "${kw}" → "${chatMap[kw].slice(0, 80)}"`);
  }, { usage: '.autoreply <kw> => <reply>|list|del <kw>|on|off' });
cmd('autosticker', 'tools', 'Auto-sticker incoming images on/off', ctx => {
  const on = (ctx.args[0] || '').toLowerCase();
  if (ctx.args.length > 1) return R('Usage: .autosticker on|off — nothing changed.');
  if (ctx.isGroup) {
    if (!ctx.isAdmin && !ctx.isOwner) return R('Admins only in groups.');
    const g = gset(ctx);
    if (!['on', 'off'].includes(on))
      return R(`Usage: .autosticker on|off (this group: ${g.autosticker ? 'on' : 'off'})`);
    g.autosticker = on === 'on';
    return R(`${on === 'on' ? '🖼️' : '⚪'} Auto-sticker ${on} in this group — incoming images become stickers.`);
  }
  if (!ctx.isOwner) return R('Owner only in DMs.');
  const s = settings(ctx);
  if (!['on', 'off'].includes(on))
    return R(`Usage: .autosticker on|off (DMs: ${s.autosticker ? 'on' : 'off'})`);
  s.autosticker = on === 'on';
  return R(`${on === 'on' ? '🖼️' : '⚪'} Auto-sticker ${on} in DMs — incoming images become stickers.`);
}, { usage: '.autosticker on|off' });
cmd('statussaver', 'owner', 'Save incoming status media to owner DM on/off', ctx => {
  const on = (ctx.args[0] || '').toLowerCase();
  if (ctx.args.length > 1) return R('Usage: .statussaver on|off — nothing changed.');
  const s = settings(ctx);
  if (!['on', 'off'].includes(on))
    return R(`Usage: .statussaver on|off (now: ${s.statussaver ? 'on' : 'off'})\n` +
      'When on, status images/videos/audio are forwarded to the owner DM as they arrive.');
  s.statussaver = on === 'on';
  return R(`${on === 'on' ? '💾' : '⚪'} Status saver ${on}` +
    `${on === 'on' ? ' — new statuses land in the owner DM' : ''}.`);
}, { ownerOnly: true, usage: '.statussaver on|off' });

// ── Group guards / lock / mention ────────────────────────────────────────
cmd('antionce', 'group', 'Anti view-once on/off (same guard as .antiviewonce)', ctx =>
  toggle(ctx, gset(ctx), 'antiviewonce', 'Anti view-once', '🛡️', 'antionce'),
  { groupOnly: true, adminOnly: true, usage: '.antionce on|off' });
cmd('antibad', 'group', 'Anti-badword on/off (same guard as .antibadword)', ctx =>
  toggle(ctx, gset(ctx), 'antibadword', 'Anti-badword', '🛡️', 'antibad'),
  { groupOnly: true, adminOnly: true, usage: '.antibad on|off' });
cmd('deletelinks', 'group', 'Silently delete links on/off (antilink, no warning)', ctx => {
  const on = (ctx.args[0] || '').toLowerCase();
  const g = gset(ctx);
  if (ctx.args.length > 1 || (on && !['on', 'off', 'status'].includes(on)))
    return R(`🛡️ .deletelinks is ${g.deletelinks ? 'on' : 'off'} — nothing changed. Use .deletelinks on, .deletelinks off or .deletelinks status.`,
      { buttons: [`.deletelinks ${g.deletelinks ? 'off' : 'on'}`, '.antilink'], exactButtons: true });
  if (!on || on === 'status')
    return R(`🛡️ .deletelinks: ${g.deletelinks ? 'on' : 'off'} — nothing changed.`,
      { buttons: [`.deletelinks ${g.deletelinks ? 'off' : 'on'}`, '.antilink'], exactButtons: true });
  if (!['on', 'off'].includes(on))
    return R(`Usage: .deletelinks on|off (now: ${g.deletelinks ? 'on' : 'off'})`);
  g.deletelinks = on === 'on';
  if (g.deletelinks) g.antilink = true;
  return R(on === 'on'
    ? '🛡️ Delete-links on — links are removed silently (anti-link armed).'
    : '⚪ Delete-links off — anti-link warning mode stays as set (.antilink).');
}, { groupOnly: true, adminOnly: true, usage: '.deletelinks on|off' });
cmd('antilinkkick', 'group', 'Anti-link with warn→kick on/off', ctx => {
  const on = (ctx.args[0] || '').toLowerCase();
  const g = gset(ctx);
  if (ctx.args.length > 1 || (on && !['on', 'off', 'status'].includes(on)))
    return R(`🛡️ .antilinkkick is ${g.antilinkkick ? 'on' : 'off'} — nothing changed. Use .antilinkkick on, .antilinkkick off or .antilinkkick status.`,
      { buttons: [`.antilinkkick ${g.antilinkkick ? 'off' : 'on'}`, '.antilink'], exactButtons: true });
  if (!on || on === 'status')
    return R(`🛡️ .antilinkkick: ${g.antilinkkick ? 'on' : 'off'} — nothing changed.`,
      { buttons: [`.antilinkkick ${g.antilinkkick ? 'off' : 'on'}`, '.antilink'], exactButtons: true });
  if (!['on', 'off'].includes(on))
    return R(`Usage: .antilinkkick on|off (now: ${g.antilinkkick ? 'on' : 'off'}, kick at ${warnLimitOf(g)} warnings)`);
  g.antilinkkick = on === 'on';
  return R(on === 'on'
    ? `🛡️ Anti-link-kick on — link posters are warned, kicked at ${warnLimitOf(g)} warnings.`
    : '⚪ Anti-link-kick off.');
}, { groupOnly: true, adminOnly: true, usage: '.antilinkkick on|off' });
cmd('grouplock', 'group', 'Lock group: admins-only chat + locked info', () =>
  R('🔒 Group locked — only admins can send, info edits locked.',
    { actions: [act('groupSetting', { setting: 'announcement' }),
      act('groupSetting', { setting: 'locked' })],
      buttons: ['.groupunlock', '.gcsettings', '.groupinfo'], exactButtons: true }),
  { groupOnly: true, adminOnly: true });
cmd('groupunlock', 'group', 'Unlock group: everyone can send + edit info', () =>
  R('🔓 Group unlocked — everyone can send and edit info.',
    { actions: [act('groupSetting', { setting: 'not_announcement' }),
      act('groupSetting', { setting: 'unlocked' })],
      buttons: ['.grouplock', '.gcsettings', '.groupinfo'], exactButtons: true }),
  { groupOnly: true, adminOnly: true });
cmd('groupunmute', 'group', 'Unmute group (everyone can send)', () =>
  R('🔊 Group unmuted — everyone can send.',
    { action: act('groupSetting', { setting: 'not_announcement' }),
      buttons: ['.mute', '.gcsettings', '.groupinfo'], exactButtons: true }),
  { groupOnly: true, adminOnly: true });
cmd('mention', 'group', 'Mention a member, or .mention all <message>', ctx => {
  if ((ctx.args[0] || '').toLowerCase() === 'all') {
    if (!ctx.isAdmin && !ctx.isOwner) return R('Admins only for .mention all.');
    const text = ctx.arg.replace(/^all\b/i, '').trim();
    return R(`📣 ${text || 'Attention everyone!'}`, { action: act('tagall', { text }) });
  }
  if (!ctx.mentions.length) return R('Usage: .mention @user <message> · .mention all <message>');
  const text = ctx.arg.replace(/^@\S+\s*/, '').replace(/@\d+/g, '').trim();
  return R(`🔔 ${ctx.mentions.map(m => '@' + m.split('@')[0]).join(' ')}${text ? ` — ${text}` : ''}`,
    { mentions: ctx.mentions });
}, { groupOnly: true, usage: '.mention @user <message>' });
cmd('getjid', 'tools', 'JID of a user, this group, or yourself', ctx => {
  const sub = (ctx.args[0] || '').toLowerCase();
  if (sub && sub !== 'group' && !ctx.mentions[0])
    return R(`⚠️ Unknown option "${ctx.arg.slice(0, 40)}" — nothing shown. Usage: .getjid [@user|group]`);
  if (sub === 'group') {
    if (!ctx.isGroup) return R('Not in a group here.');
    return R(`🆔 Group JID: ${ctx.chat}`);
  }
  const target = ctx.mentions[0] || ctx.from;
  return R(`🆔 @${target.split('@')[0]} JID: ${target}`, { mentions: [target] });
}, { usage: '.getjid [@user|group]' });

// ── Makers: sticker variants ─────────────────────────────────────────────
cmd('stickermaker', 'makers', 'Text → sticker (or reply media → sticker)', ctx =>
  ctx.arg
    ? R('', { action: act('textSticker', { text: ctx.arg.slice(0, 120), style: 'attp' }) })
    : R('', { action: act('sticker') }),
  { usage: '.stickermaker <text> (or reply to media)' });
cmd('stickeralt', 'makers', 'Alt sticker: circle|full crop (reply to media)', ctx => {
  const variant = (ctx.args[0] || 'circle').toLowerCase();
  if (!['circle', 'full'].includes(variant))
    return R('Usage: .stickeralt circle|full (reply to image/video)');
  return R('', { action: act('stickerAlt', { variant }) });
}, { usage: '.stickeralt [circle|full] (reply to media)' });

// ── Search / AI / downloaders ────────────────────────────────────────────
cmd('gitstalk', 'search', 'GitHub user lookup', guarded(async ctx => {
  const name = (ctx.args[0] || '').replace(/^@/, '');
  if (!/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})$/.test(name))
    return R('Usage: .gitstalk <github username>');
  let u;
  try {
    u = await getJSON(ctx, `https://api.github.com/users/${name}`,
      { headers: { 'user-agent': 'Peace-xmd', accept: 'application/vnd.github+json' } });
  } catch (e) {
    if (e.message === 'not found') return R(`🐙 No GitHub user *${name}*.`);
    throw e;
  }
  const lines = [`🐙 *${u.name || u.login}* (@${u.login})`,
    u.bio ? u.bio.slice(0, 200) : null,
    `📦 ${u.public_repos} repos · 👥 ${u.followers} followers · ${u.following} following`,
    u.company ? `🏢 ${u.company}` : null,
    u.location ? `📍 ${u.location}` : null,
    u.blog ? `🔗 ${u.blog}` : null,
    `🗓️ Joined ${String(u.created_at || '').slice(0, 10)}`,
    u.html_url].filter(Boolean).join('\n');
  return u.avatar_url ? media('image', u.avatar_url, lines) : R(lines);
}), { usage: '.gitstalk <username>' });
cmd('aichat', 'ai', 'Chat with the AI brain', guarded(async ctx => {
  if (!ctx.arg) return R('Usage: .aichat <question>');
  const out = await aiChat(ctx.peace, ctx.arg);
  return R(out ? `🤖 ${out}`
    : aiDownText());
}), { usage: '.aichat <question>' });
cmd('dltiktok', 'downloaders', 'Download a TikTok video', dl('dltiktok', 'TikTok'),
  { usage: '.dltiktok <link>' });
cmd('igs', 'downloaders', 'Download Instagram post/reel/story', dl('igs', 'Instagram'),
  { usage: '.igs <link>' });
cmd('ytdl', 'downloaders', 'YouTube download: .ytdl <link|search> [audio]',
  guarded(async ctx => {
    const audio = /\baudio\b/i.test(ctx.arg);
    const target0 = ctx.arg.replace(/\baudio\b/i, '').trim();
    if (!target0) return R('Usage: .ytdl <youtube link or search> [audio]');
    const target = /^https?:\/\//.test(target0) ? target0 : `ytsearch1:${target0}`;
    const got = await ctx.peace.downloader(target, audio ? 'audio' : 'video');
    return media(audio ? 'audio' : 'video', got.url,
      `⬇️ *${got.title}*${got.duration ? ` · ${got.duration}` : ''}`);
  }), { usage: '.ytdl <link|search> [audio]' });
cmd('dlimg', 'downloaders', 'Download an image from a link', guarded(async ctx => {
  const guard = publicUrlGuard(ctx.arg);
  if (!guard.ok) return R(`🖼️ .dlimg <public image link> — ${guard.reason}. Example: .dlimg https://example.com/cat.jpg`);
  if (/\.(jpe?g|png|webp|gif)(\?.*)?$/i.test(ctx.arg))
    return media('image', ctx.arg, '🖼️ Downloaded image');
  const got = await ctx.peace.downloader(ctx.arg, 'video');
  return media('image', got.url, `🖼️ *${got.title}*`);
}), { usage: '.dlimg <link>' });

export const XMDALL2_COMMANDS = C;
