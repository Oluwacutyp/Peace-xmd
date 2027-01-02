// Next42 probe: .allvar/.env showed `null` for every unset variable
// (autoreply/gcevents/econseason default true — .settings disagreed),
// statusReactMode/statusReactEmoji were listed but unreachable in
// getvar/setvar/env (lookup lowercased, list camelCase), env told the
// owner to change autoreply/autosticker/statussaver via .setvar which
// refused them, econseason/pulsefx/sanctionfee were in neither list,
// and .setvar accepted junk: mode="banana", anticall="banana"
// (truthy — settings showed anticall ON), gcpresence="banana".
// One owner-variable registry, effective defaults, validated writes.
import test from 'node:test'; import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';

const mk = () => new Peace({ owner: '2348065574087',
  fetchImpl: async () => { throw new Error('offline'); } });
const H = (p, text) => p.handle({
  from: '2348065574087@s.whatsapp.net', name: 'Peace',
  chat: '2348065574087@s.whatsapp.net', text });

test('variabledoors: allvar/env show effective defaults, no null', async () => {
  const p = mk();
  for (const door of ['.allvar', '.env']) {
    const r = await H(p, door);
    assert.doesNotMatch(r.text, /\bnull\b/, `${door}: ${r.text}`);
    assert.match(r.text, /autoreply = true/, r.text);
    assert.match(r.text, /gcevents = true/, r.text);
    assert.match(r.text, /econseason = true/, r.text);
    assert.match(r.text, /statusReactMode = "content"/, r.text);
    assert.match(r.text, /mode = "public"/, r.text);
  }
  // Listed camelCase vars answer in every door, any case typed.
  for (const door of ['.getvar statusReactMode', '.getvar statusreactmode',
    '.env statusReactMode', '.env STATUSREACTEMOJI', '.getvar econseason']) {
    const r = await H(p, door);
    assert.doesNotMatch(r.text, /Unknown variable|^Variables:/, `${door}: ${r.text}`);
    assert.match(r.text, / = /, r.text);
  }
});

test('variabledoors: setvar validates, env doors are settable', async () => {
  const p = mk();
  for (const bad of ['.setvar mode banana', '.setvar anticall banana',
    '.setvar gcpresence banana', '.setvar prefix abc',
    '.setvar statusReactMode banana', '.setvar statusReactEmoji banana',
    '.setvar autoreact banana', '.setvar nosuchvar on']) {
    const r = await H(p, bad);
    assert.match(r.text, /unchanged|Unknown variable/, `${bad}: ${r.text}`);
  }
  assert.equal(p.db.settings.mode, 'public');
  assert.notEqual(p.db.settings.anticall, 'banana');
  assert.equal(p.db.settings.gcpresence, undefined);
  // Doors env advertised but setvar refused, plus camelCase vars.
  assert.match((await H(p, '.setvar autoreply false')).text, /autoreply = false/);
  assert.match((await H(p, '.getvar autoreply')).text, /autoreply = false/);
  assert.match((await H(p, '.setvar autosticker on')).text, /autosticker = true/);
  assert.match((await H(p, '.setvar statussaver on')).text, /statussaver = true/);
  assert.match((await H(p, '.setvar statusReactMode random')).text,
    /statusReactMode = "random"/);
  assert.match((await H(p, '.getvar statusreactmode')).text,
    /statusReactMode = "random"/);
  assert.match((await H(p, '.setvar econseason off')).text, /econseason = false/);
  assert.match((await H(p, '.setvar gcpresence typing')).text,
    /gcpresence = "typing"/);
});

test('variabledoors: emoji/text vars keep their shapes', async () => {
  const p = mk();
  assert.match((await H(p, '.setvar statusReactEmoji 🔥')).text,
    /statusReactEmoji = "🔥"/);
  assert.match((await H(p, '.setvar autoreact 🔥')).text, /autoreact = "🔥"/);
  assert.match((await H(p, '.setvar autoreact off')).text, /autoreact = "off"/);
  assert.match((await H(p, '.setvar autobio Galaxy bot online')).text,
    /autobio = "Galaxy bot online"/);
  assert.match((await H(p, '.getvar autobio')).text, /Galaxy bot online/);
  assert.match((await H(p, '.setvar autobio off')).text, /autobio = "off"/);
  const all = await H(p, '.allvar');
  assert.doesNotMatch(all.text, /\bnull\b/, all.text);
});
