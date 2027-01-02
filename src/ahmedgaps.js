// ahmedgaps.js — gaps vs AHMED-XMD/AHMEDXMD (README-only comparator): its Islamic lane,
// named AI lanes, group admin extras, gitclone/capcut/aimusic, media+utility tools
// and owner presence toggles Peace did not have. Everything else AHMED lists
// (antilink, welcome, downloaders, sticker, vv, sudo, broadcast, define) Peace already covers.
import { aiChat } from './feegaps.js';
import { aiDownText, scrubEnvLeak, friendlyError } from './replyquality.js';
import { imagineReply } from './imagine.js';
import { packUser, setStickerExif } from './stickerpacks.js';
import { readBoundedJson, readBoundedText } from './mediaguard.js';

const R = (text, extra = {}) => ({ text, buttons: [], mentions: [], ...extra });
const cmd = (name, category, desc, run, opts = {}) => ({ name, aliases: [], category, desc, usage: `.${name}`, run, ownerOnly: !!opts.owner, groupOnly: !!opts.group, adminOnly: !!opts.admin });
const media = (type, url, caption) => R(caption || '', { media: { type, url, caption } });
const act = (text, type, extra = {}) => R(text, { action: { type, ...extra } });
const settings = (ctx) => (ctx.peace.db.settings ||= {});
const gset = (ctx) => ((ctx.peace.db.groups ||= {})[ctx.chat] ||= {});
// Group metadata arrives via ctx.meta (engine/whatsapp wiring).
// Rows may list one person twice (phone + LID): dedupe by phone
// form when present, else id; junk rows never count as members.
const participants = (ctx) => {
  const seen = new Map();
  for (const raw of (Array.isArray(ctx.meta?.participants)
      ? ctx.meta.participants.slice(0, 2048) : [])) {
    const p = typeof raw === 'string' ? { id: raw } : (raw || {});
    const id = String(p.phoneNumber || p.id || '');
    if (!/^\d{5,20}@(s\.whatsapp\.net|lid)$/.test(id)) continue;
    const prev = seen.get(id);
    if (prev) prev.admin = prev.admin || p.admin;
    else seen.set(id, { id, admin: p.admin || null });
  }
  return [...seen.values()];
};
const guarded = (label, fn) => async (ctx) => { try { return await fn(ctx); } catch (e) { return R(`${label} — ${friendlyError(e).replace(/^⚠️ /, '')}`); } };
async function getJSON(ctx, url) { const r = await ctx.peace.fetch(url); if (!r.ok) throw new Error(`HTTP ${r.status}`); return readBoundedJson(r, 2 * 1024 * 1024); }
const ai = async (ctx, prompt) => (await aiChat(ctx.peace, prompt)) || aiDownText();
const onOff = (ctx) => /^(on|1|yes|true)$/i.test((ctx.arg || '').trim()) ? true : /^(off|0|no|false)$/i.test((ctx.arg || '').trim()) ? false : null;
function toggleCmd(name, cat, desc, key, scope, label) {
  return cmd(name, cat, desc, (ctx) => {
    const store = scope === 'group' ? gset(ctx) : settings(ctx);
    const cur = store[key] === true; // junk 'off' is not ON
    const doors = [`.${name} ${cur ? 'off' : 'on'}`, `.${name} status`];
    if ((ctx.arg || '').trim().toLowerCase() === 'status') {
      const what = desc.replace(/\s*\.\w+.*$/, '').trim();
      return R(cur
        ? `🛡️ *${label}: *ON** — ${what.charAt(0).toLowerCase()}${what.slice(1)}.\nTurn it off and what it blocks walks back in.`
        : `⚪ *${label}: *OFF** — this door is exposed: nobody will ${what.charAt(0).toLowerCase()}${what.slice(1)}.\nTurn it on and the guard stands at the door.`,
        { buttons: [doors[0]], exactButtons: true });
    }
    const v = onOff(ctx);
    if (v === null) return R(`${label}: *${cur ? 'ON' : 'OFF'}* — nothing changed.\nUsage: .${name} on|off|status`,
      { buttons: doors, exactButtons: true });
    store[key] = v;
    return R(v ? `${label} turned *ON* — the guard stands from now.`
      : `${label} turned *OFF* — the guard steps down.`,
      { buttons: [`.${name} ${v ? 'off' : 'on'}`, `.${name} status`], exactButtons: true });
  }, scope === 'group' ? { group: true, admin: true } : { owner: true });
}
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const DOA = [
  ['before eating', 'Bismillah — in the name of Allah, with whose name nothing harms on earth or in heaven.'],
  ['after eating', 'Alhamdulillah — all praise is for Allah who fed us and gave us drink.'],
  ['leaving home', 'Bismillah, tawakkaltu ala Allah, la hawla wa la quwwata illa billah — I place my trust in Allah.'],
  ['for parents', 'Rabbir hamhuma kama rabbayani saghira — my Lord, have mercy on them as they raised me when small.'],
  ['for knowledge', 'Rabbi zidni ilma — my Lord, increase me in knowledge.'],
  ['for forgiveness', 'Astaghfirullah — I seek forgiveness from Allah, and I turn to Him in repentance.'],
  ['in hardship', 'Hasbunallah wa nimal wakeel — Allah is sufficient for us, and He is the best Disposer of affairs.'],
  ['before sleep', 'Bismika Allahumma amutu wa ahya — in Your name, O Allah, I die and I live.'],
];
const PROPHETS = ['Adam','Idris','Nuh','Hud','Salih','Ibrahim','Lut','Ismail','Ishaq','Yaqub','Yusuf','Ayyub','Shuaib','Musa','Harun','Dhul-Kifl','Dawud','Sulaiman','Ilyas','Alyasa','Yunus','Zakariya','Yahya','Isa','Muhammad'];
const MUSIC_STYLES = ['afrobeats','amapiano','gospel','rnb','hip-hop','drill','house','lofi','jazz','reggae','dancehall','pop','rock','country','classical','edm','soul','funk','blues','highlife'];
const MORSE = {a:'.-',b:'-...',c:'-.-.',d:'-..',e:'.',f:'..-.',g:'--.',h:'....',i:'..',j:'.---',k:'-.-',l:'.-..',m:'--',n:'-.',o:'---',p:'.--.',q:'--.-',r:'.-.',s:'...',t:'-',u:'..-',v:'...-',w:'.--',x:'-..-',y:'-.--',z:'--..',0:'-----',1:'.----',2:'..---',3:'...--',4:'....-',5:'.....',6:'-....',7:'--...',8:'---..',9:'----.',' ':'/'};
const UNITS = { km:{mi:0.621371}, mi:{km:1.60934}, kg:{lb:2.20462}, lb:{kg:0.453592}, m:{ft:3.28084}, ft:{m:0.3048}, l:{gal:0.264172}, gal:{l:3.78541}, cm:{in:0.393701}, in:{cm:2.54} };

export const AHMED_COMMANDS = [
  cmd('ayat', 'islamic', 'Quran verse .ayat 2:255 (random if empty)', guarded('Ayat', async (ctx) => {
    const ref = (ctx.arg || '').trim() || String(1 + Math.floor(Math.random() * 6236));
    const j = await getJSON(ctx, `https://api.alquran.cloud/v1/ayah/${encodeURIComponent(ref)}/en.asad`);
    const d = j.data; if (!d) throw new Error('verse not found');
    return R(`📖 *${d.surah.englishName} ${d.surah.number}:${d.numberInSurah}*\n\n${d.text}`);
  })),
  cmd('hadith', 'islamic', 'Hadith .hadith [bukhari|muslim] [number]', guarded('Hadith', async (ctx) => {
    const [book = 'bukhari', num] = (ctx.arg || '').trim().split(/\s+/);
    const b = /muslim/i.test(book) ? 'muslim' : 'bukhari';
    const n = Number(num) || 1 + Math.floor(Math.random() * 500);
    const j = await getJSON(ctx, `https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/eng-${b}/${n}.json`);
    const h = j.hadiths?.[0]; if (!h) throw new Error('hadith not found');
    return R(`📜 *Sahih ${b} ${h.hadithnumber ?? n}*\n\n${h.text}`);
  })),
  cmd('jadwalsholat', 'islamic', 'Prayer times .jadwalsholat <city>[, country]', guarded('Prayer times', async (ctx) => {
    const [city, country = ''] = (ctx.arg || 'Lagos, Nigeria').split(',').map(s => s.trim());
    const j = await getJSON(ctx, `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}`);
    const t = j.data?.timings; if (!t) throw new Error('city not found');
    return R(`🕌 *Prayer times — ${city}*\nFajr ${t.Fajr}\nSunrise ${t.Sunrise}\nDhuhr ${t.Dhuhr}\nAsr ${t.Asr}\nMaghrib ${t.Maghrib}\nIsha ${t.Isha}`);
  })),
  cmd('asmaulhusna', 'islamic', '99 names of Allah .asmaulhusna [1-99]', guarded('Asmaul Husna', async (ctx) => {
    const n = Math.min(99, Math.max(1, Number(ctx.arg) || 1 + Math.floor(Math.random() * 99)));
    const j = await getJSON(ctx, `https://api.aladhan.com/v1/asmaAlHusna/${n}`);
    const d = j.data?.[0]; if (!d) throw new Error('not found');
    return R(`☪️ *${n}. ${d.transliteration}* (${d.name})\n${d.en?.meaning || ''}`);
  })),
  cmd('doa', 'islamic', 'Daily dua .doa [topic]', (ctx) => {
    const q = (ctx.arg || '').trim().toLowerCase();
    const hit = q ? DOA.find(([k]) => k.includes(q)) : pick(DOA);
    if (!hit) return R(`🤲 No dua topic "${q.slice(0, 40)}" — nothing shown. Topics: ${DOA.map(d => d[0]).join(', ')}`);
    return R(`🤲 *Dua ${hit[0]}*\n\n${hit[1]}\n\nTopics: ${DOA.map(d => d[0]).join(', ')}`);
  }),
  cmd('kisahnabi', 'islamic', 'Story of a prophet .kisahnabi <name>', guarded('Kisah Nabi', async (ctx) => {
    const name = (ctx.arg || '').trim() || pick(PROPHETS);
    const out = await ai(ctx, `Tell the story of Prophet ${name} in Islam in about 180 words, respectful and factual, ending with one lesson.`);
    return R(`🕌 *Prophet ${name}*\n\n${out}\n\nProphets: ${PROPHETS.join(', ')}`);
  })),
  cmd('gemini2', 'ai', 'AI chat .gemini <question>', guarded('Gemini', async (ctx) => ctx.arg ? R(await ai(ctx, ctx.arg)) : R('Usage: .gemini <question>'))),
  cmd('blackbox', 'ai', 'Coding AI .blackbox <question>', guarded('Blackbox', async (ctx) => ctx.arg ? R(await ai(ctx, `Answer as a coding assistant with code where useful:\n${ctx.arg}`)) : R('Usage: .blackbox <coding question>'))),
  cmd('deepseek', 'ai', 'Reasoning AI .deepseek <question>', guarded('DeepSeek', async (ctx) => ctx.arg ? R(await ai(ctx, `Think step by step, then give the final answer:\n${ctx.arg}`)) : R('Usage: .deepseek <question>'))),
    cmd('imagine2', 'ai', 'AI image .imagine <prompt>', ctx => imagineReply(ctx)),
    cmd('flux', 'ai', 'Flux AI image .flux <prompt>', ctx => imagineReply(ctx)),
  cmd('totalgc', 'group', 'Groups Peace knows / members here', (ctx) => {
    const groups = Object.keys(ctx.peace.db.groups || {}).length;
    const here = participants(ctx).length;
    return R(`👥 Peace has settings for *${groups}* group(s)${here ? ` and this group has *${here}* members` : ''}.`);
  }),
  toggleCmd('antigm', 'group', 'Block group-mention spam .antigm on|off', 'antigm', 'group', 'Anti group-mention'),
  toggleCmd('antifake', 'group', 'Block fake/foreign numbers joining .antifake on|off', 'antifake', 'group', 'Anti fake numbers'),
  cmd('amute', 'group', 'Admins-only posting .amute on|off', (ctx) => {
    const g = gset(ctx), cur = g.amute === true;
    if ((ctx.arg || '').trim().toLowerCase() === 'status')
      return R(cur
        ? `🔇 *Admins-only posting: *ON** — only admins can post; members read in silence.\nUnmute and everyone can post again.`
        : `🔊 *Admins-only posting: *OFF** — everyone can post.\nMute and only admins speak while members read.`,
        { buttons: [`.amute ${cur ? 'off' : 'on'}`], exactButtons: true });
    const v = onOff(ctx);
    if (v === null) return R(`Admins-only posting: *${cur ? 'ON' : 'OFF'}* — nothing changed.\nUsage: .amute on|off|status`,
      { buttons: [`.amute ${cur ? 'off' : 'on'}`, '.amute status'], exactButtons: true });
    g.amute = v;
    const out = act(v ? '🔇 Group muted — only admins can post.' : '🔊 Group unmuted — everyone can post.', 'groupSetting', { setting: v ? 'announcement' : 'not_announcement' });
    out.buttons = [`.amute ${v ? 'off' : 'on'}`, '.amute status']; out.exactButtons = true;
    return out;
  }, { group: true, admin: true }),
  cmd('gfilter', 'group', 'Members by country code .gfilter <code>', (ctx) => {
    const code = (ctx.arg || '').trim();
    if (!/^[1-9]\d{0,3}$/.test(code))
      return R('Usage: .gfilter <country code 1-9999> e.g. .gfilter 234');
    const hits = participants(ctx).map(p => p.id)
      .filter(id => id.endsWith('@s.whatsapp.net') && id.split('@')[0].startsWith(code));
    return R(hits.length
      ? `🌍 *${hits.length}* member(s) with +${code}:\n${hits.slice(0, 50).map(id => `• @${id.split('@')[0]}`).join('\n')}` +
        (hits.length > 50 ? `\n…and ${hits.length - 50} more.` : '')
      : `No members with +${code} here.`, { mentions: hits.slice(0, 50) });
  }, { group: true }),
  cmd('inactive', 'group', 'Members with no recent activity', (ctx) => {
    const users = ctx.peace.db.users || {}; const cutoff = Date.now() - 7 * 864e5;
    const idle = participants(ctx).map(p => p.id).filter(id => { const u = users[id] || users[id.split('@')[0]]; return !u || !(u.lastSeen > cutoff || u.xp > 0); });
    return R(idle.length ? `💤 *${idle.length}* inactive member(s):\n${idle.slice(0, 50).map(id => `• @${id.split('@')[0]}`).join('\n')}` : '✅ No inactive members found.', { mentions: idle.slice(0, 50) });
  }, { group: true, admin: true }),
  cmd('kickall', 'group', 'Remove all non-admins .kickall confirm', (ctx) => {
    // Exact word only: "notconfirm"/"confirmxyz" used to pass the
    // substring test and arm a mass removal.
    if ((ctx.arg || '').trim().toLowerCase() !== 'confirm')
      return R('⚠️ This removes every non-admin member. Run *.kickall confirm* to proceed — nothing was removed.');
    const targets = participants(ctx).filter(p => !p.admin
      && p.id !== ctx.peace.owner && p.id !== ctx.botJid && p.id !== ctx.from)
      .map(p => p.id);
    if (!targets.length) return R('No non-admin members to remove.');
    return act(`👢 Removing ${targets.length} non-admin member(s)…`, 'participants', { op: 'remove', targets });
  }, { group: true, admin: true }),
  cmd('gitclone2', 'downloaders', 'GitHub repo zip .gitclone <url> [branch]', (ctx) => {
    const m = (ctx.arg || '').match(/github\.com[/:]([\w.-]+)\/([\w.-]+)/i);
    if (!m) return R('Usage: .gitclone https://github.com/owner/repo [branch]');
    const branch = (ctx.arg.split(/\s+/)[1] || 'main');
    return media('document', `https://codeload.github.com/${m[1]}/${m[2].replace(/\.git$/, '')}/zip/refs/heads/${branch}`, `📦 ${m[1]}/${m[2]} (${branch})`);
  }),
  cmd('capcut', 'downloaders', 'CapCut template/video .capcut <url>', guarded('CapCut', async (ctx) => {
    if (!/^https?:\/\//.test(ctx.arg || '')) return R('Usage: .capcut <capcut url>');
    const got = await ctx.peace.downloader(ctx.arg, 'capcut');
    return media(got.type || 'video', got.url, got.caption || '🎬 CapCut');
  })),
  cmd('aimusic', 'ai', 'AI song .aimusic <style> <topic>', guarded('AI music', async (ctx) => {
    if (!ctx.arg) return R(`Usage: .aimusic <style> <topic>\nStyles: ${MUSIC_STYLES.join(', ')}`);
    return R(await ai(ctx, `Write a short original song (title, verse, chorus, bridge) from this brief: ${ctx.arg}`));
  })),
  cmd('aimusiclyrics', 'ai', 'Lyrics only .aimusiclyrics <topic>', guarded('AI lyrics', async (ctx) => ctx.arg ? R(await ai(ctx, `Write original song lyrics only (verse/chorus/verse/chorus) about: ${ctx.arg}`)) : R('Usage: .aimusiclyrics <topic>'))),
  cmd('musicstyles', 'ai', 'List AI music styles', (ctx) => ctx.arg ? R(`⚠️ Extra "${ctx.arg.slice(0, 40)}" — .musicstyles takes no argument. Styles are listed by bare .musicstyles`) : R(`🎵 *Music styles*\n${MUSIC_STYLES.map(s => `• ${s}`).join('\n')}\n\nUse: .aimusic <style> <topic>`)),
  cmd('readmore', 'tools', 'Read-more text .readmore <visible>|<hidden>', (ctx) => {
    const [a, b] = (ctx.arg || '').split('|');
    if (!b) return R('Usage: .readmore <visible>|<hidden part>');
    return R(`${a.trim()}${'\u200e'.repeat(4001)}${b.trim()}`);
  }),
  cmd('exif', 'tools', 'Sticker pack info .exif <pack>|<author>', (ctx) => {
    const [pack, author] = (ctx.arg || '').split('|').map(s => (s || '').trim());
    if (!pack) return R('Usage: .exif <pack name>|<author> — saved for your stickers.');
    // Arena pack record (same one add/mine use); separate fields —
    // writing the name into stickerPack destroyed the sticker array.
    const ex = setStickerExif(packUser(ctx.peace.db, ctx.from), pack, author);
    return R(`🏷️ Sticker pack set: *${ex.name}*${ex.publisher ? ` by *${ex.publisher}*` : ''}. ` +
      '`.stickerpack mine` now sends your pack under this name.',
      { buttons: ['.stickerpack mine', '.stickerpack list'] });
  }),
  cmd('ttp2', 'makers', 'Text image .ttp <text>', (ctx) => ctx.arg ? media('image', `https://image.pollinations.ai/prompt/${encodeURIComponent(`bold sticker text on plain background: ${ctx.arg}`)}?width=512&height=512&nologo=true`, ctx.arg) : R('Usage: .ttp <text>')),
  cmd('toptt', 'tools', 'Voice-note audio .toptt <text>', (ctx) => ctx.arg ? media('audio', `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=en&q=${encodeURIComponent(ctx.arg.slice(0, 200))}`, '🎙️') : R('Usage: .toptt <text>')),
  cmd('uploadurl', 'tools', 'File URL as document .uploadurl <url>', (ctx) => /^https?:\/\//.test(ctx.arg || '') ? media('document', ctx.arg.trim(), '📄') : R('Usage: .uploadurl <direct file url>')),
  cmd('fullss', 'tools', 'Full-page screenshot .fullss <url>', (ctx) => {
    const url = /^https?:\/\//.test(ctx.arg || '') ? ctx.arg.trim() : '';
    return url ? media('image', `https://image.thum.io/get/fullpage/${url}`, `📸 ${url}`) : R('Usage: .fullss <url>');
  }),
  cmd('age', 'tools', 'Age from birth date .age YYYY-MM-DD', (ctx) => {
    const d = new Date(ctx.arg || ''); if (isNaN(d)) return R('Usage: .age YYYY-MM-DD');
    const now = new Date(); let years = now.getFullYear() - d.getFullYear();
    if (now < new Date(now.getFullYear(), d.getMonth(), d.getDate())) years--;
    const days = Math.floor((now - d) / 864e5);
    return R(`🎂 *${years} years old* (${days.toLocaleString()} days).`);
  }),
  cmd('morse', 'tools', 'Morse code .morse <text|code>', (ctx) => {
    const a = (ctx.arg || '').trim(); if (!a) return R('Usage: .morse <text> or .morse <.- code>');
    if (/^[.\-/ ]+$/.test(a)) { const rev = Object.fromEntries(Object.entries(MORSE).map(([k, v]) => [v, k])); return R(a.split(' ').map(c => rev[c] || '?').join('')); }
    return R(a.toLowerCase().split('').map(c => MORSE[c] || '').filter(Boolean).join(' '));
  }),
  cmd('passgen', 'tools', 'Strong password .passgen [length]', (ctx) => {
    const rawLen = (ctx.arg || '').trim();
    if (rawLen && !/^\d+$/.test(rawLen)) return R(`Usage: .passgen [length 8-64] — '${rawLen.slice(0, 40)}' is not a length. Nothing generated.`);
    const len = rawLen ? parseInt(rawLen) : 16;
    if (len < 8 || len > 64) return R(`Usage: .passgen [length 8-64] — ${len} is outside 8-64. Nothing generated.`);
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%^&*';
    const bytes = new Uint8Array(len); globalThis.crypto.getRandomValues(bytes);
    return R(`🔐 \`${[...bytes].map(b => chars[b % chars.length]).join('')}\``);
  }),
  cmd('shortlink', 'tools', 'Shorten URL .shortlink <url>', guarded('Shortlink', async (ctx) => {
    const url = (ctx.arg || '').trim(); if (!/^https?:\/\//.test(url)) return R('Usage: .shortlink <url>');
    const r = await ctx.peace.fetch(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(url)}`);
    const short = (await readBoundedText(r, 64 * 1024)).trim(); if (!r.ok || !short.startsWith('http')) throw new Error('shortener rejected it');
    return R(`🔗 ${short}`);
  })),
  cmd('whois', 'search', 'Domain/IP lookup .whois <domain|ip>', guarded('Whois', async (ctx) => {
    const q = (ctx.arg || '').trim(); if (!q) return R('Usage: .whois <domain|ip>');
    if (/^[\d.]+$/.test(q)) { const j = await getJSON(ctx, `https://ipapi.co/${q}/json/`); return R(`🌐 *${q}*\n${j.city || ''}, ${j.country_name || ''}\nISP: ${j.org || '?'}`); }
    const j = await getJSON(ctx, `https://rdap.org/domain/${encodeURIComponent(q)}`);
    const ev = Object.fromEntries((j.events || []).map(e => [e.eventAction, e.eventDate]));
    return R(`🌐 *${j.ldhName || q}*\nStatus: ${(j.status || []).join(', ') || '?'}\nRegistered: ${(ev.registration || '?').slice(0, 10)}\nExpires: ${(ev.expiration || '?').slice(0, 10)}`);
  })),
  cmd('jid', 'tools', 'Chat/user JID .jid [@user]', (ctx) => (ctx.arg && !ctx.mentions?.length) ? R(`⚠️ Unknown "${ctx.arg.slice(0, 40)}" — .jid takes a mention or nothing. Usage: .jid [@user]`) : R(`🆔 Chat: \`${ctx.chat}\`${ctx.mentions?.[0] ? `\nUser: \`${ctx.mentions[0]}\`` : ''}\nYou: \`${ctx.from}\``)),
  cmd('unit', 'tools', 'Convert units .unit <value> <from> <to>', (ctx) => {
    const [v, from, to, ...extra] = (ctx.arg || '').trim().split(/\s+/); const n = Number(v);
    if (!Number.isFinite(n) || Math.abs(n) > 1e15)
      return R('⚠️ That value is out of range — nothing converted. Usage: .unit 5 km mi');
    if (extra.length) return R(`⚠️ Extra "${extra.join(' ').slice(0, 40)}" — nothing converted. Usage: .unit 5 km mi`);
    if (!n || !from || !to) return R('Usage: .unit 5 km mi — units: km mi kg lb m ft l gal cm in, c f');
    if (from === 'c' && to === 'f') return R(`${n}°C = ${(n * 9 / 5 + 32).toFixed(1)}°F`);
    if (from === 'f' && to === 'c') return R(`${n}°F = ${((n - 32) * 5 / 9).toFixed(1)}°C`);
    const f = UNITS[from]?.[to]; if (!f) return R(`Can't convert ${from} to ${to}.`);
    return R(`${n} ${from} = ${(n * f).toFixed(3)} ${to}`);
  }),
  cmd('setbio', 'owner', 'Set bot bio .setbio <text>', (ctx) => {
    if (!ctx.arg) return R('Usage: .setbio <text>');
    if ([...ctx.arg].length > 139)
      return R(`📝 That bio is ${[...ctx.arg].length} characters — WhatsApp bios cap at 139, nothing was set. Shorten it and try again.`);
    settings(ctx).bio = ctx.arg;
    return act(`📝 Bio set: ${ctx.arg}`, 'profileStatus', { text: ctx.arg });
  }, { owner: true }),
  cmd('followch', 'owner', 'Follow WhatsApp channel .followch <link|jid>', (ctx) => {
    const a = (ctx.arg || '').trim(); if (!a) return R('Usage: .followch <channel invite link or jid>');
    return act('📢 Following channel…', 'followChannel', { target: a });
  }, { owner: true }),
  toggleCmd('alwaysonline', 'owner', 'Always show online .alwaysonline on|off', 'alwaysOnline', 'settings', 'Always online'),
  toggleCmd('autotyping', 'owner', 'Auto typing presence .autotyping on|off', 'autoTyping', 'settings', 'Auto typing'),
  toggleCmd('autorecording', 'owner', 'Auto recording presence .autorecording on|off', 'autoRecording', 'settings', 'Auto recording'),
  toggleCmd('autoseen', 'owner', 'Auto-read messages .autoseen on|off', 'autoSeen', 'settings', 'Auto seen'),
  toggleCmd('readmessage', 'owner', 'Read incoming messages .readmessage on|off', 'readMessage', 'settings', 'Read messages'),
];
