// Peace-xmd native forms + button icons + webview CTA — raw
// protocol shapes mined clean from the owner-shared SILENT HUB chat
// export 2027-01-02. The snippets were one-shot probes hard-gated to
// one bot number, foreign-branded, answers silently forwarded to
// self-chat with the response deleted, external catbox/worker media,
// unbounded global listeners. None inherited: any paired number,
// Peace branding + house art, answers summarised openly in-chat
// (never deleted, never silently harvested), bounded session store
// with expiry + dedupe, every await timed, honest fallback doors.
//
// Form wire shape: interactiveMessage native_flow button
// name=form_message, messageParamsJson = {version:'2',payload:
// {type:'a2ui_form',data:{root:'form',components:[...]}}} with
// ChoicePicker / CompositePillWithChoicePicker / InputFields steps;
// biz stanza interactive native_flow name=form_message. Answers
// return as interactiveResponseMessage.nativeFlowResponseMessage
// {name:'form_message',paramsJson} (sometimes nested {response}).
import { randomBytes } from 'node:crypto';
import { withTimeout } from './watchdog.js';

const R = (text, extra = {}) => ({ text, buttons: [], ...extra });
const clean = (s, cap) => String(s ?? '')
  .replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ')
  .trim().slice(0, cap);
export const MAX_FIELDS = 5;
export const MAX_OPTIONS = 6;

export const FORM_TEMPLATES = {
  feedback: { title: 'Galaxy feedback', fields: [
    { label: 'Rate Peace-xmd', options: ['Great', 'Okay', 'Bad'] },
    { label: 'What should improve first?',
      options: ['Speed', 'Games', 'Music', 'Cards'] },
    { label: 'Your note', required: false } ] },
  order: { title: 'Galaxy order', fields: [
    { label: 'Pick one', options: ['Shirt', 'Mug', 'Sticker pack'] },
    { label: 'Size / style', options: ['Small', 'Medium', 'Large'] },
    { label: 'Your name' }, { label: 'City' },
    { label: 'Note', required: false } ] },
  apply: { title: 'Clan application', fields: [
    { label: 'Role', options: ['Striker', 'Healer', 'Scout', 'Trader'] },
    { label: 'Your name' }, { label: 'Level / power' },
    { label: 'Why you?', required: false } ] },
};

// .nativeform feedback|order|apply
// .nativeform custom <title> | <label> | <label:opt1/opt2> | <optional?>
export function parseFormSpec(arg = '') {
  const raw = String(arg || '').trim();
  if (!raw) return { error: 'pick a form — .nativeform feedback · .nativeform order · ' +
    '.nativeform apply · .nativeform custom <title> | <field> | <field:opt1/opt2>' };
  const [head, ...rest] = raw.split(/\s+/);
  const key = head.toLowerCase();
  if (FORM_TEMPLATES[key] && !rest.length)
    return structuredClone(FORM_TEMPLATES[key]);
  if (key !== 'custom')
    return { error: 'unknown form — .nativeform feedback · .nativeform order · ' +
      '.nativeform apply · .nativeform custom <title> | <field>…' };
  const parts = raw.slice(head.length).split('|').map(s => s.trim())
    .filter(Boolean);
  const title = clean(parts[0], 60);
  if (!title || parts.length < 2)
    return { error: 'custom needs a title and at least one field — ' +
      '.nativeform custom Clan tryout | Role:Striker/Healer | Your name' };
  if (parts.length - 1 > MAX_FIELDS)
    return { error: `at most ${MAX_FIELDS} fields per form` };
  const fields = [];
  for (const p of parts.slice(1)) {
    const [labelRaw, optRaw] = p.split(':');
    let label = clean(labelRaw, 60);
    const required = !label.endsWith('?');
    label = label.replace(/\?$/, '').trim();
    if (!label) return { error: 'a field label is empty' };
    const options = optRaw
      ? optRaw.split('/').map(o => clean(o, 40)).filter(Boolean)
          .slice(0, MAX_OPTIONS)
      : null;
    if (optRaw && (!options || options.length < 2))
      return { error: `"${label}" needs at least 2 options (a/b)` };
    fields.push({ label, required, ...(options ? { options } : {}) });
  }
  return { title, fields };
}

const slug = s => clean(s, 40).toLowerCase()
  .replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'field';

export function buildFormPayload(spec, session =
  randomBytes(4).toString('hex')) {
  const id = n => `${n}_${session}`;
  const choiceFields = spec.fields.filter(f => f.options);
  const inputFields = spec.fields.filter(f => !f.options);
  const components = [];
  const steps = [];
  choiceFields.forEach((f, i) => {
    const fid = id(slug(f.label));
    steps.push(fid);
    components.push({ id: fid,
      component: i === 0 ? 'ChoicePicker' : 'CompositePillWithChoicePicker',
      variant: 'mutuallyExclusive', label: f.label,
      allow_custom_answer: false, button: 'Next',
      ...(i === 0 ? { default_id: slug(f.options[0]) } : {}),
      options: f.options.map(o => ({ id: slug(o), title: o })) });
  });
  if (inputFields.length) {
    steps.push('step_details');
    components.push({ id: 'step_details', component: 'InputFields',
      label: 'Details', button: 'Submit',
      fields: inputFields.map(f => ({ id: id(slug(f.label)),
        label: f.label, type: 'text', required: f.required !== false })) });
  }
  components.unshift({ id: 'form', component: 'form', children: steps });
  return { session, payload: { version: '2', payload:
    { type: 'a2ui_form', data: { root: 'form', components } } } };
}

// Bounded pending-form store: expiry + LRU eviction + answer dedupe.
// In-memory by design (a restart forgets open forms; the answer then
// gets an honest "form expired" door, never a silent drop).
export class FormSessions {
  constructor({ max = 50, ttlMs = 3600e3 } = {}) {
    this.max = max; this.ttlMs = ttlMs;
    this.map = new Map(); this.seen = new Set();
  }
  add(session, meta, now = Date.now()) {
    this.map.set(session, { ...meta, at: now });
    while (this.map.size > this.max)
      this.map.delete(this.map.keys().next().value);
  }
  get(session, now = Date.now()) {
    const m = this.map.get(session);
    if (!m) return null;
    if (now - m.at > this.ttlMs) { this.map.delete(session); return null; }
    return m;
  }
  markSeen(id) {
    if (!id || this.seen.has(id)) return false;
    this.seen.add(id);
    if (this.seen.size > 200)
      this.seen.delete(this.seen.values().next().value);
    return true;
  }
}
export const formSessions = new FormSessions();

export function parseFormAnswer(msg) {
  const inner = msg?.message?.interactiveResponseMessage
    || msg?.message?.ephemeralMessage?.message?.interactiveResponseMessage
    || msg?.message?.viewOnceMessage?.message?.interactiveResponseMessage;
  const flow = inner?.nativeFlowResponseMessage;
  if (!flow || flow.name !== 'form_message') return null;
  let answers = {};
  try { answers = JSON.parse(flow.paramsJson || '{}'); } catch { return null; }
  if (answers && Object.keys(answers).length === 1
      && typeof answers.response === 'string') {
    try { answers = JSON.parse(answers.response); } catch { return null; }
  }
  const keys = Object.keys(answers || {});
  if (!keys.length) return null;
  const m = keys[0].match(/_([a-z0-9]{4,})$/i);
  if (!m) return null;
  const session = m[1];
  const out = {};
  for (const [k, v] of Object.entries(answers)) {
    if (!k.endsWith('_' + session)) continue;
    out[k.slice(0, -(session.length + 1))] =
      clean(Array.isArray(v) ? v.join(', ') : v, 300);
  }
  return Object.keys(out).length ? { session, answers: out } : null;
}

export const FORM_BIZ_NODES = [{ tag: 'biz', attrs: {}, content: [
  { tag: 'interactive', attrs: { type: 'native_flow', v: '1' }, content: [
    { tag: 'native_flow', attrs: { name: 'form_message' } }] }] }];

// Send the form card. deps injected for tests. Header art optional:
// prepare failure degrades to a text header, never blocks the form.
export async function sendNativeForm({ chat, spec, creator, headerImage,
  prepare, upload, generate, relay, userJid, sessions = formSessions }) {
  const { payload, session } = buildFormPayload(spec);
  let header = { title: '🥷🏼 Peace-xmd', subtitle: spec.title,
    hasMediaAttachment: false };
  if (headerImage?.length && prepare && upload) {
    try {
      const media = await withTimeout(
        prepare({ image: headerImage }, { upload }), 12000,
        { label: 'form header' });
      if (media?.imageMessage) header = { ...header,
        hasMediaAttachment: true, imageMessage: media.imageMessage };
    } catch { /* text header fallback, form still sends */ }
  }
  // Title lives ONCE, in the text bubble above this card
  // (retap: header subtitle + fallback title stacked duplicate,
  // and WhatsApp Web renders this card with NO Open-form CTA —
  // so the card is opt-in only and never claims a button Web
  // users cannot see; the text chain is the form).
  header = { ...header, subtitle: `${spec.fields.length} step` +
    `${spec.fields.length > 1 ? 's' : ''} · answers post here` };
  const content = { interactiveMessage: {
    header,
    body: { text: 'Phone clients may show an Open form button ' +
      'below. No button? The text steps above this card are the ' +
      'same form — tap an option or just type your answer.' },
    footer: { text: 'Peace-xmd · peacethefirst' },
    nativeFlowMessage: { messageVersion: 1,
      messageParamsJson: JSON.stringify(payload),
      buttons: [{ name: 'form_message', buttonParamsJson:
        JSON.stringify({ display_text: '📋 Open form' }) }] } } };
  const gen = generate(chat, content, { userJid });
  await withTimeout(relay(chat, gen.message,
    { messageId: gen.key.id, additionalNodes: FORM_BIZ_NODES }),
    15000, { label: 'form relay' });
  sessions.add(session, { chat, title: spec.title, creator,
    labels: Object.fromEntries(spec.fields.map(f =>
      [slug(f.label), f.label])) });
  return { session, id: gen.key.id };
}

// ---- Button icons + webview CTA (same export, same law) ----
export const BUTTON_ICONS = ['REVIEW', 'DEFAULT', 'PROMOTION', 'DOCUMENT'];
export function iconButtons(list = []) {
  return list.slice(0, 3).map(b => ({ name: 'quick_reply',
    buttonParamsJson: JSON.stringify({
      display_text: clean(b.label, 40), id: String(b.id).slice(0, 256),
      ...(BUTTON_ICONS.includes(b.icon) ? { icon: b.icon } : {}) }) }));
}

export function parseWebviewArgs(arg = '') {
  const raw = String(arg || '').trim();
  const [urlRaw, ...labelParts] = raw.split(/\s+/);
  let url;
  try { url = new URL(urlRaw); } catch {
    return { error: 'need an https link — .webview https://example.com Open site' };
  }
  if (url.protocol !== 'https:')
    return { error: 'https links only — .webview https://example.com Open site' };
  return { url: url.href,
    label: clean(labelParts.join(' '), 40) || 'Open site' };
}

export function webviewContent({ url, label }) {
  return { interactiveMessage: {
    header: { title: '🥷🏼 Peace-xmd', subtitle: 'In-app open',
      hasMediaAttachment: false },
    body: { text: `🌐 Tap to open inside WhatsApp:\n${url}` },
    footer: { text: 'Peace-xmd · peacethefirst' },
    nativeFlowMessage: { messageVersion: 1,
      messageParamsJson: JSON.stringify(
        { landing_page_url: url, webview_interaction: true }),
      buttons: [{ name: 'cta_url', buttonParamsJson: JSON.stringify({
        display_text: label, url, merchant_url: url,
        webview_interaction: true, in_app_webview: true }) }] } } };
}

const FORM_USAGE = '📋 *Native forms* — answer step by step right ' +
  'here: tap an option button or just type your answer.\n' +
  '• `.nativeform feedback` · `.nativeform order` · `.nativeform apply`\n' +
  '• `.nativeform custom <title> | <field> | <field:opt1/opt2> | <optional?>` ' +
  `(max ${MAX_FIELDS} fields)\n` +
  '• `.nativeform card feedback` also sends the phone form card ' +
  '(WhatsApp Web shows no button on it — text steps always work)';

// Text-first form (retap 2027-01-02): WhatsApp Web renders the
// form card with NO call-to-action, so claiming "tap Open form"
// was a lie on Web and the card is now opt-in. The text bubble
// IS the form: numbered steps, tappable option buttons, AND
// plain typed answers (option name, its number, or free text)
// through a bounded per-person session — typing "Great" used to
// be ignored because only button payloads advanced the chain.
export function formFallbackText(spec) {
  // Step 1 IS the start (live defect: full overview list, then
  // step 1 repeated the first field — duplicate). One step at a
  // time, cancel hint from the first bubble.
  const first = spec.fields[0];
  return `📋 *${spec.title}* — ${spec.fields.length} step` +
    `${spec.fields.length > 1 ? 's' : ''}, tap or type.\n` +
    `Step 1/${spec.fields.length}: ${first.label}` +
    `${first.required === false ? ' (optional)' : ''}` +
    (first.options
      ? ` — tap below, or type ${first.options.map((o, i) =>
          `${i + 1} (${o})`).join(' · ')}`
      : ' — type your answer here') +
    '\nType cancel to stop.';
}

// Bounded typed-answer sessions, keyed chat|person. In-memory by
// design: a restart forgets an open form and the next typed
// answer is ordinary chat again, never a silent swallow.
export class TextFormSessions {
  constructor({ max = 200, ttlMs = 15 * 60e3 } = {}) {
    this.max = max; this.ttlMs = ttlMs; this.map = new Map();
  }
  key(chat, from) { return `${chat}|${from}`; }
  arm(chat, from, spec, key, answers = [], now = Date.now()) {
    if (!chat || !from || !spec?.fields?.length) return;
    const k = this.key(chat, from);
    this.map.delete(k);
    this.map.set(k, { spec, key: key || 'custom',
      answers: [...answers], at: now });
    while (this.map.size > this.max)
      this.map.delete(this.map.keys().next().value);
  }
  get(chat, from, now = Date.now()) {
    const k = this.key(chat, from);
    const s = this.map.get(k);
    if (!s) return null;
    if (now - s.at > this.ttlMs) { this.map.delete(k); return null; }
    return s;
  }
  clear(chat, from) { this.map.delete(this.key(chat, from)); }
}
export const textFormSessions = new TextFormSessions();

// One step reply for a spec + answers-so-far. exactOnly: the
// option buttons ARE the reply — decorator door filler
// (Makers/House/Menu) must never replace or pad them (retap:
// step-2 options vanished behind the nav trio).
export function fillReply(keyOrSpec, answers, keyHint) {
  const spec = typeof keyOrSpec === 'string'
    ? FORM_TEMPLATES[keyOrSpec] : keyOrSpec;
  if (!spec) return null;
  const key = keyHint || (typeof keyOrSpec === 'string'
    ? keyOrSpec : 'custom');
  const done = answers.filter(a => a !== '');
  if (done.length >= spec.fields.length) {
    const rows = spec.fields.map((f, i) =>
      `• ${f.label}: ${done[i] || '—'}`);
    return R(`📋 *${spec.title}* received ✅\n${rows.join('\n')}`,
      { exactButtons: true, exactOnly: true, buttons: [
        { id: `.nativeform restart ${key === 'custom' ? 'feedback' : key}`,
          text: '📋 Send another' },
        { id: '.menu', text: '🌌 Menu' }] });
  }
  const f = spec.fields[done.length];
  const base = `.nativeform fill ${key}` +
    (done.length ? '|' + done.join('|') : '');
  if (f.options) return R(
    `📋 *${spec.title}* — step ${done.length + 1}/${spec.fields.length}: ${f.label}\n` +
    `Tap below, or type ${f.options.map((o, i) =>
      `${i + 1} (${o})`).join(' · ')}\nType cancel to stop.`,
    { exactButtons: true, exactOnly: true,
      buttons: [...f.options.slice(0, 4).map(o =>
        ({ id: `${base}|${o}`, text: o })),
        { id: '.nativeform cancel', text: '✖️ Cancel form' }] });
  return R(`📋 *${spec.title}* — step ${done.length + 1}/${spec.fields.length}: ${f.label}` +
    `${f.required === false ? ' (optional)' : ''}\n` +
    'Type your answer here' +
    `${f.required === false ? ', or tap Skip note' : ''}.` +
    '\nType cancel to stop.',
    { exactButtons: true, exactOnly: true, buttons: [
      ...(f.required === false
        ? [{ id: `${base}|—`, text: '⏭️ Skip note' }] : []),
      { id: '.nativeform cancel', text: '✖️ Cancel form' },
      { id: `.nativeform restart ${key === 'custom' ? 'feedback' : key}`,
        text: '📋 Restart form' }] });
}

// A plain typed message from someone mid-form. Returns a reply
// or null when no form is open for them in this chat (ordinary
// chat stays ordinary). Invalid option = re-prompt with the
// choices, never silence; cancel stops; a command never lands
// here (engine only routes non-command text).
export function takeTextFormAnswer(chat, from, raw,
  sessions = textFormSessions) {
  const s = sessions.get(chat, from);
  if (!s) return null;
  const text = clean(raw, 300);
  if (!text) return null;
  if (/^cancel$/i.test(text)) {
    sessions.clear(chat, from);
    return R(`📋 *${s.spec.title}* cancelled — nothing was sent.`,
      { exactButtons: true, exactOnly: true, buttons: [
        { id: '.nativeform feedback', text: '📋 Feedback form' },
        { id: '.menu', text: '🌌 Menu' }] });
  }
  const f = s.spec.fields[s.answers.length];
  if (!f) { sessions.clear(chat, from); return null; }
  let answer = text;
  if (f.options) {
    const byNum = /^\d+$/.test(text)
      ? f.options[Number(text) - 1] : null;
    const byName = f.options.find(o =>
      o.toLowerCase() === text.toLowerCase());
    answer = byNum || byName || null;
    if (!answer) return R(
      `📋 *${s.spec.title}* — step ${s.answers.length + 1}/${s.spec.fields.length}: ${f.label}\n` +
      `“${text.slice(0, 40)}” is not one of: ` +
      f.options.map((o, i) => `${i + 1} (${o})`).join(' · ') +
      ' — tap below or type the number. Type cancel to stop.',
      { exactButtons: true, exactOnly: true,
        buttons: [...f.options.slice(0, 4).map(o => ({
          id: `.nativeform fill ${s.key}` +
            (s.answers.length ? '|' + s.answers.join('|') : '') +
            `|${o}`, text: o })),
          { id: '.nativeform cancel', text: '✖️ Cancel form' }] });
  } else if (text === '-' && f.required === false) answer = '—';
  const answers = [...s.answers, answer];
  if (answers.length >= s.spec.fields.length)
    sessions.clear(chat, from);
  else sessions.arm(chat, from, s.spec, s.key, answers);
  return fillReply(s.spec, answers, s.key);
}

export const NATIVEFORM_COMMANDS = [
  { name: 'nativeform', category: 'makers', aliases: ['waform', 'survey'],
    desc: 'Step-by-step form in chat (tap or type answers), optional phone card',
    usage: '.nativeform feedback|order|apply · .nativeform custom <title> | <field> | <field:a/b> · .nativeform card feedback',
    ownerOnly: false, groupOnly: false, adminOnly: false,
    run: ctx => {
      if (/^(cancel|off|disable|stop)$/i.test(String(ctx.arg || '').trim())) {
        const open = textFormSessions.get(ctx.chat, ctx.from);
        textFormSessions.clear(ctx.chat, ctx.from);
        return R(open ? `📋 *${open.spec.title}* cancelled — nothing was sent.`
          : '📋 No form open here — .nativeform feedback starts one.',
          { exactButtons: true, exactOnly: true, buttons: [
            { id: '.nativeform restart feedback', text: '📋 Feedback form' },
            { id: '.menu', text: '🌌 Menu' }] });
      }
      const restart = String(ctx.arg || '').match(/^restart\s+([\s\S]+)$/i);
      const fill = String(ctx.arg || '').match(/^fill\s+(\w+)((?:\|[^|]*)*)$/);
      if (fill) {
        const key = fill[1].toLowerCase();
        const raw = fill[2] ? fill[2].slice(1).split('|') : [];
        // A skipped optional keeps its slot so later answers align.
        const aligned = raw.map(a => a === '-' ? '—' : clean(a, 120));
        const session = textFormSessions.get(ctx.chat, ctx.from);
        const spec = FORM_TEMPLATES[key]
          || (session && session.key === key ? session.spec : null);
        if (!spec) return R(
          '📋 That form expired — .nativeform feedback starts again.',
          { exactButtons: true, exactOnly: true, buttons: [
            { id: '.nativeform feedback', text: '📋 Feedback form' }] });
        if (aligned.length >= spec.fields.length)
          textFormSessions.clear(ctx.chat, ctx.from);
        else textFormSessions.arm(ctx.chat, ctx.from, spec, key, aligned);
        return fillReply(spec, aligned, key);
      }
      // Card is opt-in: Web renders it buttonless, so the text
      // chain above it must stand alone either way.
      const cardArg = String(ctx.arg || '').match(/^card\s+([\s\S]+)$/i);
      const spec = parseFormSpec(restart ? restart[1]
        : cardArg ? cardArg[1] : ctx.arg);
      if (spec.error) return R(`${FORM_USAGE}\n⚠️ ${spec.error}`,
        { exactButtons: true, exactOnly: true,
          buttons: [{ id: '.nativeform feedback', text: '📋 Feedback form' },
            { id: '.nativeform apply', text: '🥷🏼 Clan application' }] });
      const key = Object.keys(FORM_TEMPLATES)
        .find(k => FORM_TEMPLATES[k].title === spec.title) || 'custom';
      // Conflict guard: a second form never silently overwrites
      // an open one (answers lost mid-step). Continue, discard,
      // or cancel — explicit doors only.
      const open = restart ? null
        : textFormSessions.get(ctx.chat, ctx.from);
      // same-form retype = restart intent; only a DIFFERENT form conflicts
      if (open && open.key !== key) return R(
        `📋 *${open.spec.title}* is still open — step ` +
        `${open.answers.length + 1}/${open.spec.fields.length}. ` +
        `Starting *${spec.title}* would discard it.`,
        { exactButtons: true, exactOnly: true, buttons: [
          { id: `.nativeform fill ${open.key}` +
              (open.answers.length ? '|' + open.answers.join('|') : ''),
            text: '▶️ Continue open form' },
          { id: `.nativeform restart ${key === 'custom' ? 'feedback' : key}`,
            text: '🗑️ Discard & start new' },
          { id: '.nativeform cancel', text: '✖️ Cancel form' }] });
      textFormSessions.arm(ctx.chat, ctx.from, spec, key, []);
      const first = spec.fields[0];
      return R(formFallbackText(spec),
        { ...(cardArg ? { action: { type: 'nativeForm', spec } } : {}),
          exactButtons: true, exactOnly: true,
          buttons: first?.options
            ? [...first.options.slice(0, 4).map(o =>
              ({ id: `.nativeform fill ${key}|${o}`, text: o })),
              { id: '.nativeform cancel', text: '✖️ Cancel form' }]
            : [...(first?.required === false
                ? [{ id: `.nativeform fill ${key}|—`, text: '⏭️ Skip note' }] : []),
              { id: '.nativeform cancel', text: '✖️ Cancel form' }] });
    } },
  { name: 'webview', category: 'makers', aliases: ['inapp'],
    desc: 'Open an https link inside WhatsApp (webview CTA button)',
    usage: '.webview https://… [button label]',
    ownerOnly: false, groupOnly: false, adminOnly: false,
    run: ctx => {
      const p = parseWebviewArgs(ctx.arg);
      if (p.error) return R(`🌐 *Webview* — https link opens inside ` +
        `WhatsApp.\n⚠️ ${p.error}`,
        { buttons: [{ id: '.nativeform feedback', text: '📋 Try a form' }] });
      return R(`🌐 *${p.label}* — tap the card button, or open:\n${p.url}`,
        { action: { type: 'webviewCta', ...p }, exactButtons: true,
          buttons: [{ id: '.menu', text: '🌌 Menu' }] });
    } },
  { name: 'btnicon', category: 'makers', aliases: ['buttonicon'],
    desc: 'Buttons with native icons (review/default/promotion/document)',
    usage: '.btnicon',
    ownerOnly: false, groupOnly: false, adminOnly: false,
    run: () => R('🎛️ Icon buttons below — Rate Peace · Galaxy menu · House. ' +
      'No icons on your client? .nativeform feedback · .menu · .house',
      { action: { type: 'iconButtons' }, exactButtons: true,
        buttons: [{ id: '.nativeform feedback', text: '📋 Rate Peace' },
          { id: '.menu', text: '🌌 Galaxy menu' },
          { id: '.house', text: '🏠 House' }] }) },
];
