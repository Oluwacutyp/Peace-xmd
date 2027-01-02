// View-once album (.voalbum) — collect the last N images/videos from one
// sender and re-send them as a native WhatsApp album whose children are
// viewOnce. Baileys 7.3.1 proto carries this natively (verified against the
// installed package): Message.albumMessage {expectedImageCount,
// expectedVideoCount}, Message.messageContextInfo.messageAssociation
// {associationType: MEDIA_ALBUM=1, parentMessageKey, messageIndex}, and
// imageMessage/videoMessage.viewOnce. No monkeypatch needed — the parent
// goes through sock.sendMessage({album}) and each child is prepared,
// flagged viewOnce, associated to the parent, and relayed in order.
//
// Pure/injectable: the adapter passes download/prepare/generate/sleep, so
// payload shape is unit-tested with a fake sock and no Baileys import here.

export const ALBUM_MIN = 2;
export const ALBUM_MAX = 10;
export const MEDIA_ALBUM = 1; // proto MessageAssociation.AssociationType

export const clampAlbumCount = raw => {
  const n = parseInt(raw, 10);
  return Number.isFinite(n)
    ? Math.min(ALBUM_MAX, Math.max(ALBUM_MIN, n)) : ALBUM_MAX;
};

// Unwrap view-once / ephemeral envelopes to the inner content.
export function unwrapMessage(message) {
  let m = message || {};
  for (let i = 0; i < 4; i++) {
    const inner = m.viewOnceMessage?.message || m.viewOnceMessageV2?.message
      || m.viewOnceMessageV2Extension?.message || m.ephemeralMessage?.message
      || m.documentWithCaptionMessage?.message || m.deviceSentMessage?.message;
    if (!inner) break;
    m = inner;
  }
  return m;
}

export const albumMediaOf = message => {
  const m = unwrapMessage(message);
  if (m.imageMessage) return { kind: 'image', node: m.imageMessage };
  if (m.videoMessage) return { kind: 'video', node: m.videoMessage };
  return null;
};

const mediaKeyOf = node => node?.mediaKey
  ? Buffer.from(node.mediaKey).toString('base64')
  : (node?.url || node?.directPath || '');

const sameUser = (a, b) => !!a && !!b
  && String(a).split(':')[0] === String(b).split(':')[0];

// Bounded in-memory store of recent messages per chat, for album
// collection. Entries: {id, chat, participant, fromMe, message}.
export class AlbumStore {
  constructor(limit = 300) { this.limit = limit; this.map = new Map(); }
  record(entry) {
    if (!entry?.id || !entry?.chat || !entry?.message) return;
    const key = `${entry.chat}:${entry.id}`;
    this.map.delete(key);
    this.map.set(key, entry);
    while (this.map.size > this.limit)
      this.map.delete(this.map.keys().next().value);
  }
  get(chat, id) { return this.map.get(`${chat}:${id}`) || null; }
  get(chat, id) { return this.map.get(`${chat}:${id}`) || null; }
  // Newest-first entries for one chat.
  recent(chat) {
    return [...this.map.values()].filter(e => e.chat === chat).reverse();
  }
}

// Collect up to `want` media buffers: the quoted message first (it is the
// last one the user replied to), then walking the store newest→oldest,
// same sender only, stopping at that sender's first non-media message
// (their run of media is over). Other senders are skipped, not a stop.
// Returns chronological [{kind, buffer}]; download failures are counted,
// never silently swallowed into a short album without the caller knowing.
export async function collectAlbum({ quoted, store, chat, want, download }) {
  const items = [];
  const seen = new Set();
  let failed = 0;
  const sender = quoted?.key?.participant || chat;
  const take = async (envelope, media) => {
    const key = mediaKeyOf(media.node);
    if (key && seen.has(key)) return;
    if (key) seen.add(key);
    const buf = await download(envelope).catch(() => null);
    if (Buffer.isBuffer(buf) && buf.length)
      items.push({ kind: media.kind, buffer: buf });
    else failed++;
  };
  const quotedMedia = albumMediaOf(quoted?.message);
  if (!quotedMedia) return { items, failed, quotedMedia: false };
  await take(quoted, quotedMedia);
  for (const entry of store?.recent(chat) || []) {
    if (items.length + failed >= want) break;
    if (entry.id === quoted.key.id || entry.fromMe) continue;
    if (!sameUser(entry.participant || chat, sender)) continue;
    const media = albumMediaOf(entry.message);
    if (!media) break; // same sender said something else: run ended
    await take({ key: { remoteJid: chat, id: entry.id,
      ...(entry.participant ? { participant: entry.participant } : {}) },
      message: entry.message }, media);
  }
  items.reverse();
  return { items, failed, quotedMedia: true };
}

// Send the album: parent albumMessage first, then each child prepared,
// viewOnce-flagged, associated (MEDIA_ALBUM + parent key + index) and
// relayed in order with spacing so clients group them.
export async function sendVoAlbum({ sock, send, chat, items, prepare, generate,
  sleep = ms => new Promise(r => setTimeout(r, ms)), spacingMs = 400 }) {
  const images = items.filter(i => i.kind === 'image').length;
  const videos = items.length - images;
  const parent = await (send || ((c, m, o) => sock.sendMessage(c, m, o)))(chat,
    { album: { expectedImageCount: images, expectedVideoCount: videos } });
  const parentKey = { remoteJid: chat, id: parent.key.id,
    ...(parent.key.participant ? { participant: parent.key.participant } : {}) };
  for (let i = 0; i < items.length; i++) {
    const { kind, buffer } = items[i];
    const prepared = await prepare({ [kind]: buffer },
      { upload: sock.waUploadToServer });
    const node = prepared[`${kind}Message`];
    node.viewOnce = true;
    const content = { [`${kind}Message`]: node,
      messageContextInfo: { messageAssociation: {
        associationType: MEDIA_ALBUM, parentMessageKey: parentKey,
        messageIndex: i } } };
    const msg = generate(chat, content, { userJid: sock.user.id });
    await sock.relayMessage(chat, msg.message, { messageId: msg.key.id });
    if (spacingMs && i < items.length - 1) await sleep(spacingMs);
  }
  return { parentKey, images, videos };
}
