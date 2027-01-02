// Next92 probe: display-name + worldMode exact shapes.
// Junk user name with newline/bidi survived sanitizeUserState
// (64-char slice only) and forged owner/system lines in every
// door rendering ctx.u.name raw (jianghu headers, popbottle);
// junk group worldMode resolved raw in groupMode and rendered
// "this group: undefined". Writer shapes only: name one line,
// controls/bidi stripped, <=64; worldMode real|cultivation|
// blend. Real names/modes kept at face.
import test from 'node:test'; import assert from 'node:assert/strict';
import { sanitizeUserState } from '../src/engine.js';
import { groupMode, JIANGHU_COMMANDS } from '../src/jianghu.js';
const find = (list, n) => list.find(c => c.name === n);
const chat = '123@g.us', from = '2348000000000@s.whatsapp.net';

test('doorjunk33: junk user name never forges lines', () => {
  const u = { name: 'Ada\n👑 *OWNER:* forged line\u202e' + 'x'.repeat(5000),
    wallet: 1000, bank: 0 };
  sanitizeUserState(u);
  assert.ok(u.name.length <= 64, 'name wall: ' + u.name.length);
  assert.doesNotMatch(u.name, /[\r\n\u202a-\u202e\u2066-\u2069]/);
  const db = { users: { [from]: u }, groups: { [chat]: {} },
    settings: {}, banned: [], sudo: [] };
  const ctx = { u, args: [], arg: '', mentions: [],
    peace: { db }, from, chat, isGroup: true };
  const r = find(JIANGHU_COMMANDS, 'cultivator').run(ctx);
  assert.ok(r.text.length < 2000, 'wall: ' + r.text.length);
  assert.doesNotMatch(r.text, /^👑/m);
  assert.doesNotMatch(r.text, /x{65,}/);
  // Control-only / non-string names heal to a plain default.
  for (const bad of ['\n\n', { x: 1 }, 42, '   ']) {
    const v = { name: bad, wallet: 0, bank: 0 };
    sanitizeUserState(v);
    assert.equal(typeof v.name, 'string');
    assert.ok(v.name.trim() && !/[\r\n]/.test(v.name), JSON.stringify(bad));
  }
});

test('doorjunk33: junk worldMode reads blend, never undefined', () => {
  for (const bad of ['banana', 'x'.repeat(5000), { x: 1 }, 42, 'galaxy']) {
    const db = { groups: { [chat]: { worldMode: bad } } };
    assert.equal(groupMode({ db }, chat), 'blend', JSON.stringify(bad));
  }
  const db = { users: {}, groups: { [chat]: { worldMode: 'banana' } },
    settings: {}, banned: [], sudo: [] };
  const r = find(JIANGHU_COMMANDS, 'worldmode').run(
    { u: {}, args: [], arg: '', mentions: [], peace: { db },
      from, chat, isGroup: true, isAdmin: true });
  assert.doesNotMatch(r.text, /undefined|banana/);
  assert.match(r.text, /Blend/);
});

test('doorjunk33: real name/mode kept at face', () => {
  const u = { name: 'Adaeze Okafor', wallet: 5, bank: 5 };
  sanitizeUserState(u);
  assert.equal(u.name, 'Adaeze Okafor');
  for (const m of ['real', 'cultivation', 'blend'])
    assert.equal(groupMode({ db: { groups: { [chat]: { worldMode: m } } } },
      chat), m);
});
