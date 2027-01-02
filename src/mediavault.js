// Group media/voice timeline archive — the group's memory, searchable.
//
// Originated design (owner 2027-01-01: source voice notes/media by
// timeline and resend them): WhatsApp buries media in scroll. The bot
// was THERE when it was sent, so it keeps an index — every voice note,
// photo, video, document and sticker it sees in a group, with sender,
// WAT timestamp, caption/filename and the original envelope (the same
// persisted-envelope trick as the view-once vault, so resend survives
// restarts and stripped quoted copies). Then time becomes a query:
// `.voices yesterday 1am-2pm`, `.media @ada galaxy`, `.mediavault digest`.
//
// Privacy is architecture, not a toggle bolted on:
//  - view-once is NEVER indexed (it has its own vault + .vv rules);
//  - the bot's own sends are never indexed (no echo archive);
//  - a group can switch the archive OFF (admin, `.mediavault off`) —
//    indexing stops and search answers honestly;
//  - anyone can purge their OWN media (`.mediavault purge mine`); admins
//    can purge one/all; nobody else can erase another person's;
//  - a deleted message is tombstoned out of search immediately;
//  - resend always carries provenance (original sender + time +
//    caption) — the archive never launders authorship;
//  - bounded: per-group cap, oldest evicted; envelope only, the media
//    bytes stay on WhatsApp's servers until a resend downloads them.
import { unwrapMessage } from './voalbum.js';
import { isViewOnceMessage } from './viewonce.js';

const R = (text, extra = {}) => ({ text, buttons: [], ...extra });
export const VAULT_CAP = 400; // entries per group
const BUF = '__mvbuf';
const enc = v => Buffer.isBuffer(v) ? { [BUF]: v.toString('base64') }
  : Array.isArray(v) ? v.map(enc)
  : v && typeof v === 'object'
    ? (v.type === 'Buffer' && Array.isArray(v.data)
        ? { [BUF]: Buffer.from(v.data).toString('base64') }
        : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, enc(x)])))
    : v;
const dec = v => Array.isArray(v) ? v.map(dec)
  : v && typeof v === 'object'
    ? (typeof v[BUF] === 'string' && Object.keys(v).length === 1
        ? Buffer.from(v[BUF], 'base64')
        : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, dec(x)])))
    : v;

const KINDS = [
  ['audioMessage', m => m.ptt ? 'voice' : 'audio'],
  ['imageMessage', () => 'photo'],
  ['videoMessage', m => m.gifPlayback ? 'gif' : 'video'],
  ['documentMessage', () => 'document'],
  ['stickerMessage', () => 'sticker'],
];
export function mediaKindOf(message) {
  const m = unwrapMessage(message || {});
  for (const [key, kind] of KINDS) if (m[key]) return { kind: kind(m[key]), node: m[key] };
  return null;
}
// Door junk (next63): a bare-string mediaVault or junk list/
// records threw at every group media index/tombstone forever.
const plainObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
const store = db => {
  if (!plainObj(db.mediaVault)) db.mediaVault = {};
  return db.mediaVault;
};
const listOf = (db, chat) => {
  const s = store(db);
  if (!Array.isArray(s[chat])) s[chat] = [];
  s[chat] = s[chat].filter(e => plainObj(e)
    && typeof e.id === 'string' && e.id);
  return s[chat];
};
export const vaultOn = (db, chat) => db?.groups?.[chat]?.mediavault !== 'off';
// Batch 5 item 46: per-person consent, same-group default. A sender
// who opts out is neither indexed nor searchable — consent is
// architecture, checked at index AND search AND resend.
export const vaultConsentOf = (db, chat, from) =>
  db?.groups?.[chat]?.vaultConsent?.[from] !== 'off';

export function indexMedia(db, msg) {
  const chat = msg?.key?.remoteJid || '';
  if (!db || !chat.endsWith('@g.us') || !msg.key.id || msg.key.fromMe) return false;
  if (!vaultOn(db, chat) || isViewOnceMessage(msg.message)) return false;
  const sender = msg.key.participant || chat;
  if (!vaultConsentOf(db, chat, sender) ||
      !vaultConsentOf(db, chat, msg.key.participantAlt || '')) return false;
  const hit = mediaKindOf(msg.message);
  if (!hit) return false;
  const list = listOf(db, chat);
  if (list.some(e => e.id === msg.key.id)) return false;
  const ts = Number(msg.messageTimestamp?.low ?? msg.messageTimestamp) || Math.floor(Date.now() / 1000);
  list.push({
    id: msg.key.id, kind: hit.kind, at: ts * 1000,
    from: msg.key.participant || chat, alt: msg.key.participantAlt || '',
    name: (msg.pushName || '').slice(0, 40),
    caption: (hit.node.caption || hit.node.fileName || '').slice(0, 200),
    topic: (hit.node.caption || hit.node.fileName || '').toLowerCase()
      .replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w.length > 3)
      .slice(0, 6).join(' '),
    transcript: '',
    fileName: (hit.node.fileName || '').slice(0, 120),
    seconds: hit.node.seconds || 0, mimetype: hit.node.mimetype || '',
    key: enc({ ...msg.key }), message: enc(msg.message),
  });
  list.sort((a, b) => a.at - b.at);
  while (list.length > VAULT_CAP) list.shift();
  return true;
}
export function tombstoneMedia(db, chat, id) {
  const list = listOf(db, chat);
  const e = list.find(x => x.id === id);
  if (e) { e.deleted = true; delete e.message; }
  return !!e;
}
export function vaultEnvelope(db, chat, id) {
  const e = listOf(db, chat).find(x => x.id === id && !x.deleted);
  return e ? { key: dec(e.key), message: dec(e.message), entry: e } : null;
}

// ── Timeline parsing (WAT = UTC+1, no DST) ──────────────────────────
const WAT = 3600e3;
const watDayStart = now => Math.floor((now + WAT) / 86400e3) * 86400e3 - WAT;
function clock(s, dayStart) {
  const m = /^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/.exec(s.trim());
  if (!m) return null;
  let h = +m[1]; const min = +(m[2] || 0);
  if (m[3] && (h < 1 || h > 12)) return null;
  if (m[3] === 'pm' && h < 12) h += 12;
  if (m[3] === 'am' && h === 12) h = 0;
  if (h > 23 || min > 59) return null;
  return dayStart + (h * 60 + min) * 60e3;
}
export function parseTimeline(text, now = Date.now()) {
  let s = ` ${String(text || '').toLowerCase()} `;
  const last = /\blast\s+(\d+)\s*(h|hr|hours?|m|min|minutes?|d|days?)\b/.exec(s);
  if (last) {
    const unit = { h: 3600e3, m: 60e3, d: 86400e3 }[last[2][0]];
    return { from: now - (+last[1]) * unit, to: now, label: `last ${last[1]}${last[2][0]}` };
  }
  let day = watDayStart(now), label = 'today';
  if (/\byesterday\b/.test(s)) { day -= 86400e3; label = 'yesterday'; }
  const date = /\b(\d{4})-(\d{2})-(\d{2})\b/.exec(s);
  if (date) {
    const d = new Date(Date.UTC(+date[1], +date[2] - 1, +date[3]));
    if (d.getUTCMonth() === +date[2] - 1 && d.getUTCDate() === +date[3]) {
      day = d.getTime() - WAT; label = date[0];
    }
  }
  s = s.replace(/\b(today|yesterday)\b/g, ' ').replace(/\b\d{4}-\d{2}-\d{2}\b/, ' ');
  const range = /(\d{1,2}(?::\d{2})?\s*(?:am|pm)?)\s*[-–to]+\s*(\d{1,2}(?::\d{2})?\s*(?:am|pm)?)/.exec(s);
  if (range) {
    const from = clock(range[1], day), to = clock(range[2], day);
    if (from != null && to != null)
      return { from, to: to > from ? to : to + 86400e3, label: `${label} ${range[1].trim()}–${range[2].trim()} WAT` };
  }
  return { from: day, to: Math.min(day + 86400e3, Math.max(now, day)), label };
}
const KIND_ALIAS = { voice: 'voice', voices: 'voice', vn: 'voice', audio: 'audio',
  photo: 'photo', photos: 'photo', image: 'photo', images: 'photo', pic: 'photo',
  video: 'video', videos: 'video', gif: 'gif', doc: 'document', document: 'document',
  sticker: 'sticker', stickers: 'sticker' };

export function searchVault(db, chat, { from = 0, to = Infinity, kind, sender, q } = {}) {
  return listOf(db, chat)
    .filter(e => !e.deleted && e.at >= from && e.at <= to)
    .filter(e => vaultConsentOf(db, chat, e.from) &&
      vaultConsentOf(db, chat, e.alt || ''))
    .filter(e => !kind || e.kind === kind || (kind === 'media'))
    .filter(e => !sender || e.from === sender || e.alt === sender)
    .filter(e => !q || `${e.caption} ${e.name} ${e.transcript || ''} ${e.topic || ''}`
      .toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => b.at - a.at);
}
// Highlight reel digest: bounded, same-group only, tombstones and
// consent-off senders excluded by searchVault underneath.
export function vaultHighlight(db, chat, { from = 0, to = Infinity } = {}) {
  const hits = searchVault(db, chat, { from, to });
  const speakers = {}, topics = {}, kinds = {};
  for (const e of hits) {
    speakers[e.name || e.from.split('@')[0]] =
      (speakers[e.name || e.from.split('@')[0]] || 0) + 1;
    kinds[e.kind] = (kinds[e.kind] || 0) + 1;
    for (const w of (e.topic || '').split(' ').filter(Boolean))
      topics[w] = (topics[w] || 0) + 1;
  }
  const top = (o, n) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n);
  return { total: hits.length, speakers: top(speakers, 5),
    topics: top(topics, 6), kinds: top(kinds, 7),
    reel: hits.slice(0, 5) };
}
const ICON = { voice: '🎙️', audio: '🎵', photo: '🖼️', video: '🎬', gif: '🎞️',
  document: '📄', sticker: '🌌' };
export const fmtTime = at => new Date(at + WAT).toISOString().slice(11, 16);
export const fmtDur = s => s ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : '';
const line = e => `${ICON[e.kind] || '📎'} ${fmtTime(e.at)} · ${e.name || '@' + e.from.split('@')[0]}` +
  `${e.seconds ? ` · ${fmtDur(e.seconds)}` : ''}${e.caption ? ` · “${e.caption.slice(0, 60)}”` : ''} · \`.mediavault resend ${e.id.slice(-6)}\``;
const contextOf = e => `${ICON[e.kind] || '📎'} From the vault — originally sent by ` +
  `${e.name || '@' + e.from.split('@')[0]} at ${fmtTime(e.at)} WAT` +
  `${e.caption ? `\n“${e.caption.slice(0, 200)}”` : ''}\nThink Creativity · Think Peace 🥷🏼`;

const findEntry = (list, id) => list.find(x => x.id === id)
  || list.find(x => id && x.id.endsWith(id));
export function vaultCommand(ctx) {
  const db = ctx.peace.db, chat = ctx.chat;
  if (!ctx.isGroup)
    return R('🗄️ *Media vault* lives in groups — it archives what the group sent while I was there. Run `.mediavault` inside a group.',
      { buttons: [{ id: '.menu group', label: '👥 Group menu' }] });
  const args = [...(ctx.args || [])];
  const sub = (args[0] || '').toLowerCase();
  const g = ((db.groups ??= {})[chat] ??= {});
  if (sub === 'off' || sub === 'on') {
    if (args.length > 1) return R(`Usage: .mediavault ${sub} — nothing changed.`);
    if (!ctx.isAdmin) return R('🛡️ Only a group admin can switch the media vault. Your own media: `.mediavault purge mine` works for anyone.');
    g.mediavault = sub === 'off' ? 'off' : 'on';
    return R(sub === 'off'
      ? '🗄️ Media vault *OFF* — I stop indexing this group now. Existing entries stay until purged (`.mediavault purge all`, admin).'
      : '🗄️ Media vault *ON* — voice notes and media from now on are indexed for timeline search.');
  }
  if (sub === 'purge') {
    if (args.length > 2) return R('Usage: .mediavault purge mine|all|<id> — nothing changed.');
    const what = (args[1] || '').toLowerCase();
    const list = listOf(db, chat);
    if (what === 'mine') {
      const before = list.length;
      store(db)[chat] = list.filter(e => e.from !== ctx.from && e.alt !== ctx.from);
      return R(`🧹 Purged ${before - store(db)[chat].length} of your archived item(s) from this group's vault.`);
    }
    if (!ctx.isAdmin)
      return R('🛡️ You can purge only your own media (`.mediavault purge mine`) — erasing someone else\'s takes a group admin.');
    if (what === 'all') { const n = list.length; store(db)[chat] = [];
      return R(`🧹 Vault emptied — ${n} item(s) purged by admin.`); }
    const e = findEntry(list, what);
    if (!e) return R('🧹 No archived item matches that id. `.mediavault` lists recent items with their resend ids.');
    store(db)[chat] = list.filter(x => x !== e);
    return R(`🧹 Purged 1 item (${e.kind}, ${fmtTime(e.at)} WAT).`);
  }
  if (sub === 'consent') {
    const what = (args[1] || '').toLowerCase(), val = (args[2] || '').toLowerCase();
    if (what !== 'mine' || !['off', 'on'].includes(val) || args.length > 3)
      return R('🗄️ Usage: `.mediavault consent mine off|on` — off stops indexing YOUR media and hides your archived items from search/resend in this group (same-group consent).',
        { buttons: [{ id: '.mediavault consent mine off', label: '🙈 Hide my media' },
          { id: '.mediavault consent mine on', label: '👀 Share my media' }] });
    (g.vaultConsent ??= {})[ctx.from] = val;
    return R(val === 'off'
      ? '🙈 Consent OFF — your media is hidden from vault search/resend here and nothing new of yours is indexed. `.mediavault consent mine on` restores it; `.mediavault purge mine` erases.'
      : '👀 Consent ON — your media in this group is indexed/searchable again (same group only, view-once never).',
      { buttons: [{ id: '.mediavault', label: '🗄️ Today in the vault' }] });
  }
  if (!vaultOn(db, chat))
    return R('🗄️ Media vault is *OFF* in this group (admin choice) — nothing is being indexed. Admin: `.mediavault on` to resume.',
      { buttons: [{ id: '.mediavault on', label: '🗄️ Turn vault on' }] });
  if (sub === 'transcript') {
    const id = args[1] || '';
    const text = args.slice(2).join(' ').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, 500);
    const e = findEntry(listOf(db, chat), id);
    if (!e || e.deleted)
      return R('🗄️ That item is not in the vault (deleted items are tombstoned — transcripts never resurrect them). `.mediavault` lists live ids.',
        { buttons: [{ id: '.mediavault', label: '🗄️ Today in the vault' }] });
    if (e.from !== ctx.from && e.alt !== ctx.from && !ctx.isAdmin)
      return R('🛡️ Only the original sender (or a group admin) can attach a transcript — consent: nobody annotates another person\'s voice.',
        { buttons: [{ id: '.mediavault', label: '🗄️ Today in the vault' }] });
    if (!text)
      return R(`🎙️ Usage: .mediavault transcript ${id} <words> — makes this ${e.kind} searchable by what was said.`,
        { buttons: [{ id: '.mediavault', label: '🗄️ Today in the vault' }] });
    e.transcript = text;
    e.topic = `${e.topic || ''} ${text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ')}`
      .split(/\s+/).filter(w => w.length > 3).slice(0, 10).join(' ');
    return R(`🎙️ Transcript attached to ${e.kind} ${fmtTime(e.at)} WAT — now searchable by speaker, topic, transcript, caption or time.`,
      { buttons: [{ id: '.mediavault highlight', label: '🌟 Highlight reel' }] });
  }
  if (sub === 'highlight' || sub === 'digest') {
    const tl = parseTimeline(args.slice(1).join(' '), ctx.now || Date.now());
    const h = vaultHighlight(db, chat, { from: tl.from, to: tl.to });
    if (!h.total)
      return R(`🌟 *Highlight reel — ${tl.label}*\nNothing archived in that window (consent-off and deleted items never appear).`,
        { buttons: [{ id: '.voices yesterday', label: '🎙️ Yesterday\'s voices' }] });
    return R(`🌟 *Highlight reel digest — ${tl.label}* (${h.total} item(s), this group only)\n` +
      `🎙️ Speakers: ${h.speakers.map(([n, c]) => `${n} ×${c}`).join(' · ') || '—'}\n` +
      `🏷️ Topics: ${h.topics.map(([n, c]) => `${n} ×${c}`).join(' · ') || '—'}\n` +
      `📦 Kinds: ${h.kinds.map(([n, c]) => `${ICON[n] || '📎'} ${c}`).join(' · ')}\n\n` +
      h.reel.map(line).join('\n'),
      { buttons: h.reel.slice(0, 3).map(e => ({ id: `.mediavault resend ${e.id.slice(-6)}`,
          label: `${ICON[e.kind]} Resend ${fmtTime(e.at)}` })),
        mentions: [...new Set(h.reel.map(e => e.from))] });
  }
  if (sub === 'resend') {
    if (args.length > 2) return R('Usage: .mediavault resend <id> — nothing changed.');
    const id = args[1] || '';
    const found = findEntry(listOf(db, chat), id);
    const e = found && !found.deleted &&
      vaultConsentOf(db, chat, found.from) ? found : null;
    if (!e) return R('🗄️ That item is not in the vault (purged, deleted, or older than my time here). `.mediavault` shows what I hold.',
      { buttons: [{ id: '.mediavault', label: '🗄️ Today in the vault' },
        { id: '.voices yesterday', label: '🎙️ Yesterday\'s voices' }] });
    return R('', { action: { type: 'mediavaultResend', id: e.id, kind: e.kind,
      fileName: e.fileName || '', context: contextOf(e), mentions: [e.from] } });
  }
  // Search: kind words, @mention, timeline words, free-text caption query.
  let kind = null;
  const rest = [];
  for (const a of args) {
    const k = KIND_ALIAS[a.toLowerCase()];
    if (k && !kind) kind = k; else rest.push(a);
  }
  if (ctx.cmd === 'voices') kind = 'voice';
  const tlText = rest.join(' ');
  const tl = parseTimeline(tlText, ctx.now || Date.now());
  const qWords = tlText.replace(/@\d+/g, ' ')
    .replace(/\b(today|yesterday|last)\b/gi, '')
    .replace(/\d+\s*(h|hr|hours?|m|min|minutes?|d|days?)\b/gi, '')
    .replace(/\d{1,2}(:\d{2})?\s*(am|pm)?\s*[-–to]+\s*\d{1,2}(:\d{2})?\s*(am|pm)?/gi, '')
    .replace(/\b\d{4}-\d{2}-\d{2}\b/g, '').trim();
  const hits = searchVault(db, chat, { from: tl.from, to: tl.to, kind,
    sender: ctx.mentions?.[0], q: qWords || undefined });
  const total = listOf(db, chat).filter(e => !e.deleted).length;
  if (!hits.length)
    return R(`🗄️ *Media vault — ${tl.label}*\nNothing ${kind || 'media'} archived in that window. ` +
      `I hold ${total} item(s) for this group (only from while I was present; view-once is never archived).\n` +
      'Try `.voices yesterday`, `.media last 3h`, `.mediavault 9am-2pm`.',
      { buttons: [{ id: '.voices yesterday', label: '🎙️ Yesterday\'s voices' },
        { id: '.media last 24h', label: '🖼️ Last 24h media' },
        { id: '.mediavault purge mine', label: '🧹 Purge my media' }] });
  const shown = hits.slice(0, 12);
  const byKind = {};
  for (const e of hits) byKind[e.kind] = (byKind[e.kind] || 0) + 1;
  const digest = Object.entries(byKind).map(([k, n]) => `${ICON[k]} ${n}`).join(' · ');
  return R(`🗄️ *Media vault — ${tl.label}* (${hits.length})\n${digest}\n\n` +
    shown.map(line).join('\n') +
    (hits.length > shown.length ? `\n… +${hits.length - shown.length} more — narrow the timeline or add a sender/caption word.` : '') +
    '\n\nTap resend, or `.mediavault resend <id>`. Your media, your purge: `.mediavault purge mine`.',
    { buttons: shown.slice(0, 3).map(e => ({ id: `.mediavault resend ${e.id.slice(-6)}`,
        label: `${ICON[e.kind]} Resend ${fmtTime(e.at)}` })),
      mentions: [...new Set(shown.map(e => e.from))] });
}

export const MEDIAVAULT_COMMANDS = [{
  name: 'mediavault', category: 'group', aliases: ['voices', 'media'],
  desc: 'Group media memory — search speaker/topic/transcript/caption/time, highlight reel, consent',
  usage: '.mediavault [voice|photo|video] [today|yesterday|1am-2pm|last 3h] [@user] [caption word] · .mediavault resend <id> · .mediavault purge mine · .mediavault off (admin)',
  run: vaultCommand,
}];
