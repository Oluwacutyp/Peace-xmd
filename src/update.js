// Update notify — compare this build's version with the latest GitHub
// release (falling back to package.json on main) and tell the owner once
// per newer version. Never auto-updates, never blocks startup, silent
// offline. Disable with PEACE_UPDATE_NOTIFY=off.
import { readBoundedJson } from './mediaguard.js';

export const REPO = 'Oluwacutyp/Peace-xmd';

export function parseVersion(v) {
  // Exact finite semver only: huge digits became Infinity and
  // '1.2.3junk' parsed as a release (servercap17).
  const m = String(v ?? '').trim().match(/^v?(\d{1,9})\.(\d{1,9})\.(\d{1,9})$/i);
  return m ? m.slice(1).map(Number) : null;
}
const ghUrl = u => typeof u === 'string' &&
  u.startsWith('https://github.com/') && u.length <= 300
  ? u : `https://github.com/${REPO}/releases`;
const clipV = v => parseVersion(v)
  ? String(v).trim().replace(/^v/i, '') : 'unknown';

export function isNewer(latest, current) {
  const a = parseVersion(latest), b = parseVersion(current);
  if (!a || !b) return false;
  for (let i = 0; i < 3; i++) {
    if (a[i] !== b[i]) return a[i] > b[i];
  }
  return false;
}

export async function checkForUpdate(currentVersion, fetchImpl = fetch) {
  const headers = { accept: 'application/vnd.github+json', 'user-agent': 'peace-xmd' };
  try {
    const res = await fetchImpl(`https://api.github.com/repos/${REPO}/releases/latest`,
      { headers, signal: AbortSignal.timeout(8000) });
    if (res.ok) {
      const j = await readBoundedJson(res, 1024 * 1024);
      const latest = String(j?.tag_name || '').replace(/^v/i, '');
      if (parseVersion(latest)) return { current: clipV(currentVersion), latest,
        updateAvailable: isNewer(latest, currentVersion),
        url: ghUrl(j.html_url),
        name: typeof j.name === 'string' && j.name
          ? j.name.slice(0, 120) : `v${latest}` };
    }
  } catch {}
  try { // no releases yet — main's package.json is the source of truth
    const res = await fetchImpl(
      `https://raw.githubusercontent.com/${REPO}/main/package.json`,
      { headers, signal: AbortSignal.timeout(8000) });
    if (res.ok) {
      const j = await readBoundedJson(res, 256 * 1024);
      if (parseVersion(j?.version)) return { current: clipV(currentVersion),
        latest: String(j.version).trim().replace(/^v/i, ''),
        updateAvailable: isNewer(j.version, currentVersion),
        url: `https://github.com/${REPO}`, name: `v${clipV(j.version)}` };
    }
  } catch {}
  return { current: clipV(currentVersion), latest: null, updateAvailable: false, url: null };
}

export function updateMessage(info) {
  return `⬆️ *Peace-xmd update available*\n` +
    `Running v${clipV(info?.current)} → latest v${clipV(info?.latest)}\n${ghUrl(info?.url)}\n` +
    'Pull/redeploy to update — your session + data survive on the volume.';
}
