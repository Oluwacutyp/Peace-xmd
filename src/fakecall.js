// Fake video call (owner-shared FEI mechanism, 2026-12-29; built
// 2026-12-31): reply to a video with .fakecall and the bot rings the
// sender with a real WhatsApp video call; after they answer, the
// replied video loops as the bot's camera feed (H.264 Constrained
// Baseline via baileys-voip VideoPlayer, audio track loops too).
// baileys-voip + node-datachannel are OPTIONAL deps: if the host
// cannot install/load them, the command says so honestly and sends
// the looping video in chat instead — never claims a ring that did
// not happen. One fake call at a time; .fakecall stop hangs up.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const norm = jid => {
  const [user, server] = String(jid || '').split('@');
  if (!user || !server) return null;
  return `${user.split(':')[0]}@${server}`;
};

// Who to ring: the command sender. In a group that is the
// participant (rung on their DM); in DM the chat itself. Never self.
export function callTarget(key = {}, { selfJid = '' } = {}) {
  const raw = String(key.remoteJid || '').endsWith('@g.us')
    ? key.participant : key.remoteJid;
  const target = norm(raw);
  if (!target || target.endsWith('@g.us')) return null;
  if (selfJid && target === norm(selfJid)) return null;
  return target;
}

let active = null; // { call, video, audio, dir, target, startedAt }
const managers = new WeakMap(); // sock -> CallManager (one per socket)

export function fakeCallState() {
  return active
    ? { active: true, target: active.target, status: active.call.status,
        sinceMs: Date.now() - active.startedAt }
    : { active: false };
}

async function defaultLoadVoip() {
  return import('baileys-voip');
}

export async function placeFakeCall({ sock, target, videoBuf, voip = null,
  loadVoip = defaultLoadVoip, answerTimeoutMs = 45000 } = {}) {
  if (!target) return { ok: false, ringing: false, error: 'no target' };
  if (!videoBuf?.length) return { ok: false, ringing: false, error: 'no video' };
  if (active) return { ok: false, ringing: false,
    error: `a fake call is already ${active.call.status} — .fakecall stop first` };
  let v = voip;
  if (!v) {
    try { v = await loadVoip(); }
    catch (e) { return { ok: false, ringing: false,
      error: `calling stack unavailable on this host (${String(e.message || e).slice(0, 120)})` }; }
  }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'peace-fakecall-'));
  const file = path.join(dir, 'loop.mp4');
  fs.writeFileSync(file, videoBuf);
  const cleanup = () => { try { fs.rmSync(dir, { recursive: true, force: true }); } catch {} };
  try {
    let calls = managers.get(sock);
    if (!calls) { calls = v.createCallManager(sock); managers.set(sock, calls); }
    const call = await calls.place(target, { video: true, fps: 15 });
    const video = v.createVideoPlayer();
    const audio = v.createAudioPlayer();
    call.subscribe(video); call.subscribe(audio);
    active = { call, video, audio, dir, target, startedAt: Date.now() };
    const end = () => {
      if (active?.call !== call) return;
      active = null;
      try { video.stop(); } catch {}
      try { audio.stop(); } catch {}
      cleanup();
    };
    call.on?.('state', s => { if (s?.status === v.CallStatus.Ended) end(); });
    // Ringing now. Media starts when they answer; loop forever until
    // either side hangs up. Runs detached — the command reply must
    // not block on the answer.
    (async () => {
      try {
        await v.entersState(call, v.CallStatus.Active, answerTimeoutMs);
        if (active?.call !== call) return;
        video.play(v.createVideoResource(file, { width: 640, height: 360, fps: 15,
          inputArgs: ['-stream_loop', '-1'] }));
        const playAudio = () => {
          if (active?.call !== call) return;
          try { audio.play(v.createAudioResource(file)); } catch {}
        };
        audio.on?.('stateChange', (o, n) => {
          if (n?.status === v.AudioPlayerStatus.Idle) playAudio();
        });
        playAudio();
      } catch (e) {
        // No answer / declined / media failed: hang up our side,
        // free the slot. The chat already got the ringing notice;
        // whatsapp.js polls state for the outcome line.
        if (active) active.error = String(e.message || e).slice(0, 160);
        try { await call.hangup(); } catch {}
        end();
      }
    })();
    return { ok: true, ringing: true, callId: call.id || null, target };
  } catch (e) {
    active = null; cleanup();
    return { ok: false, ringing: false, error: String(e.message || e).slice(0, 200) };
  }
}

export async function stopFakeCall() {
  if (!active) return { ok: false, why: 'no fake call running' };
  const { call, video, audio, dir } = active;
  active = null;
  try { video.stop(); } catch {}
  try { audio.stop(); } catch {}
  try { await call.hangup(); } catch {}
  try { fs.rmSync(dir, { recursive: true, force: true }); } catch {}
  return { ok: true };
}
