// Group member label + admin badge (shape credited: Silent Tech).
// Baileys 7.3 proto natively carries MemberLabel.showAdminBadge (field 3)
// and ProtocolMessage type 30 GROUP_MEMBER_LABEL_CHANGE, and relayMessage
// accepts additionalNodes — so no encode monkeypatch is needed; Baileys'
// own updateMemberLabel just doesn't expose the badge flag.
export function parseAdminBadge(arg = '') {
  const parts = String(arg).trim().split(/\s+/).filter(Boolean);
  let on = true;
  if (parts[0] && /^(on|off)$/i.test(parts[0])) on = parts.shift().toLowerCase() === 'on';
  return { on, label: parts.length ? parts.join(' ') : undefined };
}

export function buildAdminBadge({ on = true, label = 'PEACE', timestamp } = {}) {
  return {
    message: {
      protocolMessage: {
        type: 30, // GROUP_MEMBER_LABEL_CHANGE
        memberLabel: {
          label: String(label ?? '').slice(0, 30), // Baileys caps labels at 30
          labelTimestamp: timestamp ?? Math.floor(Date.now() / 1000),
          showAdminBadge: !!on,
        },
      },
    },
    options: {
      additionalNodes: [{
        tag: 'meta',
        attrs: { tag_reason: 'user_update', appdata: 'member_tag' },
        content: undefined,
      }],
    },
  };
}
