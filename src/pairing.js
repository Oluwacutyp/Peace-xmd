// Session pairing helper — normalize/validate the bot number, format the
// pairing code for humans, and report whether a saved session exists.
// Pure + offline-testable; whatsapp.js and scripts/pair.mjs share this.
import fs from 'node:fs';
import path from 'node:path';

export function normalizePhone(input) {
  const digits = String(input || '').replace(/\D/g, '').replace(/^00/, '');
  if (!/^\d{8,15}$/.test(digits)) return null;
  if (digits.startsWith('0')) return null; // local format — country code required
  return digits;
}

export function ownerJid(input) {
  const n = normalizePhone(String(input || '').split('@')[0]);
  return n ? `${n}@s.whatsapp.net` : null;
}

export function formatPairingCode(code) {
  const clean = String(code || '').replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  return clean.length === 8 ? `${clean.slice(0, 4)}-${clean.slice(4)}` : clean;
}

export function pairingInstructions(number, code) {
  return [
    `📲 Pair Peace-xmd to +${number}`,
    code ? `Pairing code: *${formatPairingCode(code)}*` : 'Pairing code appears in the logs.',
    'On that phone: WhatsApp → Settings → Linked devices → Link a device →',
    '“Link with phone number instead” → enter the code.',
    'Use a dedicated number, not your main SIM — automation can flag numbers.',
  ].join('\n');
}

export function sessionStatus(credsDir) {
  try {
    const creds = path.join(credsDir, 'creds.json');
    if (!fs.existsSync(creds)) return { paired: false, reason: 'no creds.json yet' };
    const parsed = JSON.parse(fs.readFileSync(creds, 'utf8'));
    return { paired: !!parsed.registered, registered: !!parsed.registered,
      me: parsed.me?.id || null };
  } catch (e) {
    return { paired: false, reason: `creds unreadable: ${e.message}` };
  }
}
