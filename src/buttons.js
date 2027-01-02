// Native interactive quick-reply buttons (Baileys 7.3.1, zero deps).
// Replies declare buttons as strings ('.clockin') or {label,id}, or
// choices [{label,cmd}] (choices.js). Adapter sends the verified
// Baileys shape sock.sendMessage(chat, {interactive:{body, footer,
// header:{image}, nativeFlow:{buttons:[{type:'quick_reply',id,text}]}}})
// — lib/Types/Interactive.d.ts in 7.3.1; quick replies cap at 10
// (MAX_QUICK_REPLY_BUTTONS in lib/Utils/interactive-messages.js).
// Fallbacks stay honest: text footer lists the commands, registered
// choices answer 1️⃣-4️⃣ reactions / poll votes when a client refuses
// interactive rendering.
import { buttonLabel } from './nextactions.js';
export const MAX_BUTTONS = 10;
export const BUTTON_FOOTER = '✦ Think Creativity · Think Peace ✦';
// Same payload law as nativecard.js (serverroute3 residual): user-
// influenced label/title/body/id/mentions never relay raw — bidi/
// control stripped, bounds enforced, foreign mentions dropped,
// ids bounded 256 (tap ids oversize rejected, never sliced into a different command).
const cleanText = (v, cap) => {
  let t = String(v ?? '')
    .replace(/[\u0000-\u001f\u007f-\u009f\u061c\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g, ' ')
    .replace(/\s+/g, ' ').trim();
  if (t.length > cap) { t = t.slice(0, cap); if (/[\ud800-\udbff]$/.test(t)) t = t.slice(0, -1); }
  return t;
};
const truncBody = t => {
  const s = String(t ?? '');
  if (s.length <= 4096) return s;
  let cut = s.slice(0, 4096 - 14);
  if (/[\ud800-\udbff]$/.test(cut)) cut = cut.slice(0, -1);
  return cut + '… (truncated)';
};
const cleanId = (v, rejectLong = false) => {
  if (typeof v !== 'string') return '';
  const id = v.replace(/[\u0000-\u001f\u007f-\u009f\u061c\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g, '').trim();
  return !id || (rejectLong && id.length > 256) ? '' : id.slice(0, 256);
};
const cleanMentions = mentions => [...new Set((Array.isArray(mentions) ? mentions : [])
  .map(j => typeof j === 'string' ? j.replace(/^(\d+):\d+@/, '$1@') : '')
  .filter(j => /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}@s\.whatsapp\.net$/.test(j)
    || /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}@lid$/.test(j)))].slice(0, 50);
// Header media law mirrors channelPayload: real Buffer, normalized
// mime, svg never rides, 16MB bound — else null so the direct
// media path sends it instead of buttons claiming/dropping it.
const headerFor = reply => {
  const m = reply?.media;
  if (!m) return { header: undefined, claim: true };
  // Native-card law (Stephanie directive): a card flagged nativeCard
  // renders valid in the bubble — body + buttons — never as a
  // tappable SVG-turned-PNG image with its buttons dropped. The
  // dense body already carries every figure the SVG drew, so the
  // SVG header is omitted and the card claims. Non-native SVG
  // replies (slot/scene/moment art) keep the direct image path.
  if (reply.nativeCard && String(m.mimetype || '').toLowerCase().split(';')[0].trim() === 'image/svg+xml')
    return { header: undefined, claim: true };
  const mime = String(m.mimetype || '').toLowerCase().split(';')[0].trim();
  const kind = mime.startsWith('image/') && mime !== 'image/svg+xml' ? 'image'
    : mime.startsWith('video/') ? 'video' : null;
  if (!kind || !Buffer.isBuffer(m.buffer) || m.buffer.length > 16e6)
    return { header: undefined, claim: false };
  return { claim: true, header: {
    title: cleanText(reply.cardTitle, 80) || '🥷🏼 Peace-xmd',
    hasMediaAttachment: true, [kind]: m.buffer } };
};


// Label law: meaning, never raw command (payload id unchanged).
export const normButtons = (buttons = []) => {
  const seen = new Set(); const out = [];
  for (const b of (Array.isArray(buttons) ? buttons : [])) {
    const id = cleanId(typeof b === 'string' ? b : b?.id, true);
    if (!id || seen.has(id)) continue;
    seen.add(id);
    const raw = typeof b === 'string' ? '' : cleanText(b?.label || b?.text, 40);
    out.push({ label: raw && !raw.startsWith('.') ? raw : cleanText(buttonLabel(id), 40), id });
    if (out.length >= MAX_BUTTONS) break;
  }
  return out;
};

// Buttons a reply wants, from explicit buttons or its choices.
export const replyButtons = reply => normButtons(
  reply?.buttons?.length ? reply.buttons
    : (Array.isArray(reply?.choices) ? reply.choices : []).map(c => ({ label: c?.label, id: c?.cmd })));

// Quick list-menu (Stephanie directive: shop/economy/help list
// doors): reply.list {title, sections:[{title, rows:[{id,title,
// description}]}]} rides as ONE single_select native-flow button
// ahead of quick replies. Same payload law: ids bounded/rejected
// oversize, titles/descriptions cleaned+capped, rows capped at
// the WhatsApp list limit (10), junk rows dropped, never echoed.
export const normList = list => {
  if (!list || typeof list !== 'object' || !Array.isArray(list.sections)) return null;
  const seen = new Set(); const sections = []; let rows = 0;
  for (const sec of list.sections.slice(0, 10)) {
    if (!sec || typeof sec !== 'object' || !Array.isArray(sec.rows)) continue;
    const out = [];
    for (const r of sec.rows) {
      if (rows >= 10) break;
      const id = cleanId(typeof r === 'string' ? r : r?.id, true);
      if (!id || seen.has(id)) continue;
      seen.add(id); rows++;
      out.push({ id, title: cleanText(r?.title || buttonLabel(id), 60) || cleanText(buttonLabel(id), 60),
        ...(cleanText(r?.description, 80) ? { description: cleanText(r.description, 80) } : {}) });
    }
    if (out.length) sections.push({ title: cleanText(sec.title, 60) || 'Options', rows: out });
  }
  if (!sections.length) return null;
  return { type: 'single_select', text: cleanText(list.title, 40) || '📋 Open list', sections };
};
// Anti-mix law (live 2027-01-01): single_select + quick_reply in
// ONE native-flow message renders "couldn't load" on WhatsApp Web
// (.menu first live after list-menus landed). A list rides ALONE;
// when a reply declares quick doors too, the proven quick shape
// wins and the list is dropped — never a mixed message.
export const flowListOf = reply =>
  replyButtons(reply).length ? null : normList(reply?.list);
const flowButtons = reply => {
  const list = flowListOf(reply);
  return [...(list ? [list] : []),
    ...replyButtons(reply).map(b => ({ type: 'quick_reply', id: b.id, text: b.label }))];
};

// sendMessage content for a reply, or null when it has no buttons.
// Image/video media rides as the interactive header (menu art +
// buttons in ONE message — the live .help bug was media replies
// skipping native buttons entirely).
export function interactivePayload(reply, mentions = []) {
  const btns = flowButtons(reply);
  if (!btns.length || !reply?.text) return null;
  const { header, claim } = headerFor(reply);
  if (!claim) return null;
  const ms = cleanMentions(mentions);
  return {
    interactive: {
      body: truncBody(reply.text),
      footer: BUTTON_FOOTER,
      ...(header ? { header } : {}),
      nativeFlow: { buttons: btns },
    },
    ...(ms.length ? { mentions: ms } : {}),
  };
}

// Proto-level content (relayMessage path, kept for callers/tests that
// build raw proto). Same quick_reply buttonParamsJson shape Baileys
// 7.3.1 generates internally.
export function interactiveContent(text, buttons, mentions = []) {
  const btns = normButtons(buttons);
  if (!btns.length) return null;
  const ms = cleanMentions(mentions);
  return {
    interactiveMessage: {
      body: { text: truncBody(text) },
      footer: { text: BUTTON_FOOTER },
      nativeFlowMessage: {
        messageVersion: 1,
        buttons: btns.map(b => ({
          name: 'quick_reply',
          buttonParamsJson: JSON.stringify({ display_text: b.label, id: b.id }),
        })),
        messageParamsJson: '',
      },
      contextInfo: ms.length ? { mentionedJid: ms } : undefined,
    },
  };
}

// Menu doors: labelled native buttons + reaction choices (first four).
// One declaration shared by menucard + registry so they cannot drift.
export const menuDoors = (prefix = '.') => [
  { label: '🌌 Galaxy', id: `${prefix}menu galaxy` },
  { label: '💰 Economy', id: `${prefix}menu economy` },
  { label: '📈 Trading desk', id: `${prefix}desk` },
  { label: '🎮 Games', id: `${prefix}menu games` },
  { label: '🏠 House', id: `${prefix}house` },
  { label: '📡 Channel', id: `${prefix}channel` },
  { label: '📋 All commands', id: `${prefix}menu all` },
];
export const menuChoices = (prefix = '.') =>
  menuDoors(prefix).slice(0, 4).map(b => ({ label: b.label, cmd: b.id }));

// A tapped button arrives as interactiveResponseMessage (native flow) or
// legacy buttons/template replies — all resolve to the command id.
export function buttonTapId(message) {
  const nf = message?.interactiveResponseMessage?.nativeFlowResponseMessage;
  if (nf?.paramsJson) {
    try { return cleanId(JSON.parse(nf.paramsJson).id, true); } catch { return ''; }
  }
  return cleanId(message?.buttonsResponseMessage?.selectedButtonId
    || message?.templateButtonReplyMessage?.selectedId
    || message?.listResponseMessage?.singleSelectReply?.selectedRowId || '', true);
}

// Native card flow (owner live 2026-12-31 19:13): ONE interactive
// message carrying media header + dense body + footer + ALL buttons.
// The separate "⚡ Quick Actions" message duplicated the card's own
// buttons — removed. Returns [cardPayload, null] or null.
// Adapter falls back to direct image + caption if either send throws.
export function nativeCardPayloads(reply, mentions = []) {
  if (!reply?.nativeCard || !reply.text) return null;
  const btns = flowButtons(reply);
  if (!btns.length) return null; // no buttons = no card; direct path
  const { header, claim } = headerFor(reply);
  if (!claim) return null;
  const ms = cleanMentions(mentions);
  const card = { interactive: {
      header: header || { title: cleanText(reply.cardTitle, 80) || '🥷🏼 Peace-xmd', hasMediaAttachment: false },
      body: truncBody(reply.text), footer: BUTTON_FOOTER,
      nativeFlow: { buttons: btns } },
    ...(ms.length ? { mentions: ms } : {}) };
  return [card, null];
}
