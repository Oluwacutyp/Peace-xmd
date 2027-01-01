// Zero-token coherence: a Usage reply's Try examples must be
// coherent next steps — tapping one must not loop back to Usage
// or send garbage. Before: .age YYYY-MM-DD, .gfilter
// console.log(1), .whois domain, .mines 20000 mines 1-20,
// ".hash Peace — nothing hashed.", ".morse Peace or .morse …",
// truncated ".orders post buy ore", and no Try line at all on
// .gemini2/.ttp2 (usage names another command) or link guidance
// on .capcut/.uploadurl (<capcut url> shape).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

const make = () => new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.5,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const say = (p, text) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada',
  chat: 'g@g.us', text, isGroup: true, isAdmin: true, botAdmin: true });
const btnIds = r => (r.buttons || []).map(b => b.id || b);

test('usage Try examples are concrete, no placeholder/prose garbage', async () => {
  const p = make();
  const cases = [
    ['.age', /\.age 2000-01-01/], ['.gfilter', /\.gfilter 234/],
    ['.whois', /\.whois example\.com/], ['.unit', /\.unit 5 km mi/],
    ['.hash', /\.hash Peace(?!\s—)/], ['.deposit', /\.deposit (20000|all)(?!\s—)/],
    ['.mines', /\.mines 20000 3/], ['.codewrite', /\.codewrite a todo app/],
    ['.gemini2', /\.gemini2 Explain/], ['.ttp2', /\.ttp2 Peace/],
    ['.aimusic', /\.aimusic afrobeats Lagos/],
    ['.gitclone', /\.gitclone Oluwacutyp\/Peace-xmd/],
    ['.support', /\.support the wallet/], ['.exif', /\.exif Peace\|Galaxy/],
    ['.readmore', /\.readmore Peace\|hidden/],
  ];
  for (const [cmd, want] of cases) {
    const r = await say(p, cmd);
    assert.match(r.text, /▶ Try:/, cmd);
    assert.match(r.text, want, cmd);
    assert.doesNotMatch(r.text, /Try:.*(YYYY|console\.log\(1\)|\.whois domain|mines 1-20|— nothing|— ''|or \.)/, cmd);
  }
  for (const cmd of ['.capcut', '.uploadurl']) {
    const r = await say(p, cmd);
    assert.match(r.text, /Paste the link right after the command/, cmd);
  }
  const morse = await say(p, '.morse');
  assert.ok(btnIds(morse).includes('.morse Peace'));
  assert.ok(!btnIds(morse).some(id => id.includes(' or ')));
  const exif = await say(p, '.exif');
  assert.ok(btnIds(exif).some(id => id.startsWith('.exif Peace|')));
});

test('tapping the example runs, never loops to Usage', async () => {
  for (const cmd of ['.age 2000-01-01', '.unit 5 km mi', '.hash Peace',
    '.mines 20000 3', '.gfilter 234', '.morse Peace']) {
    const p = make();
    const r = await say(p, cmd);
    assert.doesNotMatch(r.text || '', /Usage:/, cmd);
  }
  const p = make();
  const orders = await say(p, '.orders');
  assert.ok(btnIds(orders).includes('.orders post buy ore 4 20000'));
  assert.ok(!btnIds(orders).includes('.orders post buy ore'));
});
