// Unified settings (Batch 1 item 10): ONE schema for every toggle —
// scope (owner/group/personal), type, modes, default — with group
// inheritance (personal > group > bot default) and personal
// override where sensible. Stores stay where they already live
// (db.settings for owner scope, db.groups[chat] for group scope,
// db.personalFocus for personal focus) so no data moves; the
// schema is the single declaration of what exists, who may write
// it, and what values are legal. .settings / .gcsettings render
// and write through here.
//
// Counter-design: settings inheritance leaking owner-only toggles
// to group admins. Owner-scope keys are NEVER read from a group
// store (a poisoned groups[chat].mode is ignored) and NEVER
// writable by a group admin — setSetting enforces scope, not the
// caller. Duplicate toggles migrate to one canonical key
// (autoSeen/readMessage → autoread; group autosticker inherits the
// bot default instead of being a second independent switch).

const plain = v => !!v && typeof v === 'object' && !Array.isArray(v);
// scope: owner = bot-wide, owner writes only.
//        group = per-group, group admins write; inherits owner
//                default when the same key exists in db.settings.
//        personal = per-person override, the person writes.
export const SETTINGS_SCHEMA = [
  // ── Owner (bot-wide) ──
  { key: 'mode', scope: 'owner', type: 'mode', modes: ['public', 'self'], default: 'public', label: 'Bot mode' },
  { key: 'prefix', scope: 'owner', type: 'text', default: '.', label: 'Command prefix' },
  { key: 'anticall', scope: 'owner', type: 'bool', default: false, label: 'Reject incoming calls' },
  { key: 'autoread', scope: 'owner', type: 'bool', default: false, label: 'Auto-read messages', legacy: ['autoSeen', 'readMessage'] },
  { key: 'autoview', scope: 'owner', type: 'bool', default: false, label: 'Auto-view statuses' },
  { key: 'autolike', scope: 'owner', type: 'bool', default: false, label: 'Auto-like statuses' },
  { key: 'chatbotpm', scope: 'owner', type: 'bool', default: false, label: 'AI auto-reply in DMs' },
  { key: 'autoai', scope: 'owner', type: 'bool', default: false, label: 'AI auto-reply when mentioned' },
  { key: 'autoreply', scope: 'owner', type: 'bool', default: true, label: 'Keyword auto-replies' },
  { key: 'stealth', scope: 'owner', type: 'bool', default: false, label: 'Stealth presence' },
  { key: 'startmessage', scope: 'owner', type: 'bool', default: false, label: 'DM owner on connect' },
  { key: 'gcevents', scope: 'owner', type: 'bool', default: true, label: 'Welcome/goodbye events' },
  { key: 'multiprefix', scope: 'owner', type: 'bool', default: false, label: 'Accept . ! / # prefixes' },
  { key: 'selfreply', scope: 'owner', type: 'bool', default: false, label: 'Bot replies to own commands' },
  { key: 'statussaver', scope: 'owner', type: 'bool', default: false, label: 'Save statuses to owner' },
  { key: 'econseason', scope: 'owner', type: 'bool', default: true, label: 'Economic seasons (price/wage/market modifiers)' },
  { key: 'pulsefx', scope: 'owner', type: 'bool', default: true, label: 'World pulse consequences (storm/festival/police ops apply)' },
  { key: 'sanctionfee', scope: 'owner', type: 'bool', default: true, label: 'Anti-alt transfer graph fees/heat' },
  { key: 'gcpresence', scope: 'owner', type: 'mode', modes: ['off', 'typing', 'recording'], default: 'off', label: 'Group presence before replies' },
  // ── Group (admins write, inherit bot default where present) ──
  { key: 'antilink', scope: 'group', type: 'mode', modes: ['off', 'warn', 'delete', 'kick'], default: 'off', label: 'Anti-link' },
  { key: 'antibadword', scope: 'group', type: 'bool', default: false, label: 'Anti-badword' },
  { key: 'antitag', scope: 'group', type: 'bool', default: false, label: 'Anti-tag' },
  { key: 'antistatusmention', scope: 'group', type: 'bool', default: false, label: 'Anti status-mention' },
  { key: 'antidelete', scope: 'group', type: 'bool', default: false, label: 'Anti-delete' },
  { key: 'antiedit', scope: 'group', type: 'bool', default: false, label: 'Anti-edit' },
  { key: 'antipromote', scope: 'group', type: 'bool', default: false, label: 'Anti-promote' },
  { key: 'antidemote', scope: 'group', type: 'bool', default: false, label: 'Anti-demote' },
  { key: 'antiviewonce', scope: 'group', type: 'bool', default: false, label: 'Anti view-once' },
  { key: 'antispam', scope: 'group', type: 'bool', default: false, label: 'Anti-spam' },
  { key: 'antibot', scope: 'group', type: 'bool', default: false, label: 'Anti-bot' },
  { key: 'antisticker', scope: 'group', type: 'bool', default: false, label: 'Anti-sticker' },
  { key: 'antitagadmin', scope: 'group', type: 'bool', default: false, label: 'Anti tag-admin' },
  { key: 'autosticker', scope: 'group', type: 'bool', default: false, label: 'Auto-sticker images', inheritOwner: true },
  { key: 'welcome', scope: 'group', type: 'bool', default: false, label: 'Welcome messages' },
  { key: 'goodbye', scope: 'group', type: 'bool', default: false, label: 'Goodbye messages' },
  { key: 'onlyadmin', scope: 'group', type: 'bool', default: false, label: 'Only admins command' },
  { key: 'bangroup', scope: 'group', type: 'bool', default: false, label: 'Group banned from bot' },
  { key: 'worldMode', scope: 'group', type: 'mode', modes: ['blend', 'real', 'cultivation'], default: 'blend', label: 'World mode' },
  { key: 'warnLimit', scope: 'group', type: 'number', default: 3, label: 'Warnings before kick' },
  { key: 'aiTokens', scope: 'group', type: 'mode', modes: ['off', 'admins', 'everyone'], default: 'admins', label: 'AI research tokens (finder always zero-token)' },
  { key: 'assistantMemory', scope: 'group', type: 'bool', default: false, label: 'Assistant group memory (consent)' },
  { key: 'emphasis', scope: 'group', type: 'mode', modes: ['galaxy', 'military', 'yoruba', 'business', 'gaming', 'quiet'], default: 'galaxy', label: 'Group focus', personalKey: 'emphasis' },
  // ── Personal (the person writes, overrides group) ──
  { key: 'focus', scope: 'personal', type: 'mode', modes: ['galaxy', 'military', 'yoruba', 'business', 'gaming', 'quiet'], default: 'galaxy', label: 'Personal focus' },
  { key: 'compact', scope: 'personal', type: 'bool', default: false, label: 'Compact replies', accessKey: 'compact' },
  { key: 'largetext', scope: 'personal', type: 'bool', default: false, label: 'Large-text replies', accessKey: 'largeText' },
  { key: 'audioreply', scope: 'personal', type: 'bool', default: false, label: 'Audio replies (opt-in)', accessKey: 'audioReply' },
  { key: 'reducedbuttons', scope: 'personal', type: 'bool', default: false, label: 'Reduced buttons', accessKey: 'reducedButtons' },
  { key: 'language', scope: 'personal', type: 'mode', modes: ['en', 'yo', 'pcm', 'ha', 'ig'], default: 'en', label: 'Language', accessKey: 'language' },
];

// Keys are unique case-insensitively; doors lowercase user input,
// which used to make camelCase keys (warnLimit/worldMode/aiTokens/
// assistantMemory) unreachable from .gcsettings.
const BY_KEY = new Map(SETTINGS_SCHEMA.map(s => [s.key.toLowerCase(), s]));
export const settingDef = key =>
  BY_KEY.get(String(key || '').toLowerCase()) || null;

// The real door for a key, by scope. .settings used to write
// group keys into db.groups[<DM jid>] (a phantom group) and
// personal keys for the owner only, calling both bot-wide;
// .gcsettings sent personal keys to .settings; and keys with no
// direct command (.econseason/.warnLimit/.compact) answered
// Unknown command. Every door names the one that owns the key.
// Extra owner variables carry no scope — they are owner keys.
export const settingDoor = def => !def.scope || def.scope === 'owner'
  ? `.settings ${def.key} <value>`
  : def.scope === 'group' ? `.gcsettings ${def.key} <value>`
  : def.key === 'focus' ? '.focus me <profile>'
  : def.key === 'language' ? '.access language <code>'
  : `.access ${def.key === 'reducedbuttons' ? 'reduced' : def.key} on|off`;

// Join guard country code: a real antiforeign code wins, real
// antifake (=== true) means +234. Junk strings are truthy, so
// antiforeign:'off' used to remove EVERY joiner (no number
// starts with 'off') while the .antiforeign door said off, and
// antifake:'off' removed every non-234 joiner.
// Sudo/banned lists: a legacy/corrupt store may hold a bare
// string, an object, or junk entries. A string's .includes is a
// SUBSTRING match -- sudo merely containing a member's JID
// granted owner commands, a group banned string removed that
// member -- while .map/.push/.filter crashed the list doors and
// an object crashed every command. One reader: a real JID
// string is one entry, an array keeps its real JID entries
// (deduped), anything else is nobody.
export const jidList = v => [...new Set(
  (Array.isArray(v) ? v : typeof v === 'string' ? [v] : [])
    .filter(x => typeof x === 'string'
      && /^[^\s@]+@(s\.whatsapp\.net|lid)$/.test(x)))];

export const joinCountryCode = g =>
  /^[1-9]\d{0,3}$/.test(String(g?.antiforeign || ''))
    ? String(g.antiforeign)
    : g?.antifake === true ? '234' : null;

// Owner-settings exact shapes (next91): junk prefix (object /
// 5000-char) crashed every command at prefix.replace and
// walled boards; junk mode walled .stats/.ping and resolved
// raw; junk autobio/aiProviders walled their doors. Writers
// only ever store: prefix 1-2 non-space chars, mode
// public|self, autobio one line <=120 or null, aiProviders
// off|deduped provider list. Readers heal to defaults.
export const prefixOf = db => {
  const v = db?.settings?.prefix;
  return typeof v === 'string' && v.length >= 1 && v.length <= 2
    && !/\s/.test(v) ? v : '.';
};
export const modeOf = db =>
  db?.settings?.mode === 'self' ? 'self' : 'public';
export const autobioOf = db => {
  const v = db?.settings?.autobio;
  return typeof v === 'string' && v.trim() && v.length <= 120
    && !/[\r\n]/.test(v) ? v : null;
};
const PROVIDER_NAMES = ['groq', 'gemini', 'openrouter'];
export const aiProvidersOf = db => {
  const v = db?.settings?.aiProviders;
  if (v === 'off') return 'off';
  if (typeof v !== 'string') return null;
  const parts = v.split(',');
  return parts.length && parts.every(x => PROVIDER_NAMES.includes(x))
    && new Set(parts).size === parts.length ? v : null;
};

// Fold duplicate/legacy toggles into canonical keys. Idempotent;
// returns names migrated. Data already canonical is untouched.
export function migrateSettings(db) {
  const migrated = [];
  // Record junk containers (bare string settings/groups) crashed
  // load and every command; reset to empty maps, group records
  // that are not plain objects to empty group stores.
  if (!plain(db.settings)) { db.settings = {}; migrated.push('settings:junk->default'); }
  if (!plain(db.groups)) { db.groups = {}; migrated.push('groups:junk->default'); }
  for (const [chat, g] of Object.entries(db.groups))
    if (!plain(g)) { db.groups[chat] = {}; migrated.push('group:junk->default'); }
  if (db.accessPrefs !== undefined && !plain(db.accessPrefs)) db.accessPrefs = {};
  if (db.personalFocus !== undefined && !plain(db.personalFocus)) db.personalFocus = {};
  for (const def of SETTINGS_SCHEMA) {
    for (const legacy of def.legacy || []) {
      if (db.settings[legacy] !== undefined) {
        if (db.settings[def.key] === undefined)
          db.settings[def.key] = db.settings[legacy];
        delete db.settings[legacy];
        migrated.push(`${legacy}->${def.key}`);
      }
    }
  }
  // Legacy junk strings ("off"/"banana") stored by old doors are
  // truthy: direct doors read ON, .getvar showed the raw string,
  // strict readers (selfreply === true) read OFF. Drop non-bool
  // values for bool keys so every door reads the schema default.
  for (const def of [...SETTINGS_SCHEMA.filter(s =>
      s.scope === 'owner'), ...EXTRA_VARIABLES]) {
    if (def.type === 'bool' && db.settings[def.key] !== undefined
        && typeof db.settings[def.key] !== 'boolean') {
      delete db.settings[def.key];
      migrated.push(`${def.key}:junk->default`);
    }
  }
  // Owner text/mode shapes: junk prefix/mode/autobio/
  // aiProviders/statusReact* drop to schema defaults.
  if (db.settings.prefix !== undefined
      && prefixOf(db) !== db.settings.prefix) {
    delete db.settings.prefix;
    migrated.push('prefix:junk->default');
  }
  if (db.settings.mode !== undefined
      && !['public', 'self'].includes(db.settings.mode)) {
    delete db.settings.mode;
    migrated.push('mode:junk->default');
  }
  if (db.settings.autobio !== undefined
      && db.settings.autobio !== null && !autobioOf(db)) {
    delete db.settings.autobio;
    migrated.push('autobio:junk->default');
  }
  if (db.settings.aiProviders !== undefined && !aiProvidersOf(db)) {
    delete db.settings.aiProviders;
    migrated.push('aiProviders:junk->default');
  }
  if (db.settings.statusReactMode !== undefined
      && !['content', 'random', 'fixed']
        .includes(db.settings.statusReactMode)) {
    delete db.settings.statusReactMode;
    migrated.push('statusReactMode:junk->default');
  }
  if (db.settings.statusReactEmoji !== undefined
      && !isEmojiToken(db.settings.statusReactEmoji)) {
    delete db.settings.statusReactEmoji;
    migrated.push('statusReactEmoji:junk->default');
  }
  // Same junk in a GROUP store is worse: bangroup:'off' and
  // onlyadmin:'banana' are truthy, so the engine silently
  // dropped every member command in a group never banned, the
  // board showed them ON, and antilinkkick:'off' derived KICK.
  // Drop invalid group values (bool/mode/number + the legacy
  // antilink booleans) so doors, board and readers agree.
  const groupDefs = SETTINGS_SCHEMA.filter(s => s.scope === 'group'
    && s.key !== 'antilink');
  for (const g of Object.values(db.groups || {})) {
    if (!g || typeof g !== 'object') continue;
    for (const def of groupDefs) {
      if (g[def.key] !== undefined && !validValue(def, g[def.key])) {
        delete g[def.key];
        migrated.push(`group.${def.key}:junk->default`);
      }
    }
    for (const k of ['antilink', 'deletelinks', 'antilinkkick']) {
      if (g[k] !== undefined && typeof g[k] !== 'boolean') {
        delete g[k];
        migrated.push(`group.${k}:junk->default`);
      }
    }
    if (g.antilinkMode !== undefined
        && !['off', 'warn', 'delete', 'kick'].includes(g.antilinkMode)) {
      delete g.antilinkMode;
      migrated.push('group.antilinkMode:junk->default');
    }
    // Non-schema group toggles carry the same junk: antifake/
    // antigm/antigst/amute 'off' read ON at their doors, and
    // antiforeign 'off' removed every joiner at the join guard.
    for (const k of ['antifake', 'antigm', 'antigst', 'amute']) {
      if (g[k] !== undefined && typeof g[k] !== 'boolean') {
        delete g[k];
        migrated.push(`group.${k}:junk->default`);
      }
    }
    if (g.antiforeign !== undefined && g.antiforeign !== null
        && !/^[1-9]\d{0,3}$/.test(String(g.antiforeign))) {
      delete g.antiforeign;
      migrated.push('group.antiforeign:junk->default');
    }
  }
  // accessPrefs junk ('off'/'banana') is truthy: every access
  // preference read ON. Drop non-bool/invalid-language values.
  for (const prefs of Object.values(db.accessPrefs || {})) {
    if (!prefs || typeof prefs !== 'object') continue;
    for (const k of ['compact', 'largeText', 'audioReply',
      'reducedButtons']) {
      if (prefs[k] !== undefined && typeof prefs[k] !== 'boolean') {
        delete prefs[k];
        migrated.push(`accessPrefs.${k}:junk->default`);
      }
    }
    if (prefs.language !== undefined
        && !['en', 'yo', 'pcm', 'ha', 'ig'].includes(prefs.language)) {
      delete prefs.language;
      migrated.push('accessPrefs.language:junk->default');
    }
  }
  // Sudo/banned/personalFocus stored shapes (see jidList):
  // normalize at load so no reader meets a string/object list,
  // and drop focus values that are not real profiles
  // ('constructor' passed PROFILES[] prototype lookup).
  for (const k of ['sudo', 'banned']) {
    if (db[k] !== undefined
        && JSON.stringify(db[k]) !== JSON.stringify(jidList(db[k]))) {
      db[k] = jidList(db[k]); migrated.push(`${k}:junk->list`);
    }
  }
  for (const g of Object.values(db.groups || {})) {
    if (!g || typeof g !== 'object' || g.banned === undefined)
      continue;
    if (JSON.stringify(g.banned)
        !== JSON.stringify(jidList(g.banned))) {
      g.banned = jidList(g.banned);
      migrated.push('group.banned:junk->list');
    }
  }
  const profiles = ['galaxy', 'military', 'yoruba', 'business',
    'gaming', 'quiet'];
  for (const [who, v] of Object.entries(db.personalFocus || {})) {
    if (!profiles.includes(v)) {
      delete db.personalFocus[who];
      migrated.push('personalFocus:junk->default');
    }
  }
  return migrated;
}

// A stored value is only truth if it matches the schema type:
// junk strings are truthy and used to read ON in every door.
function validValue(def, v) {
  if (def.type === 'bool') return typeof v === 'boolean';
  if (def.type === 'mode') return def.modes.includes(v);
  if (def.type === 'number')
    return Number.isInteger(v) && v >= 1 && v <= 10;
  return v !== undefined;
}

// Resolve with inheritance. Owner keys read ONLY db.settings;
// group keys read group store, then owner default (inheritOwner),
// then schema default; personal focus overrides group emphasis.
export function resolveSetting(db, key, { chat = '', from = '' } = {}) {
  const def = settingDef(key);
  if (!def) return { value: undefined, source: 'unknown', def: null };
  if (def.scope === 'owner') {
    const v = db.settings?.[def.key];
    // gcpresence stores the WhatsApp presence state
    // (composing/recording/null); the schema speaks typing/off.
    if (def.key === 'gcpresence')
      return { value: v === 'composing' ? 'typing'
        : v === 'recording' ? 'recording' : 'off',
        source: v ? 'owner' : 'default', def };
    // Legacy junk strings are truthy; bool keys read default.
    if (def.type === 'bool' && typeof v !== 'boolean')
      return { value: def.default, source: 'default', def };
    if (def.key === 'mode')
      return { value: modeOf(db),
        source: v === modeOf(db) ? 'owner' : 'default', def };
    if (def.key === 'prefix')
      return { value: prefixOf(db),
        source: v === prefixOf(db) ? 'owner' : 'default', def };
    return v !== undefined
      ? { value: v, source: 'owner', def }
      : { value: def.default, source: 'default', def };
  }
  if (def.scope === 'personal') {
    // Junk personal values read as the default, never raw:
    // compact:'off' is truthy and language:'banana' is no mode.
    const v = def.accessKey
      ? db.accessPrefs?.[from]?.[def.accessKey]
      : db.personalFocus?.[from];
    return v !== undefined && validValue(def, v)
      ? { value: v, source: 'personal', def }
      : { value: def.default, source: 'default', def };
  }
  // group scope
  if (def.personalKey && from
      && validValue(def, db.personalFocus?.[from]))
    return { value: db.personalFocus[from], source: 'personal', def };
  const g = chat ? db.groups?.[chat] : null;
  if (def.key === 'antilink' && g) {
    // antilink mode lives behind groupguards' legacy shape; the
    // schema view derives it without importing the guard module.
    const mode = def.modes.includes(g.antilinkMode) ? g.antilinkMode
      : g.antilinkkick === true ? 'kick'
      : g.deletelinks === true ? 'delete'
      : g.antilink === true ? 'warn' : 'off';
    return { value: def.modes.includes(mode) ? mode : 'off',
      source: 'group', def };
  }
  // Junk in the group store (bangroup:'off') reads as unset,
  // never as the raw truthy string.
  if (g && g[def.key] !== undefined && validValue(def, g[def.key]))
    return { value: g[def.key], source: 'group', def };
  if (def.inheritOwner && db.settings?.[def.key] !== undefined
      && validValue(def, db.settings[def.key]))
    return { value: db.settings[def.key], source: 'owner', def };
  return { value: def.default, source: 'default', def };
}

function coerce(def, value) {
  if (def.type === 'bool') {
    if (typeof value === 'boolean') return { ok: true, value };
    const s = String(value).toLowerCase();
    if (['on', 'true', 'yes', '1'].includes(s)) return { ok: true, value: true };
    if (['off', 'false', 'no', '0'].includes(s)) return { ok: true, value: false };
    return { ok: false, reason: `${def.key} is on|off` };
  }
  if (def.type === 'mode') {
    const s = String(value).toLowerCase();
    return def.modes.includes(s)
      ? { ok: true, value: s }
      : { ok: false, reason: `${def.key} modes: ${def.modes.join('|')}` };
  }
  if (def.type === 'number') {
    const n = Number(value);
    return Number.isFinite(n) && n >= 1 && n <= 10
      ? { ok: true, value: Math.floor(n) }
      : { ok: false, reason: `${def.key} is a number 1-10` };
  }
  const s = String(value ?? '').trim();
  // prefix is the only text key: every other door caps it at
  // 1-2 chars; an 8-char prefix silently breaks every command.
  if (def.key === 'prefix')
    return s && s.length <= 2 && !/\s/.test(s)
      ? { ok: true, value: s }
      : { ok: false, reason: 'prefix is 1-2 characters' };
  return s ? { ok: true, value: s.slice(0, 8) }
    : { ok: false, reason: `${def.key} needs a value` };
}

// Write through the schema. Scope is enforced here: owner keys
// need the owner, group keys need a group admin (or owner),
// personal keys are the person's own. Returns { ok, value } or
// { ok:false, reason } — never a silent write, never a leak.
export function setSetting(db, key, value,
  { chat = '', from = '', isGroup = false, isAdmin = false,
    isOwner = false } = {}) {
  const def = settingDef(key);
  if (!def) return { ok: false, reason: `unknown setting ${key}` };
  if (def.scope === 'owner' && !isOwner)
    return { ok: false, reason: `${def.key} is owner-only — ` +
      'group admins cannot change bot-wide settings' };
  if (def.scope === 'group' && !isOwner && !(isGroup && isAdmin))
    return { ok: false, reason: `${def.key} needs a group admin here` };
  const c = coerce(def, value);
  if (!c.ok) return c;
  if (def.scope === 'owner') {
    (db.settings ??= {})[def.key] = def.key === 'gcpresence'
      ? (c.value === 'typing' ? 'composing'
        : c.value === 'recording' ? 'recording' : null)
      : c.value;
  }
  else if (def.scope === 'personal') {
    if (!from) return { ok: false, reason: 'personal setting needs a person' };
    if (def.accessKey)
      { if (!plain(db.accessPrefs)) db.accessPrefs = {};
        if (!plain(db.accessPrefs[from])) db.accessPrefs[from] = {};
        db.accessPrefs[from][def.accessKey] = c.value; }
    else (db.personalFocus ??= {})[from] = c.value;
  } else {
    if (!chat) return { ok: false, reason: 'group setting needs a group' };
    const g = ((db.groups ??= {})[chat] ??= {});
    if (def.key === 'antilink') {
      g.antilinkMode = c.value;
      g.antilink = c.value !== 'off';
      g.deletelinks = c.value === 'delete';
      g.antilinkkick = c.value === 'kick';
    } else g[def.key] = c.value;
  }
  return { ok: true, value: c.value, def };
}

// ── Owner variables (.allvar/.getvar/.setvar/.env) ──────────────
// One registry for every bot-wide variable door. Before this the
// doors each carried their own key list: unset vars rendered
// `null` (autoreply/gcevents/econseason default true, so .settings
// disagreed), camelCase statusReactMode/Emoji were listed but
// unreachable (lookup lowercased), env advertised .setvar for keys
// setvar refused, econseason/pulsefx/sanctionfee were in neither
// list, and setvar stored junk verbatim (mode="banana",
// anticall="banana" — truthy, so anticall read ON). Values shown
// are effective (schema/known default when unset); writes validate
// by type and refuse junk unchanged. Never secrets: whitelisted
// settings only.
import { isEmojiToken } from './statusreact.js';
const EXTRA_VARIABLES = [
  { key: 'autostatus', type: 'bool', default: false, label: 'Auto-view + auto-react statuses' },
  { key: 'autobio', type: 'text', default: 'off', label: 'Auto bio text' },
  { key: 'autoreact', type: 'emojiOrOff', default: 'off', label: 'Auto-react to messages' },
  { key: 'autosticker', type: 'bool', default: false, label: 'Auto-sticker images (DM default)' },
  { key: 'statusReactMode', type: 'mode',
    modes: ['content', 'random', 'fixed'], default: 'content', label: 'Status react mode' },
  { key: 'statusReactEmoji', type: 'emoji', default: '❤️', label: 'Status react emoji' },
];
const VARIABLE_ORDER = ['mode', 'prefix', 'anticall', 'autoread',
  'autoview', 'autolike', 'autostatus', 'chatbotpm', 'autoai',
  'autoreply', 'stealth', 'startmessage', 'gcevents', 'multiprefix',
  'autobio', 'autoreact', 'gcpresence', 'autosticker', 'statussaver',
  'econseason', 'pulsefx', 'sanctionfee', 'statusReactMode',
  'statusReactEmoji', 'selfreply'];
export const OWNER_VARIABLES = VARIABLE_ORDER.map(key =>
  EXTRA_VARIABLES.find(v => v.key === key) ||
  SETTINGS_SCHEMA.find(s => s.key === key && s.scope === 'owner'));
export const ownerVariable = name => OWNER_VARIABLES.find(
  v => v.key.toLowerCase() === String(name || '').toLowerCase()) || null;
export function variableValue(db, def) {
  const stored = db.settings?.[def.key];
  if (stored === undefined || stored === null) return def.default;
  // gcpresence stores composing/recording; doors speak typing/off.
  // Legacy "typing"/"off"/junk stored by old doors reads off —
  // the presence reader only ever sends composing/recording.
  if (def.key === 'gcpresence')
    return stored === 'composing' ? 'typing'
      : stored === 'recording' ? 'recording' : 'off';
  if (def.type === 'mode' && !def.modes.includes(stored))
    return def.default; // readers fall back the same way
  if (def.type === 'emoji' && !isEmojiToken(stored)) return def.default;
  if (def.type === 'emojiOrOff' && !isEmojiToken(stored))
    return def.default; // legacy junk is not a live reaction
  // Legacy junk strings ("off"/"banana") stored by old doors are
  // truthy, so direct doors and the board read ON while .getvar
  // showed the raw string. Non-boolean reads as the default,
  // matching the !== false readers for default-true keys.
  if (def.type === 'bool' && typeof stored !== 'boolean')
    return def.default;
  if (def.key === 'prefix') return prefixOf(db);
  if (def.key === 'autobio') return autobioOf(db) || 'off';
  return stored;
}
export function setVariable(db, name, raw) {
  const def = ownerVariable(name);
  if (!def) return { ok: false, reason: `Unknown variable "${String(name).slice(0, 40)}"` };
  const value = String(raw ?? '').trim();
  const bad = want => ({ ok: false, def,
    reason: `${def.key} must be ${want} — unchanged` });
  let stored;
  if (def.type === 'bool') {
    const s = value.toLowerCase();
    if (['on', 'true', 'yes', '1'].includes(s)) stored = true;
    else if (['off', 'false', 'no', '0'].includes(s)) stored = false;
    else return bad('on|off');
  } else if (def.type === 'mode') {
    const s = value.toLowerCase();
    if (!def.modes.includes(s)) return bad(def.modes.join('|'));
    stored = def.key === 'gcpresence'
      ? (s === 'typing' ? 'composing' : s === 'recording' ? 'recording' : null)
      : s;
  } else if (def.key === 'prefix') {
    if (!value || value.length > 2 || /\s/.test(value))
      return bad('1-2 characters');
    stored = value;
  } else if (def.type === 'emoji') {
    if (!isEmojiToken(value)) return bad('one emoji');
    stored = value;
  } else if (def.type === 'emojiOrOff') {
    if (value.toLowerCase() === 'off') stored = null;
    else if (isEmojiToken(value)) stored = value;
    else return bad('one emoji|off');
  } else { // text (autobio): multiword allowed, off clears
    if (!value) return bad('text|off');
    stored = value.toLowerCase() === 'off' ? null : value.slice(0, 120);
  }
  (db.settings ??= {})[def.key] = stored;
  return { ok: true, def, value: variableValue(db, def) };
}
