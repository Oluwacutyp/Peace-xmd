// Token-gated web status/pairing page. Shape mined from XLICON's web
// QR/pair panel, minus its hole: theirs serves QR + pairing codes to
// anyone who can reach the URL (session hijack). Here nothing renders
// without PEACE_WEB_TOKEN, compared in constant time.
import { timingSafeEqual } from 'node:crypto';

export function webAuthorized(url, token) {
  if (!token) return false;
  const given = new URL(url, 'http://x').searchParams.get('token') || '';
  const a = Buffer.from(given), b = Buffer.from(token);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function pairingPage({ connected, commands, version, paired, uptimeMin }) {
  return `<!DOCTYPE html><html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Peace-xmd 🥷🏼</title></head>
<body style="font-family:system-ui;max-width:640px;margin:40px auto;padding:20px;background:#140e24;color:#f5f0ff">
<h1>🥷🏼 Peace-xmd</h1>
<p>✦ Think Creativity · Think Peace ✦</p>
<p>Status: <strong>${connected ? '🟢 connected' : '🔴 disconnected'}</strong>
· Session: ${paired ? 'paired' : 'not paired'} · ${commands} commands
· v${version} · up ${uptimeMin}m</p>
<h2>Pair with code</h2>
<form method="POST" action="">
<label>Bot number (country code, digits only)<br>
<input name="phone" pattern="[0-9]{10,15}" required
 style="width:100%;padding:10px;margin:8px 0"></label>
<button style="width:100%;padding:12px;background:#7c3aed;color:#fff;border:0;font-weight:bold">
Get pairing code</button></form>
<p>WhatsApp → Settings → Linked devices → Link a device →
“Link with phone number instead” → enter the code.</p>
</body></html>`;
}
