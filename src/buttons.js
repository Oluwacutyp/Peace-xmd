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
export const MAX_BUTTONS = 10;
export const BUTTON_FOOTER = '✦ Think Creativity · Think Peace ✦';

export const normButtons = (buttons = []) => buttons.slice(0, MAX_BUTTONS).map(b =>
  typeof b === 'string' ? { label: b, id: b } : { label: b.label || b.id, id: b.id })
  .filter(b => b.id);

// Buttons a reply wants, from explicit buttons or its choices.
export const replyButtons = reply => normButtons(
  reply?.buttons?.length ? reply.buttons
    : (reply?.choices || []).map(c => ({ label: c.label, id: c.cmd })));

// sendMessage content for a reply, or null when it has no buttons.
// Image/video media rides as the interactive header (menu art +
// buttons in ONE message — the live .help bug was media replies
// skipping native buttons entirely).
export function interactivePayload(reply, mentions = []) {
  const btns = replyButtons(reply);
  if (!btns.length || !reply?.text) return null;
  const m = reply.media;
  const header = m?.buffer && m.mimetype?.startsWith('image/')
    ? { image: m.buffer }
    : m?.buffer && m.mimetype?.startsWith('video/')
      ? { video: m.buffer } : undefined;
  return {
    interactive: {
      body: reply.text,
      footer: BUTTON_FOOTER,
      ...(header ? { header } : {}),
      nativeFlow: {
        buttons: btns.map(b => ({
          type: 'quick_reply', id: b.id, text: String(b.label).slice(0, 40),
        })),
      },
    },
    ...(mentions.length ? { mentions } : {}),
  };
}

// Proto-level content (relayMessage path, kept for callers/tests that
// build raw proto). Same quick_reply buttonParamsJson shape Baileys
// 7.3.1 generates internally.
export function interactiveContent(text, buttons, mentions = []) {
  const btns = normButtons(buttons);
  if (!btns.length) return null;
  return {
    interactiveMessage: {
      body: { text },
      footer: { text: BUTTON_FOOTER },
      nativeFlowMessage: {
        buttons: btns.map(b => ({
          name: 'quick_reply',
          buttonParamsJson: JSON.stringify({ display_text: b.label.slice(0, 40), id: b.id }),
        })),
        messageParamsJson: '',
      },
      contextInfo: mentions.length ? { mentionedJid: mentions } : undefined,
    },
  };
}

// Menu doors: labelled native buttons + reaction choices (first four).
// One declaration shared by menucard + registry so they cannot drift.
export const menuDoors = (prefix = '.') => [
  { label: '🍃 Jianghu', id: `${prefix}menu jianghu` },
  { label: '💰 Economy', id: `${prefix}menu economy` },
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
    try { return JSON.parse(nf.paramsJson).id || ''; } catch { return ''; }
  }
  return message?.buttonsResponseMessage?.selectedButtonId
    || message?.templateButtonReplyMessage?.selectedId
    || message?.listResponseMessage?.singleSelectReply?.selectedRowId || '';
}
