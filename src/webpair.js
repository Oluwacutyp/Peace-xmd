// Token-gated web status/pairing page. Shape mined from XLICON's web
// QR/pair panel, minus its hole: theirs serves QR + pairing codes to
// anyone who can reach the URL (session hijack). Here nothing renders
// without PEACE_WEB_TOKEN, compared in constant time. Mode toggle:
// QR scan | Pair code (phone number), token preserved across both.
import { timingSafeEqual } from 'node:crypto';

// Port/live-proof readiness: a garbage PORT string made Node listen
// on a unix socket path (or crash EROFS) — health checks dead while
// the bot looked up. Only a plain decimal 1-65535 is a port.
export function resolvePort(value, fallback = 8080) {
  const parse = v => {
    const s = typeof v === 'number' ? String(v)
      : typeof v === 'string' ? v.trim() : '';
    if (!/^\d+$/.test(s)) return null;
    const n = Number(s);
    return n >= 1 && n <= 65535 ? n : null;
  };
  // Fallback validated too: a garbage fallback reintroduced the
  // unix-socket-path listen this guard exists to prevent.
  return parse(value) ?? parse(fallback) ?? 8080;
}

// Exact pathname routing: '/healthz?token=' 404'd (detail branch
// dead) while '/pairXYZ'/'/metricsXYZ' matched by prefix.
export function routePath(url) {
  if (typeof url !== 'string' || !url.startsWith('/')) return '';
  try { return new URL(url, 'http://x').pathname; } catch { return ''; }
}

export function webAuthorized(url, token) {
  // Never throws: a malformed absolute-form URL or non-string token
  // used to reject the async health handler (hang / crash mode).
  if (typeof token !== 'string' || !token || typeof url !== 'string')
    return false;
  let given;
  try { given = new URL(url, 'http://x').searchParams.get('token') || ''; }
  catch { return false; }
  const a = Buffer.from(given), b = Buffer.from(token);
  return a.length === b.length && timingSafeEqual(a, b);
}

const esc = s => String(s || '').replace(/[&<>"']/g,
  c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function pairingPage({ connected, commands, version, paired, uptimeMin,
  mode = 'code', token = '', qrText = '' }) {
  const t = encodeURIComponent(token);
  const tab = (m, label) => `<a href="?token=${t}&mode=${m}" style="flex:1;text-align:center;` +
    `padding:12px;text-decoration:none;font-weight:bold;border-radius:8px;` +
    (mode === m ? 'background:#7c3aed;color:#fff' : 'background:#2a1b4a;color:#c4b5fd') +
    `">${label}</a>`;
  const body = mode === 'qr'
    ? `<h2>Pair with QR</h2>
${qrText ? `<pre style="background:#fff;color:#000;padding:12px;overflow:auto;line-height:1">${esc(qrText)}</pre>`
  : '<p>QR not ready yet — wait a few seconds and refresh. If the session is already paired, no QR is issued.</p>'}
<p>On the bot phone: WhatsApp → Settings → Linked devices → Link a device → scan.</p>`
    : `<h2>Pair with code</h2>
<form method="POST" action="?token=${t}">
<input type="hidden" name="mode" value="code">
<label>Bot number (country code, digits only)<br>
<input name="phone" pattern="[0-9]{10,15}" required
 style="width:100%;padding:10px;margin:8px 0"></label>
<label>Custom code (optional, 8 letters/digits)<br>
<input name="custom" pattern="[A-Za-z0-9-]{8,9}"
 style="width:100%;padding:10px;margin:8px 0"></label>
<button style="width:100%;padding:12px;background:#7c3aed;color:#fff;border:0;font-weight:bold">
Get pairing code</button></form>
<p>WhatsApp → Settings → Linked devices → Link a device →
“Link with phone number instead” → enter the code.</p>`;
  return `<!DOCTYPE html><html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Peace-xmd 🥷🏼</title></head>
<body style="font-family:system-ui;max-width:640px;margin:40px auto;padding:20px;background:#140e24;color:#f5f0ff">
<h1>🥷🏼 Peace-xmd</h1>
<p>✦ Think Creativity · Think Peace ✦</p>
<p>Status: <strong>${connected ? '🟢 connected' : '🔴 disconnected'}</strong>
· Session: ${paired ? 'paired' : 'not paired'} · ${commands} commands
· v${version} · up ${uptimeMin}m</p>
<div style="display:flex;gap:8px">${tab('qr', 'QR')}${tab('code', 'Pair code')}</div>
${body}
</body></html>`;
}
