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
  // State doors first: `.adminbadge status` used to set the label to
  // the word "status" and turn the badge ON; `clear` likewise wore
  // the word instead of removing the tag. A literal label stays
  // reachable explicitly: `.adminbadge on status`.
  if (parts.length === 1 && /^status$/i.test(parts[0])) return { status: true };
  if (parts.length === 1 && /^(clear|remove|none)$/i.test(parts[0]))
    return { clear: true, on: false, label: '' };
  let on = true;
  if (parts[0] && /^(on|off)$/i.test(parts[0])) on = parts.shift().toLowerCase() === 'on';
  if (parts[0] && GOLD_PRESETS[parts[0].toLowerCase()]) {
    const preset = parts.shift().toLowerCase();
    // Explicit off wins: `off gold` hid nothing before — the preset
    // forced on:true, so asking to hide wore the gold label instead.
    return { on, label: GOLD_PRESETS[preset](parts.join(' ') || undefined) };
  }
  return { on, label: parts.length ? clean(parts.join(' '), 30) : undefined };
}

// Per-group badge state, persisted in db.settings so off -> on (and
// bare/on with no label) restores the label the owner actually set
// instead of the adapter default overwriting a gold/custom label
// with PEACE. Bounded: at most 500 groups, label cleaned to 30.
const MAX_BADGE_GROUPS = 500;
const badgeStore = db => {
  if (!db || typeof db !== 'object') return null;
  db.settings ??= {};
  if (!db.settings.adminBadges || typeof db.settings.adminBadges !== 'object'
      || Array.isArray(db.settings.adminBadges)) db.settings.adminBadges = {};
  return db.settings.adminBadges;
};
export function readAdminBadge(db, chat) {
  const store = db?.settings?.adminBadges;
  const rec = store && typeof store === 'object' && !Array.isArray(store) ? store[chat] : null;
  if (!rec || typeof rec !== 'object') return null;
  return { on: !!rec.on, label: typeof rec.label === 'string' ? clean(rec.label, 30) : undefined };
}
export function recordAdminBadge(db, chat, { on = true, label } = {}) {
  const store = badgeStore(db);
  if (!store || !chat) return false;
  if (!(chat in store) && Object.keys(store).length >= MAX_BADGE_GROUPS) return false;
  store[chat] = { on: !!on, ...(label !== undefined ? { label: clean(label, 30) } : {}) };
  return true;
}
export function clearAdminBadge(db, chat) {
  const store = badgeStore(db);
  if (store && chat) delete store[chat];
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
