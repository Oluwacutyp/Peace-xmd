#!/usr/bin/env node
// Session pairing helper: `npm run pair -- 2348xxxxxxxxx`
// Validates the number, reports any existing session, then starts the bot
// in pairing-code mode (no QR scan needed). PEACE_OWNER defaults to the
// same number; override by exporting it first.
import { spawn } from 'node:child_process';
import readline from 'node:readline';
import { normalizePhone, ownerJid, pairingInstructions, sessionStatus }
  from '../src/pairing.js';

let number = normalizePhone(process.argv[2] || process.env.PEACE_PAIRING);
if (!number) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const answer = await new Promise(r =>
    rl.question('Bot WhatsApp number with country code (e.g. 2348xxxxxxxxx): ', r));
  rl.close();
  number = normalizePhone(answer);
}
if (!number) {
  console.error('❌ Invalid number — use full international format, digits only, no leading 0.');
  process.exit(1);
}

const credsDir = process.env.PEACE_CREDS || '.creds';
const status = sessionStatus(credsDir);
if (status.paired) {
  console.log(`✅ Existing paired session found (${status.me || 'registered'}) in ${credsDir}.`);
  console.log('Starting normally — delete the creds folder only if you want to re-pair.');
} else {
  console.log(pairingInstructions(number));
}

const child = spawn(process.execPath, ['src/whatsapp.js'], {
  stdio: 'inherit',
  env: { ...process.env, PEACE_PAIRING: number,
    PEACE_OWNER: process.env.PEACE_OWNER || ownerJid(number) },
});
child.on('exit', code => process.exit(code ?? 0));
