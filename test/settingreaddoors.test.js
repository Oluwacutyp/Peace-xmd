// Next56 probe (next55 residual): .settings <groupkey> read in
// DM resolved against db.groups[<DM jid>] — the phantom store
// pre-next45 writes created — reporting warnLimit 9 / antilink
// kick / bangroup on as a real group's. And .gcsettings <key>
// (single-key read) fell into the page branch: "has 4 pages —
// nothing shown", so the group door could write a key it could
// never show. Extra owner bool read rendered *false*/*true*.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

const mk = () => new Peace({ owner: '2348065574087',
  fetchImpl: async () => { throw new Error('offline'); } });
const H = (p, text) => p.handle({
  from: '2348065574087@s.whatsapp.net', name: 'Peace',
  chat: '2348065574087@s.whatsapp.net', text });
const G = (p, text) => p.handle({
  from: '2348065574087@s.whatsapp.net', name: 'Peace',
  chat: 'g@g.us', text, isGroup: true, isAdmin: true,
  botAdmin: true });

test('settingreaddoors: DM group-key read never reads phantom', async () => {
  const p = mk();
  p.db.groups = { '2348065574087@s.whatsapp.net':
    { warnLimit: 9, antilinkMode: 'kick', bangroup: true },
    'g@g.us': { warnLimit: 5 } };
  const w = await H(p, '.settings warnLimit');
  assert.match(w.text, /\*3\*/); assert.doesNotMatch(w.text, /\*9\*/);
  assert.match(w.text, /Per-group — no group here/);
  assert.match(w.text, /\.gcsettings warnLimit shows that group/);
  assert.match(w.text, /Set: \.gcsettings warnLimit <value>/);
  const a = await H(p, '.settings antilink');
  assert.match(a.text, /\*off\*/); assert.doesNotMatch(a.text, /\*kick\*/);
  assert.match((await H(p, '.settings bangroup')).text, /\*off\*/);
  // In a group the same read shows that group, named as such.
  const g = await G(p, '.settings warnLimit');
  assert.match(g.text, /\*5\* \(from this group\)/);
  // Inherited autosticker default is named, not phantom-read.
  p.db.settings = { autosticker: true };
  const s = await H(p, '.settings autosticker');
  assert.match(s.text, /\*on\*/); assert.doesNotMatch(s.text, /true/);
});

test('settingreaddoors: gcsettings single-key read', async () => {
  const p = mk();
  p.db.groups = { 'g@g.us': { warnLimit: 5, antilinkMode: 'kick' } };
  const w = await G(p, '.gcsettings warnLimit');
  assert.match(w.text, /\(warnLimit, group\) = \*5\* \(from this group\)/);
  assert.match(w.text, /Set: \.gcsettings warnLimit <value>/);
  assert.doesNotMatch(w.text, /pages/);
  assert.match((await G(p, '.gcsettings antilink')).text,
    /\*kick\*[\s\S]*Modes: off\|warn\|delete\|kick/);
  assert.match((await G(p, '.gcsettings mode')).text,
    /owner-scope[\s\S]*\.settings mode <value>/);
  assert.match((await G(p, '.gcsettings compact')).text,
    /personal-scope[\s\S]*\.access compact/);
  const u = await G(p, '.gcsettings boguskey');
  assert.match(u.text, /Unknown setting \*boguskey\*/);
  assert.match(u.text, /warnLimit/);
  // Board + write doors untouched.
  assert.match((await G(p, '.gcsettings')).text, /Group settings/);
  assert.match((await G(p, '.gcsettings 2')).text, /page 2\/4/);
  assert.match((await G(p, '.gcsettings warnLimit 7')).text, /\*7\*/);
  assert.match((await G(p, '.gcsettings warnLimit')).text, /\*7\*/);
});

test('settingreaddoors: owner/personal reads unchanged', async () => {
  const p = mk();
  assert.match((await H(p, '.settings anticall')).text,
    /\*off\* \(from owner\)[\s\S]*Set: \.settings anticall/);
  assert.match((await H(p, '.settings compact')).text,
    /Set: \.access compact on\|off/);
  assert.match((await H(p, '.settings boguskey')).text,
    /Unknown setting/);
});
