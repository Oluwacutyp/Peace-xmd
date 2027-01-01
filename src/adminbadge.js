// Group member label + admin badge (shape credited: Silent Tech).
// Baileys 7.3 proto natively carries MemberLabel.showAdminBadge (field 3)
// and ProtocolMessage type 30 GROUP_MEMBER_LABEL_CHANGE, and relayMessage
// accepts additionalNodes — so no encode monkeypatch is needed; Baileys'
// own updateMemberLabel just doesn't expose the badge flag.
// Gold identity in the member list: WhatsApp gives no colour control over
// names/labels, so gold is carried by glyphs that render gold everywhere —
// crown/sparkle emoji + mathematical fraktur letters. Honest ceiling: the
// label TEXT is styled, WhatsApp still owns the colour.

const BAD = /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g;
const clean = (s, cap) => { const t = String(s ?? '').replace(BAD, '').replace(/\s+/g, ' ').trim();
  return [...t].slice(0, cap).join(''); };

const FRAKTUR = { A:'𝔄',B:'𝔅',C:'ℭ',D:'𝔇',E:'𝔈',F:'𝔉',G:'𝔊',H:'ℌ',I:'ℑ',J:'𝔍',K:'𝔎',L:'𝔏',M:'𝔐',N:'𝔑',O:'𝔒',P:'𝔓',Q:'𝔔',R:'ℜ',S:'𝔖',T:'𝔗',U:'𝔘',V:'𝔙',W:'𝔚',X:'𝔛',Y:'𝔜',Z:'ℨ' };
export function goldLabel(name = 'PEACE') {
  const styled = [...String(name).toUpperCase()].map(c => FRAKTUR[c] || c).join('');
  return [...`👑 ${styled} ✨`].slice(0, 30).join('');
}
export const GOLD_PRESETS = {
  gold: name => goldLabel(name || 'PEACE'),
  crown: name => [...`👑 ${name || 'PEACE'} 👑`].slice(0, 30).join(''),
  royal: name => [...`⚜️ ${name || 'PEACE'} ⚜️`].slice(0, 30).join(''),
};

export function parseAdminBadge(arg = '') {
  const parts = String(arg).trim().split(/\s+/).filter(Boolean);
  let on = true;
  if (parts[0] && /^(on|off)$/i.test(parts[0])) on = parts.shift().toLowerCase() === 'on';
  if (parts[0] && GOLD_PRESETS[parts[0].toLowerCase()]) {
    const preset = parts.shift().toLowerCase();
    return { on: true, label: GOLD_PRESETS[preset](parts.join(' ') || undefined) };
  }
  return { on, label: parts.length ? clean(parts.join(' '), 30) : undefined };
}

export function buildAdminBadge({ on = true, label = 'PEACE', timestamp } = {}) {
  return {
    message: {
      protocolMessage: {
        type: 30, // GROUP_MEMBER_LABEL_CHANGE
        memberLabel: {
          label: clean(label, 30), // cleaned, 30 code points, never split a surrogate pair
          labelTimestamp: Number.isFinite(timestamp) && timestamp > 0 ? Math.floor(timestamp) : Math.floor(Date.now() / 1000),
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
