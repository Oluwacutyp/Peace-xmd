// Peace-xmd WhatsApp adapter — Baileys session, QR/pairing, reconnect with
// backoff, action execution (group admin, media, sticker, view-once, poll,
// broadcast, presence, status), welcome/goodbye, anti-call, reminders,
// health endpoint for Fly. Run: npm start
// Env: PEACE_OWNER=<jid> PEACE_PAIRING=<number> PEACE_DATA=data/peace.json
//      PEACE_CREDS=.creds PORT=8080 GROQ_API_KEY=... (optional, .ai)
import makeWASocket, { useMultiFileAuthState, DisconnectReason,
  fetchLatestBaileysVersion, downloadMediaMessage,
  generateWAMessageFromContent, proto } from '@whiskeysockets/baileys';
import { buildBizCard, cardTarget } from './vcard.js';
import { buildAdminBadge } from './adminbadge.js';
import { buildReactionAnnotation, parseStatusReaction, statusCardSvg,
  recordStatusReaction }
  from './statusreact.js';
import qrcode from 'qrcode-terminal';
import http from 'node:http';
import { execFile } from 'node:child_process';
import { Peace } from './engine.js';
import { ALL_COMMANDS } from './registry.js';

const peace = new Peace({
  file: process.env.PEACE_DATA || 'data/peace.json',
  owner: process.env.PEACE_OWNER || '',
});
let sock = null, backoff = 2000, connected = false;

http.createServer((req, res) => {
  if (req.url === '/healthz' || req.url === '/') {
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ ok: true, connected, commands: ALL_COMMANDS.length,
      users: Object.keys(peace.db.users).length }));
  } else { res.writeHead(404); res.end(); }
}).listen(process.env.PORT || 8080);

setInterval(async () => {
  for (const r of peace.dueReminders()) {
    try { await sock?.sendMessage(r.chat, { text: `⏰ @${r.from.split('@')[0]} reminder: ${r.text}`,
      mentions: [r.from] }); } catch {}
  }
}, 15000).unref?.();

const ffmpegPipe = (args, input) => new Promise((resolve, reject) => {
  const p = execFile(process.env.FFMPEG_BIN || 'ffmpeg', args,
    { timeout: 60000, maxBuffer: 32 * 1024 * 1024, encoding: 'buffer' },
    (err, stdout) => err ? reject(err) : resolve(stdout));
  p.stdin.end(input);
});
const toSticker = buf => ffmpegPipe(['-i', 'pipe:0', '-vf',
  'scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:(ow-iw)/2:(oh-ih)/2:color=0x00000000',
  '-f', 'webp', 'pipe:1'], buf);
const toPng = buf => ffmpegPipe(['-i', 'pipe:0', '-f', 'image2pipe', '-vcodec', 'png', 'pipe:1'], buf);

function quotedOf(msg) {
  const ctx = msg.message?.extendedTextMessage?.contextInfo;
  if (!ctx?.quotedMessage) return null;
  return { key: { remoteJid: msg.key.remoteJid, id: ctx.stanzaId, participant: ctx.participant },
    message: ctx.quotedMessage };
}

async function runAction(action, msg, chat) {
  if (!action || !sock) return;
  const meta = chat.endsWith('@g.us') ? await sock.groupMetadata(chat).catch(() => null) : null;
  switch (action.type) {
    case 'participants':
      await sock.groupParticipantsUpdate(chat, action.targets, action.op); break;
    case 'groupSetting': await sock.groupSettingUpdate(chat, action.setting); break;
    case 'groupSubject': await sock.groupUpdateSubject(chat, action.value); break;
    case 'groupDescription': await sock.groupUpdateDescription(chat, action.value); break;
    case 'groupLink': {
      const code = await sock.groupInviteCode(chat);
      await sock.sendMessage(chat, { text: `🔗 https://chat.whatsapp.com/${code}` }); break; }
    case 'groupRevoke': await sock.groupRevokeInvite(chat); break;
    case 'groupInfo':
      if (meta) await sock.sendMessage(chat, { text:
        `👥 *${meta.subject}*\nMembers: ${meta.participants.length}\nCreated: ${new Date(meta.creation * 1000).toDateString()}\n${meta.desc || ''}` });
      break;
    case 'groupAdmins': {
      const admins = (meta?.participants || []).filter(p => p.admin).map(p => p.id);
      await sock.sendMessage(chat, { text: `👑 Admins:\n${admins.map(a => '@' + a.split('@')[0]).join('\n')}`,
        mentions: admins }); break; }
    case 'tagall': case 'hidetag': {
      const all = (meta?.participants || []).map(p => p.id);
      await sock.sendMessage(chat, { text: action.type === 'tagall'
        ? all.map(a => '@' + a.split('@')[0]).join(' ') : '👀', mentions: all }); break; }
    case 'deleteQuoted': { const q = quotedOf(msg); if (q) await sock.sendMessage(chat, { delete: q.key }); break; }
    case 'deleteCurrent': await sock.sendMessage(chat, { delete: msg.key }); break;
    case 'poll':
      await sock.sendMessage(chat, { poll: { name: action.question, values: action.options,
        selectableCount: 1 } }); break;
    case 'broadcast': {
      const groups = await sock.groupFetchAllParticipating();
      for (const jid of Object.keys(groups))
        await sock.sendMessage(jid, { text: `📢 ${action.text}` }).catch(() => {});
      break; }
    case 'block': await sock.updateBlockStatus(action.target, action.op); break;
    case 'status':
      await sock.sendMessage('status@broadcast', { text: action.text },
        { statusJidList: Object.keys(peace.db.users) }); break;
    case 'statusreact': {
      // Full-screen reaction annotation: any viewer tap floods the emoji
      // and sends a private sticker reaction back to this account.
      const annotation = buildReactionAnnotation(action.emoji);
      if (!annotation) break;
      const q = quotedOf(msg);
      const inner = q?.message?.viewOnceMessageV2?.message
        || q?.message?.viewOnceMessage?.message || q?.message;
      let payload;
      if (inner?.imageMessage || inner?.videoMessage) {
        const kind = inner.imageMessage ? 'image' : 'video';
        payload = { [kind]: await downloadMediaMessage(q, 'buffer', {}),
          caption: action.caption || '',
          interactiveAnnotations: [annotation] };
      } else {
        payload = { image: await toPng(Buffer.from(statusCardSvg(action.caption))),
          caption: '', interactiveAnnotations: [annotation] };
      }
      await sock.sendMessage('status@broadcast', payload,
        { statusJidList: Object.keys(peace.db.users) });
      break; }
    case 'presence': await sock.sendPresenceUpdate(action.value, chat); break;
    case 'sticker': case 'toimg': case 'viewonce': {
      const q = quotedOf(msg) || msg;
      const buf = await downloadMediaMessage(q, 'buffer', {});
      if (action.type === 'sticker')
        await sock.sendMessage(chat, { sticker: await toSticker(buf) }, { quoted: msg });
      else if (action.type === 'toimg')
        await sock.sendMessage(chat, { image: await toPng(buf) }, { quoted: msg });
      else {
        const inner = q.message?.viewOnceMessageV2?.message || q.message?.viewOnceMessage?.message || q.message;
        const kind = inner?.imageMessage ? 'image' : inner?.videoMessage ? 'video' : 'image';
        await sock.sendMessage(chat, { [kind]: buf, caption: '👁️ View-once revealed' }, { quoted: msg });
      }
      break; }
    case 'bizcard': {
      // Owner card (PEACE_OWNER) else the bot's own number; pills are DM-only.
      const number = (peace.owner || sock.user?.id || '').split('@')[0].split(':')[0];
      const card = buildBizCard({ number,
        name: action.name || process.env.PEACE_BIZ_NAME || 'Peace-xmd' });
      const target = cardTarget(msg.key);
      if ('businessInteractionPills' in proto.ContextInfo.prototype) {
        const gen = generateWAMessageFromContent(target,
          { contactMessage: card }, { userJid: sock.user.id });
        await sock.relayMessage(target, gen.message, { messageId: gen.key.id });
      } else { // older proto: plain card still works, pills honestly absent
        console.error('bizcard: proto lacks businessInteractionPills, sending plain card');
        await sock.sendMessage(target,
          { contacts: { displayName: card.displayName,
            contacts: [{ vcard: card.vcard }] } });
      }
      break; }
    case 'adminbadge': {
      // Native proto field-3 showAdminBadge via relayMessage; no monkeypatch.
      const { message, options } = buildAdminBadge({
        on: action.on,
        label: action.label || process.env.PEACE_ADMIN_LABEL || 'PEACE' });
      await sock.relayMessage(chat, message, options);
      break; }
    case 'restart': setTimeout(() => process.exit(0), 500); break;
  }
}

async function sendReply(reply, msg, chat) {
  const footer = reply.buttons?.length ? `\n\n${reply.buttons.join('  ·  ')}` : '';
  if (reply.media) {
    const m = reply.media;
    if (m.mimetype === 'image/svg+xml' && m.buffer) {
      try { m.buffer = await toPng(m.buffer); m.mimetype = 'image/png'; }
      catch { reply.media = null; } // ffmpeg without svg: caption text still sends below
    }
    const payload = !reply.media ? null : m.type === 'audio'
      ? { audio: m.buffer || { url: m.url }, mimetype: 'audio/mpeg', ptt: !!m.ptt }
      : { [m.type]: m.buffer || { url: m.url }, caption: (m.caption || '') + footer,
          mentions: reply.mentions || [] };
    if (payload) await sock.sendMessage(chat, payload, { quoted: msg });
    else if (reply.text) await sock.sendMessage(chat,
      { text: reply.text + footer, mentions: reply.mentions || [] }, { quoted: msg });
  } else if (reply.text) {
    await sock.sendMessage(chat, { text: reply.text + footer, mentions: reply.mentions || [] },
      { quoted: msg });
  }
  for (const a of [reply.action, ...(reply.actions || [])].filter(Boolean))
    await runAction(a, msg, chat).catch(e => console.error('action', a.type, e.message));
}

async function start() {
  const { state, saveCreds } = await useMultiFileAuthState(process.env.PEACE_CREDS || '.creds');
  const { version } = await fetchLatestBaileysVersion().catch(() => ({ version: undefined }));
  sock = makeWASocket({ auth: state, version, printQRInTerminal: false,
    browser: ['Peace-xmd', 'Chrome', '2.0'] });

  sock.ev.on('creds.update', saveCreds);
  sock.ev.on('connection.update', async ({ connection, lastDisconnect, qr }) => {
    if (qr) {
      if (process.env.PEACE_PAIRING && !sock.authState.creds.registered) {
        const code = await sock.requestPairingCode(process.env.PEACE_PAIRING.replace(/\D/g, ''));
        console.log('Pairing code:', code);
      } else qrcode.generate(qr, { small: true });
    }
    if (connection === 'open') { backoff = 2000; connected = true;
      console.log('🥷 Peace-xmd connected as', sock.user?.id, `· ${ALL_COMMANDS.length} commands`); }
    if (connection === 'close') {
      connected = false;
      const code = lastDisconnect?.error?.output?.statusCode;
      if (code === DisconnectReason.loggedOut) { console.error('Logged out — clear creds and re-pair.'); process.exit(1); }
      console.log(`Reconnecting in ${backoff / 1000}s…`);
      setTimeout(start, backoff); backoff = Math.min(backoff * 2, 60000);
    }
  });

  sock.ev.on('call', async calls => {
    if (!peace.db.settings.anticall) return;
    for (const c of calls) if (c.status === 'offer')
      await sock.rejectCall(c.id, c.from).catch(() => {});
  });

  sock.ev.on('group-participants.update', async ({ id, participants, action }) => {
    const g = peace.db.groups[id];
    if (!g) return;
    for (const p of participants) {
      const tag = '@' + p.split('@')[0];
      if (action === 'add' && g.welcome)
        await sock.sendMessage(id, { text: `👋 Welcome ${tag}! Send .menu to start.`, mentions: [p] }).catch(() => {});
      if (action === 'remove' && g.goodbye)
        await sock.sendMessage(id, { text: `👋 ${tag} left.`, mentions: [p] }).catch(() => {});
    }
  });

  sock.ev.on('messages.upsert', async ({ messages, type }) => {
    if (type !== 'notify') return;
    for (const msg of messages) {
      try {
        const chat = msg.key.remoteJid;
        if (chat === 'status@broadcast' && !msg.key.fromMe) {
          const r = parseStatusReaction(msg);
          if (r) {
            recordStatusReaction(peace.db, r);
            peace.save?.();
            console.log('status reaction', r.emoji, 'from', r.from);
            if (peace.owner) await sock.sendMessage(peace.owner,
              { text: `${r.emoji} Status ${r.kind} reaction from @${r.from.split('@')[0]}`,
                mentions: [r.from] }).catch(() => {});
          }
          continue;
        }
        if (!chat || chat === 'status@broadcast' || msg.key.fromMe) continue;
        const body = msg.message?.conversation
          || msg.message?.extendedTextMessage?.text
          || msg.message?.imageMessage?.caption
          || msg.message?.videoMessage?.caption
          || msg.message?.buttonsResponseMessage?.selectedButtonId
          || msg.message?.listResponseMessage?.singleSelectReply?.selectedRowId || '';
        if (!body) continue;
        const mentions = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
        const from = msg.key.participant || chat;
        const isGroup = chat.endsWith('@g.us');
        let isAdmin = false, botAdmin = false;
        if (isGroup) {
          const meta = await sock.groupMetadata(chat).catch(() => null);
          const me = sock.user?.id?.split(':')[0] + '@s.whatsapp.net';
          isAdmin = !!meta?.participants.find(p => p.id === from)?.admin;
          botAdmin = !!meta?.participants.find(p => p.id === me)?.admin;
        }
        const reply = await peace.handle({ from, name: msg.pushName || '', chat,
          text: body, mentions, isGroup, isAdmin, botAdmin });
        if (reply) await sendReply(reply, msg, chat);
      } catch (e) { console.error('message error', e.message); }
    }
  });
}
start().catch(e => { console.error(e); process.exit(1); });
