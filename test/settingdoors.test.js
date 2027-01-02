// Next43 probe: owner doors disagreed on stored shapes.
// .gcpresence typing stored "composing" but .getvar said "off";
// .setvar gcpresence typing stored "typing" (invalid presence,
// .gcpresence status said off), setvar off stored truthy "off".
// .autoreact banana stored verbatim (react text "banana").
// .settings prefix abcdefgh stored an 8-char prefix.
// .settings knew none of autostatus/autobio/autoreact/
// statusReactMode/statusReactEmoji that .allvar lists.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

const mk = () => new Peace({ owner: '2348065574087',
  fetchImpl: async () => { throw new Error('offline'); } });
const H = (p, text) => p.handle({
  from: '2348065574087@s.whatsapp.net', name: 'Peace',
  chat: '2348065574087@s.whatsapp.net', text });

test('settingdoors: gcpresence one canonical shape every door', async () => {
  const p = mk();
  await H(p, '.gcpresence typing');
  assert.equal(p.db.settings.gcpresence, 'composing');
  assert.match((await H(p, '.getvar gcpresence')).text,
    /gcpresence = "typing"/);
  assert.match((await H(p, '.settings gcpresence')).text, /\*typing\*/);
  await H(p, '.setvar gcpresence off');
  assert.ok(!p.db.settings.gcpresence, 'off stored falsy, never "off"');
  assert.match((await H(p, '.getvar gcpresence')).text,
    /gcpresence = "off"/);
  await H(p, '.settings gcpresence typing');
  assert.equal(p.db.settings.gcpresence, 'composing');
  assert.match((await H(p, '.gcpresence status')).text, /typing/);
  await H(p, '.setvar gcpresence recording');
  assert.equal(p.db.settings.gcpresence, 'recording');
  assert.match((await H(p, '.gcpresence status')).text, /recording/);
  // Legacy junk stored by old doors reads off everywhere.
  p.db.settings.gcpresence = 'banana';
  assert.match((await H(p, '.getvar gcpresence')).text,
    /gcpresence = "off"/);
  assert.match((await H(p, '.gcpresence status')).text, /off/);
});

test('settingdoors: autoreact junk refused, prefix stays 1-2', async () => {
  const p = mk();
  const r = await H(p, '.autoreact banana');
  assert.match(r.text, /unchanged|Usage/);
  assert.ok(!p.db.settings.autoreact);
  await H(p, '.autoreact 🔥');
  assert.equal(p.db.settings.autoreact, '🔥');
  assert.match((await H(p, '.autoreact banana')).text, /unchanged|Usage/);
  assert.equal(p.db.settings.autoreact, '🔥');
  // Legacy junk reads off, never as a live reaction.
  p.db.settings.autoreact = 'banana';
  assert.match((await H(p, '.getvar autoreact')).text,
    /autoreact = "off"/);
  assert.doesNotMatch((await H(p, '.settings')).text, /banana/);
  const before = p.db.settings.prefix;
  assert.match((await H(p, '.settings prefix abcdefgh')).text,
    /nothing changed/);
  assert.equal(p.db.settings.prefix, before);
  assert.match((await H(p, '.settings prefix !')).text, /\*!/);
  assert.equal(p.db.settings.prefix, '!');
});

test('settingdoors: .settings reads/writes every allvar variable', async () => {
  const p = mk();
  for (const [cmd, want] of [
    ['.settings autostatus on', /autostatus/],
    ['.settings autoreact 🔥', /autoreact/],
    ['.settings statusReactMode random', /statusReactMode/],
    ['.settings statusreactemoji 🎉', /statusReactEmoji/],
    ['.settings autobio hello', /autobio/],
    ['.settings autosticker on', /autosticker/],
  ]) {
    const r = await H(p, cmd);
    assert.doesNotMatch(r.text, /unknown setting/, `${cmd}: ${r.text}`);
    assert.match(r.text, want, `${cmd}: ${r.text}`);
  }
  assert.equal(p.db.settings.autostatus, true);
  assert.equal(p.db.settings.autoreact, '🔥');
  assert.equal(p.db.settings.statusReactMode, 'random');
  assert.equal(p.db.settings.statusReactEmoji, '🎉');
  assert.equal(p.db.settings.autobio, 'hello');
  assert.equal(p.db.settings.autosticker, true);
  assert.match((await H(p, '.settings statusReactMode')).text, /random/);
  assert.match((await H(p, '.settings autoreact banana')).text,
    /nothing changed/);
  assert.equal(p.db.settings.autoreact, '🔥');
});
