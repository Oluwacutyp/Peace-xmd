// Peace-xmd WhatsApp adapter — Baileys session, QR/pairing, reconnect with
// backoff, owner-stop honoured by the engine. Run: npm start
// Env: PEACE_OWNER=<your number jid, e.g. 2348...@s.whatsapp.net>
//      PEACE_PAIRING=2348...  (optional: pairing code instead of QR)
//      PEACE_DATA=data/peace.json  PEACE_CREDS=.creds
import makeWASocket, { useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion } from '@whiskeysockets/baileys';
import qrcode from 'qrcode-terminal';
import { Peace } from './engine.js';

const peace = new Peace({
  file: process.env.PEACE_DATA || 'data/peace.json',
  owner: process.env.PEACE_OWNER || '',
});
let backoff = 2000;

async function start() {
  const { state, saveCreds } = await useMultiFileAuthState(process.env.PEACE_CREDS || '.creds');
  const { version } = await fetchLatestBaileysVersion().catch(() => ({ version: undefined }));
  const sock = makeWASocket({ auth: state, version, printQRInTerminal: false,
    browser: ['Peace-xmd', 'Chrome', '1.0'] });

  sock.ev.on('creds.update', saveCreds);
  sock.ev.on('connection.update', async ({ connection, lastDisconnect, qr }) => {
    if (qr) {
      if (process.env.PEACE_PAIRING && !sock.authState.creds.registered) {
        const code = await sock.requestPairingCode(process.env.PEACE_PAIRING.replace(/\D/g, ''));
        console.log('Pairing code:', code);
      } else qrcode.generate(qr, { small: true });
    }
    if (connection === 'open') { backoff = 2000; console.log('🥷 Peace-xmd connected as', sock.user?.id); }
    if (connection === 'close') {
      const code = lastDisconnect?.error?.output?.statusCode;
      if (code === DisconnectReason.loggedOut) { console.error('Logged out — delete .creds and re-pair.'); process.exit(1); }
      console.log(`Reconnecting in ${backoff / 1000}s…`);
      setTimeout(start, backoff); backoff = Math.min(backoff * 2, 60000);
    }
  });

  sock.ev.on('messages.upsert', async ({ messages, type }) => {
    if (type !== 'notify') return;
    for (const msg of messages) {
      try {
        const chat = msg.key.remoteJid;
        if (!chat || chat === 'status@broadcast' || msg.key.fromMe) continue;
        const body = msg.message?.conversation
          || msg.message?.extendedTextMessage?.text
          || msg.message?.buttonsResponseMessage?.selectedButtonId
          || msg.message?.listResponseMessage?.singleSelectReply?.selectedRowId || '';
        if (!body) continue;
        const mentions = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
        const from = msg.key.participant || chat;
        const reply = peace.handle({ from, name: msg.pushName || '', chat, text: body, mentions });
        if (!reply) continue;
        const footer = reply.buttons?.length ? `\n\n${reply.buttons.join('  ·  ')}` : '';
        await sock.sendMessage(chat, { text: reply.text + footer }, { quoted: msg });
      } catch (e) { console.error('message error', e.message); }
    }
  });
}
start().catch(e => { console.error(e); process.exit(1); });
