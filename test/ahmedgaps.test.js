import test from 'node:test';
import assert from 'node:assert/strict';
import { AHMED_COMMANDS } from '../src/ahmedgaps.js';
import { COMMANDS } from '../src/commands.js';

const byName = Object.fromEntries(AHMED_COMMANDS.map(c => [c.name, c]));
function ctx(arg = '', extra = {}) {
  return { arg, args: arg.split(/\s+/).filter(Boolean), chat: '123@g.us', from: '2348000000000@s.whatsapp.net', mentions: [], meta: { participants: [{ id: '2348000000000@s.whatsapp.net', admin: 'admin' }, { id: '2349000000000@s.whatsapp.net' }, { id: '447700000000@s.whatsapp.net' }] }, peace: { db: { users: {}, groups: {}, settings: {} }, fetch: async () => ({ ok: false, status: 503, json: async () => ({}), text: async () => '' }) }, ...extra };
}

test('ahmed gaps: 43 commands, unique in full registry, islamic lane present', () => {
  assert.equal(AHMED_COMMANDS.length, 43);
  const names = COMMANDS.map(c => c.name);
  assert.equal(new Set(names).size, names.length, 'duplicate command name in registry');
  for (const n of ['ayat','hadith','jadwalsholat','asmaulhusna','doa','kisahnabi','gemini2','imagine2','gitclone2','capcut','aimusic','kickall','antifake','alwaysonline']) assert.ok(byName[n], n);
  for (const c of AHMED_COMMANDS) { assert.ok(c.category && c.desc && c.usage, c.name); }
  assert.equal(byName.alwaysonline.ownerOnly, true);
  assert.equal(byName.kickall.adminOnly, true);
});

test('pure tools work offline', async () => {
  assert.match((await byName.morse.run(ctx('sos'))).text, /\.\.\. --- \.\.\./);
  assert.match((await byName.morse.run(ctx('... --- ...'))).text, /sos/);
  assert.match((await byName.unit.run(ctx('5 km mi'))).text, /3\.107 mi/);
  assert.match((await byName.unit.run(ctx('100 c f'))).text, /212/);
  assert.ok((await byName.passgen.run(ctx('20'))).text.length > 20);
  assert.match((await byName.doa.run(ctx('parents'))).text, /Rabbir hamhuma/);
  assert.match((await byName.musicstyles.run(ctx())).text, /afrobeats/);
  assert.match((await byName.age.run(ctx('2000-01-01'))).text, /years old/);
  assert.match((await byName.gitclone2.run(ctx('https://github.com/a/b'))).media.url, /codeload\.github\.com\/a\/b/);
  assert.match((await byName.gfilter.run(ctx('234'))).text, /\*2\* member/);
});

test('group/owner toggles and kickall guard', async () => {
  const c = ctx('on');
  assert.match((await byName.antigm.run(c)).text, /ON/);
  assert.equal(c.peace.db.groups['123@g.us'].antigm, true);
  assert.match((await byName.alwaysonline.run(c)).text, /ON/);
  assert.equal(c.peace.db.settings.alwaysOnline, true);
  assert.match((await byName.kickall.run(ctx())).text, /confirm/);
  const k = await byName.kickall.run(ctx('confirm'));
  assert.equal(k.action.type, 'participants');
  assert.equal(k.action.targets.length, 2);
  const m = await byName.amute.run(ctx('on'));
  assert.equal(m.action.setting, 'announcement');
});

test('network commands fail gracefully offline', async () => {
  for (const n of ['ayat','hadith','jadwalsholat','asmaulhusna','whois','shortlink']) {
    const r = await byName[n].run(ctx(n === 'shortlink' ? 'https://example.com' : 'test'));
    assert.match(r.text, /failed|refused|try again/i, n);
    assert.doesNotMatch(r.text, /503|fetch failed/i, n); // graceful, no raw leak
  }
});
