// Native interactive quick-reply buttons (Baileys proto, zero deps).
// Replies declare buttons as strings ('.clockin') or {label,id}; adapter
// renders real tappable buttons, text footer stays the honest fallback
// when a client/relay refuses interactive messages.
export const normButtons = (buttons = []) => buttons.slice(0, 4).map(b =>
  typeof b === 'string' ? { label: b, id: b } : { label: b.label || b.id, id: b.id })
  .filter(b => b.id);

export function interactiveContent(text, buttons, mentions = []) {
  const btns = normButtons(buttons);
  if (!btns.length) return null;
  return {
    interactiveMessage: {
      body: { text },
      footer: { text: '✦ Think Creativity · Think Peace ✦' },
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
