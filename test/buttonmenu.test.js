// Buttons raw/one-button, generic snag/error leaks, menu defects.
// Census (2027-01-01, all 3,669 primaries bare in DM/group/guest):
// 7 snags (handler: vs run:), raw 2-button snag replies, 40 raw
// e.message leaks, crammed 2-column menu + wrapped channel URL,
// .menu listing pages with no Menu door and stray Daily filler.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { COMMANDS } from '../src/commands.js';
import { buttonLabel } from '../src/nextactions.js';
import { normButtons } from '../src/buttons.js';
import { friendlyError } from '../src/replyquality.js';
import { menuReply, menuCaption } from '../src/menucard.js';
import { ensureDotReply } from '../src/selfchat.js';
import { ensureMedia } from '../src/mediaguard.js';

const mk = () => new Peace({ owner: '2348065574087',
  fetchImpl: async () => { throw new Error('offline-census'); } });
const H = (p, text, extra = {}) => p.handle({ from: '2348065574087@s.whatsapp.net',
  name: 'Peace', chat: '2348065574087@s.whatsapp.net', text, ...extra });
const btns = r => (r.buttons || []).map(b =>
  typeof b === 'string' ? { label: b, id: b } : b);

test('census seam: every registered command has a run function', () => {
  const bad = COMMANDS.filter(c => typeof c.run !== 'function').map(c => c.name);
  assert.deepEqual(bad, []);
});

test('labels: compound names segment, never raw, {id,text} preserved', () => {
  assert.equal(buttonLabel('.dailyquest'), 'Daily Quest');
  assert.equal(buttonLabel('.clearsession'), 'Clear Session');
  assert.equal(buttonLabel('.stickerpack'), 'Sticker Pack');
  assert.equal(buttonLabel('.antibadword'), 'Anti Bad Word');
  for (const c of COMMANDS) {
    const l = buttonLabel('.' + c.name);
    assert.ok(l && !l.startsWith('.') && l.length <= 40, c.name + ' -> ' + l);
  }
  assert.deepEqual(normButtons([{ id: '.stickerpack galaxy', text: '🌌 Galaxy' }]),
    [{ label: '🌌 Galaxy', id: '.stickerpack galaxy' }]);
  assert.deepEqual(normButtons(['.menu']), [{ label: '🥷 Menu', id: '.menu' }]);
});

test('friendlyError: technical leaks mapped, human messages kept', () => {
  for (const e of [new Error('fetch failed'), new Error('source returned 503'),
      new Error('The operation was aborted due to timeout'),
      new TypeError("Cannot read properties of undefined (reading 'x')"),
      new Error('Unexpected token < in JSON at position 0'),
      new Error('getaddrinfo ENOTFOUND api.example.com')]) {
    const out = friendlyError(e);
    assert.ok(!/fetch failed|503|aborted|undefined|Unexpected token|ENOTFOUND/.test(out), out);
  }
  assert.match(friendlyError(new Error('no downloadable media found')),
    /no downloadable media found/);
});

test('offline source commands answer friendly, labelled, >=3 doors', async () => {
  const p = mk();
  for (const c of ['.quote', '.advice', '.waifu', '.hug', '.crypto', '.news',
      '.ayat', '.hadith', '.airing', '.topanime', '.orisha', '.ifa',
      '.mediavault', '.egun']) {
    const r = await H(p, c);
    assert.ok(r?.text, c + ' silence');
    assert.ok(!/offline-census|hit a snag|entry\.run/.test(r.text), c + ': ' + r.text.slice(0, 120));
    const b = btns(r);
    assert.ok(b.length >= 3, c + ' buttons ' + JSON.stringify(b));
    for (const x of b) assert.ok(!x.label.startsWith('.'), c + ' raw ' + x.label);
  }
});

test('engine failure + gate replies: named failure, retry code, support code', async () => {
  const p = mk(); p.db = null; // force _handleInner to throw
  const r = await H(p, '.wallet');
  // Batch 1 item 9: named failure + cause + single-use retry
  // button + support code; no upsell doors on errors.
  assert.match(r.text, /\.wallet.*failed \(internal\)/);
  assert.match(r.text, /Support code: PX-[A-Z0-9]{6}/);
  assert.deepEqual(btns(r).map(b => b.label), ['🔁 Try again', '🥷 Menu']);
  assert.match(btns(r)[0].id, /^\.retry PX-[A-Z0-9]{6}$/);
  const g = ensureDotReply('.wallet', null);
  assert.equal(btns(g).length, 3);
  for (const x of btns(g)) assert.ok(!x.label.startsWith('.'), x.label);
});

test('mediaguard failure: no provider leak, three labelled doors', async () => {
  const reply = { text: 'x', buttons: [],
    media: { type: 'image', url: 'https://example.com/a.jpg', caption: 'a' } };
  await ensureMedia(reply, async () => { throw new Error('fetch failed ECONNRESET'); });
  assert.ok(!/ECONNRESET|fetch failed/.test(reply.text), reply.text);
  assert.equal(btns(reply).length, 3);
  for (const x of btns(reply)) assert.ok(!x.label.startsWith('.'), x.label);
});

test('menu caption: one category per line, URL own line, fits caption', () => {
  const text = menuCaption({ name: 'Peace', uptimeSec: 3661 });
  const lines = text.split('\n');
  assert.ok(lines.some(l => l.includes('ɢᴀʟᴀxʏ')), text);
  assert.ok(!lines.some(l => /ɢʀᴏᴜᴘ.*ᴛᴏᴏʟꜱ/.test(l)), 'two-column cram: ' + text);
  const urlLine = lines.find(l => l.includes('whatsapp.com/channel'));
  assert.ok(urlLine && urlLine.trim().startsWith('https://'), 'URL wrapped in label: ' + urlLine);
  assert.ok(!text.includes('Think Creativity · Think Peace'),
    'signature duplicates button footer');
  assert.ok(text.length + 90 < 1024, 'caption+footer cap: ' + text.length);
  assert.ok(text.includes('🪘'), 'yoruba icon');
});

test('.menu all + categories: clipped rows, Menu door, no stray filler', async () => {
  const p = mk();
  for (const c of ['.menu all', '.menu all 2', '.menu galaxy', '.menu yoruba',
      '.menu economy 2']) {
    const r = await H(p, c);
    assert.match(r.text, /page \d+\/\d+/, c);
    for (const l of r.text.split('\n'))
      assert.ok([...l].length <= 76, c + ' long row: ' + l);
    const b = btns(r);
    assert.ok(b.some(x => x.id === '.menu'), c + ' no Menu door ' + JSON.stringify(b));
    assert.ok(!b.some(x => x.id === '.daily'), c + ' stray Daily filler');
    for (const x of b) assert.ok(!x.label.startsWith('.'), c + ' raw ' + x.label);
  }
  const all = await H(p, '.menu all');
  assert.match(all.text, /📋 \*ALL COMMANDS\*/);
  const bogus = menuReply({ category: 'bogus' });
  assert.match(bogus.text, /No category “bogus”/);
});

test('.help: exact labelled doors, no inferred junk buttons', async () => {
  const p = mk();
  const r = await H(p, '.help');
  // Batch 2: contextual help, cap-3 law — state door first.
  const ids = btns(r).map(b => b.id);
  assert.ok(ids.length <= 3 && ids.includes('.menu') &&
    ids.includes('.menu all'), JSON.stringify(ids));
  for (const l of r.text.split('\n'))
    assert.ok([...l].length <= 60, 'crammed help line: ' + l);
});
