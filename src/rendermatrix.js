// Client-render matrix (Batch 1 item 2): ONE selector for the shape
// each surface must take so Android/iOS/Web actually render it, with
// the fallback ladder when a client refuses. The laws were learned
// live (2026-12-31 / 2027-01-01) and were scattered across
// nativecard/buttons/pollv6/docthumb/voicewave/products — this is
// the central declaration those modules and the adapter read from,
// so a shape fix lands everywhere at once.
//
// Laws:
// - Card: UNWRAPPED interactiveMessage (viewOnce-wrapped is blocked
//   on Web/iOS), nativeFlowMessage messageVersion=1, biz node
//   native_flow v=9 name=mixed (quick_reply under v2 = invisible),
//   bot node in DMs only. Ladder: interactive → relay card →
//   direct media+caption → text. Relay-accepted is not rendered.
// - Poll: plain poll shape by default (renders everywhere); V6
//   only when an extended feature (hide/add/ends/quote) is used —
//   V6 shows couldn't-load without the rollout.
// - Doc: jpegThumbnail ≤16KB or clients drop the preview; oversize
//   thumb is dropped, never sent broken.
// - Voice: mono Ogg Opus 16kHz, 60ms packets, ptt — iPhone refuses
//   48kHz/20ms encodes.
// - List: native list → quick-reply buttons → text (Web list
//   rendering is the flaky rung).
// - Catalog: native product list ONLY with real business-catalog
//   ids; invented ids render broken tiles, so showcase card instead.
// - Channel (newsletter): plain posts only — no interactive, poll,
//   list or catalog shape ever goes to a channel.
import { bizNodesFor, isChannelJid } from './nativecard.js';

export const RENDER_LAW = {
  cardMessageVersion: 1,
  cardWrapped: false,
  bizNativeFlowVersion: '9',
  bizNativeFlowName: 'mixed',
  docThumbMaxBytes: 16 * 1024,
  voiceSampleRate: 16000,
  voiceFrameMs: 60,
  voiceChannels: 1,
  voiceMimetype: 'audio/ogg; codecs=opus',
};

// surface: card|poll|doc|voice|list|catalog|text
// Returns the shape to send + ordered fallback ladder. Pure, no I/O.
export function renderShape({ surface = 'text', chat = '',
  extended = false, hasRealCatalog = false, thumbBytes = 0 } = {}) {
  const channel = isChannelJid(chat);
  if (channel && surface !== 'text')
    return { surface, shape: 'channel-text', wrapped: false,
      fallback: ['text'],
      note: 'channels accept plain posts only' };
  switch (surface) {
    case 'card':
      return { surface, shape: 'interactive-card', wrapped: false,
        messageVersion: RENDER_LAW.cardMessageVersion,
        nodes: bizNodesFor(chat),
        fallback: ['relay-card', 'direct-media', 'text'] };
    case 'poll':
      return extended
        ? { surface, shape: 'poll-v6', wrapped: false,
            fallback: ['plain-poll', 'text'],
            note: 'extended features only; plain is the safe shape' }
        : { surface, shape: 'plain-poll', wrapped: false,
            fallback: ['text'] };
    case 'doc':
      return { surface, shape: 'document', wrapped: false,
        thumb: thumbBytes > 0 && thumbBytes <= RENDER_LAW.docThumbMaxBytes
          ? 'kept' : thumbBytes > RENDER_LAW.docThumbMaxBytes
            ? 'dropped-oversize' : 'none',
        thumbMaxBytes: RENDER_LAW.docThumbMaxBytes,
        fallback: ['direct-media', 'text'] };
    case 'voice':
      return { surface, shape: 'voice-note', wrapped: false, ptt: true,
        sampleRate: RENDER_LAW.voiceSampleRate,
        frameMs: RENDER_LAW.voiceFrameMs,
        channels: RENDER_LAW.voiceChannels,
        mimetype: RENDER_LAW.voiceMimetype,
        fallback: ['audio-file', 'text'] };
    case 'list':
      return { surface, shape: 'native-list', wrapped: false,
        nodes: bizNodesFor(chat), fallback: ['buttons', 'text'] };
    case 'catalog':
      return hasRealCatalog
        ? { surface, shape: 'native-catalog', wrapped: false,
            nodes: bizNodesFor(chat), fallback: ['showcase-card', 'text'] }
        : { surface, shape: 'showcase-card', wrapped: false,
            fallback: ['text'],
            note: 'no real catalog ids — invented ids render broken' };
    default:
      return { surface: 'text', shape: 'text', wrapped: false,
        fallback: [] };
  }
}

// Classify an outbound Baileys content object into a ledger/render
// kind. Returns null for control payloads (react/delete/pin) that
// are not deliveries a human reads.
export function contentKind(content) {
  if (!content || typeof content !== 'object') return null;
  if (content.react || content.delete || content.pin) return null;
  if (content.interactive) return 'card';
  if (content.poll) return 'poll';
  if (content.document) return 'doc';
  if (content.audio) return content.ptt ? 'voice' : 'audio';
  if (content.image) return 'image';
  if (content.video) return 'video';
  if (content.sticker) return 'sticker';
  if (content.text || content.caption) return 'text';
  return 'other';
}
