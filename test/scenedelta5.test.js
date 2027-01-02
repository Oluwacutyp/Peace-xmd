// Scenedelta5: extra toggles + replyquality status net — a status
// query is a scene (guard/consequence/next door), never a database
// print ending "nothing changed". Refusals keep honest nothing-changed.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { enrichReply } from '../src/replyquality.js';

const OWNER = 'owner@s.whatsapp.net';
const A = 'a@s.whatsapp.net', G = '120363000000000000@g.us';
const make = () => new Peace({ owner: OWNER,
  fetchImpl: async () => ({ ok: false, status: 404,
    json: async () => ({}), text: async () => '' }) });
const grp = (p, text) => p.handle({ from: A, name: 'Ada', chat: G,
  text, isGroup: true, isAdmin: true, botAdmin: true, mentions: [] });
const own = (p, text) => p.handle({ from: OWNER, name: 'Owner',
  chat: '', text, isGroup: false, isAdmin: true, botAdmin: true,
  mentions: [] });
const rows = r => (r.list?.sections || []).flatMap(s => s.rows || []);
const rowIds = r => rows(r).map(x => x.id);
const btnIds = r => (r.buttons || []).map(b =>
  typeof b === 'string' ? b : (b.id || b.command || b.text));

test('scenedelta5: antiforeign/setwarncount status scene + apply menu', async () => {
  const p = make();
  let r = await grp(p, '.antiforeign status');
  assert.match(r.text, /Anti-foreign: off/);
  assert.doesNotMatch(r.text, /nothing changed/);
  assert.match(r.text, /any country|join freely|exposed/i);
  assert.ok(rowIds(r).includes('.antiforeign 234'),
    'select-and-apply code row: ' + JSON.stringify(rowIds(r)));
  await grp(p, '.antiforeign 234');
  r = await grp(p, '.antiforeign status');
  assert.match(r.text, /\+234/);
  assert.match(r.text, /turned away|removed|only \+234/i);
  assert.ok(rowIds(r).includes('.foreigners'));
  r = await grp(p, '.setwarncount');
  assert.doesNotMatch(r.text, /nothing changed/);
  assert.match(r.text, /warnings?.*(kick|removed)|kick.*warnings?/i);
  assert.ok(rowIds(r).some(id => /^\.setwarncount \d+$/.test(id)),
    'warn-limit apply rows: ' + JSON.stringify(rowIds(r)));
  r = await grp(p, '.setwarncount 5');
  assert.match(r.text, /5/);
  assert.match(r.text, /from|was|now|before/i);
});

test('scenedelta5: xmd extra toggles bare status scene, not usage', async () => {
  const p = make();
  for (const [cmd, scene] of [['antibot', /other bots/i],
      ['antispam', /flood stands|6 msgs/i],
      ['bangroup', /answers|commands run/i]]) {
    const r = await grp(p, '.' + cmd);
    assert.doesNotMatch(r.text, /^Usage:/, cmd + ': ' + r.text);
    assert.doesNotMatch(r.text, /nothing changed/, cmd);
    assert.match(r.text, scene, cmd);
    assert.match(r.text, /off|exposed|stands|allowed/i, cmd);
    assert.ok(btnIds(r).includes(`.${cmd} on`) ||
      rowIds(r).includes(`.${cmd} on`),
      cmd + ' commit door: ' + JSON.stringify(btnIds(r)));
  }
  const r = await grp(p, '.antispam on');
  assert.match(r.text, /delete|warn|flood/i);
});

test('scenedelta5: antigm/amute + owner automation status scene', async () => {
  const p = make();
  let r = await grp(p, '.antigm status');
  assert.doesNotMatch(r.text, /nothing changed/);
  assert.match(r.text, /mention|ping/i);
  r = await grp(p, '.amute status');
  assert.match(r.text, /OFF/);
  assert.equal(btnIds(r)[0], '.amute on');
  assert.doesNotMatch(r.text, /nothing changed/);
  assert.match(r.text, /everyone can post|members.*post/i);
  r = await own(p, '.gcpresence status');
  assert.doesNotMatch(r.text, /nothing changed/);
  assert.match(r.text, /typing|recording|presence/i);
  r = await own(p, '.autoread status');
  assert.doesNotMatch(r.text, /nothing changed/);
  assert.match(r.text, /blue tick|read/i);
});

test('scenedelta5: replyquality net enriches status receipts only', async () => {
  const p = make();
  // Handler not hand-patched in this family: net must catch it.
  const r = await grp(p, '.antigst status');
  assert.doesNotMatch(r.text, /nothing changed/);
  assert.match(r.text, /group-status|status messages/i);
  assert.match(r.text, /▶|Next|Turn it/i);
  // Direct net: colon-status receipt gains consequence + door.
  const u = enrichReply(
    { text: '💟 Auto-like statuses: on — nothing changed.', buttons: [] },
    { cmd: 'autolike', meta: { category: 'owner',
      desc: 'Auto-react to statuses with an emoji' } });
  assert.doesNotMatch(u.text, /nothing changed/);
  assert.match(u.text, /status/i);
  assert.match(u.text, /▶|Next|Turn it/i);
  assert.ok((u.buttons || []).length >= 1);
  // Refusal shape stays honest: invalid input keeps nothing-changed.
  const bad = enrichReply(
    { text: '🛡️ Anti group-status is off here — nothing changed. Use .antigst on, off or status.',
      buttons: ['.antigst on'], exactButtons: true },
    { cmd: 'antigst', meta: { category: 'group',
      desc: 'Auto-delete group-status messages here on/off' } });
  assert.match(bad.text, /nothing changed/);
});
