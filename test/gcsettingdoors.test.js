// Next44 probe: group doors disagreed with .gcsettings.
// .antispam/.onlyadmin/.bangroup/.antibot/.antisticker/
// .antitagadmin on stored true, but the .gcsettings board never
// listed them (bangroup/onlyadmin invisible while silencing the
// group). .gcsettings antibot/antisticker/antitagadmin said
// "unknown setting" (direct doors + engine readers exist, schema
// did not). CamelCase group keys warnLimit/worldMode/aiTokens/
// assistantMemory were unreachable: gcsettings lowercased the key
// before lookup. Bool writes rendered *false*, not off.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

const mk = () => new Peace({ owner: '2348065574087',
  fetchImpl: async () => { throw new Error('offline'); } });
const G = (p, text) => p.handle({
  from: '2348065574087@s.whatsapp.net', name: 'Peace',
  chat: 'g@g.us', text, isGroup: true, isAdmin: true,
  botAdmin: true });

test('gcsettingdoors: board lists every direct group toggle', async () => {
  const p = mk();
  for (const k of ['antispam', 'onlyadmin', 'bangroup', 'antibot',
    'antisticker', 'antitagadmin'])
    await G(p, `.${k} on`);
  const board = (await G(p, '.gcsettings')).text;
  for (const k of ['antispam', 'onlyadmin', 'bangroup', 'antibot',
    'antisticker', 'antitagadmin'])
    assert.match(board, new RegExp(`🟢 ${k} — ON`), k);
  // Every board toggle button is a real door that flips it.
  let tapped = 0;
  for (let pg = 1; pg <= 6; pg++) {
    const r = await G(p, `.gcsettings ${pg}`);
    if (/nothing shown/.test(r.text)) break;
    for (const b of r.buttons || []) {
      const id = typeof b === 'string' ? b : b.id;
      if (/^\.(antispam|onlyadmin|bangroup|antibot|antisticker|antitagadmin) off$/.test(id)) {
        await G(p, id); tapped++;
      }
    }
  }
  assert.equal(tapped, 6);
  const g = p.db.groups['g@g.us'];
  for (const k of ['antispam', 'onlyadmin', 'bangroup', 'antibot',
    'antisticker', 'antitagadmin'])
    assert.equal(g[k], false, k);
});

test('gcsettingdoors: gcsettings writes schema-missing toggles', async () => {
  const p = mk();
  for (const k of ['antibot', 'antisticker', 'antitagadmin']) {
    const r = await G(p, `.gcsettings ${k} on`);
    assert.doesNotMatch(r.text, /unknown setting/, k);
    assert.match(r.text, /\*on\*/, k);
    assert.equal(p.db.groups['g@g.us'][k], true, k);
    assert.match((await G(p, `.gcsettings ${k} banana`)).text,
      /nothing changed/, k);
    assert.equal(p.db.groups['g@g.us'][k], true, k);
  }
});

test('gcsettingdoors: camelCase group keys reachable, junk refused', async () => {
  const p = mk();
  assert.match((await G(p, '.gcsettings warnLimit 5')).text, /\*5\*/);
  assert.equal(p.db.groups['g@g.us'].warnLimit, 5);
  assert.match((await G(p, '.gcsettings worldmode real')).text,
    /\*real\*/);
  assert.equal(p.db.groups['g@g.us'].worldMode, 'real');
  assert.match((await G(p, '.gcsettings aiTokens everyone')).text,
    /\*everyone\*/);
  assert.equal(p.db.groups['g@g.us'].aiTokens, 'everyone');
  assert.match((await G(p, '.gcsettings assistantMemory on')).text,
    /\*on\*/);
  assert.equal(p.db.groups['g@g.us'].assistantMemory, true);
  // Junk still refused unchanged; owner keys still owner-only.
  assert.match((await G(p, '.gcsettings warnLimit 99')).text,
    /nothing changed/);
  assert.equal(p.db.groups['g@g.us'].warnLimit, 5);
  assert.match((await G(p, '.gcsettings mode self')).text,
    /nothing changed/);
  assert.notEqual(p.db.settings.mode, 'self');
});
