// Menu/help native inline buttons. Live bug 2026-12-31: .help menu had
// no buttons — menuReply declared buttons but carried media, and the
// adapter only rendered native buttons for text-only replies, so the
// buttons degraded to a footer line. Baileys 7.3.1 sendMessage
// {interactive:{header:{image},nativeFlow:{buttons:[quick_reply]}}}
// is the verified payload shape (lib/Types/Interactive.d.ts).
import test from 'node:test';
import assert from 'node:assert/strict';
import { menuReply } from '../src/menucard.js';
import { interactivePayload, normButtons, buttonTapId } from '../src/buttons.js';
import { registerChoices, resolveReaction, REACTION_KEYS } from '../src/choices.js';

test('menu declares labelled category buttons + reaction choices', () => {
  const r = menuReply({ name: 'Peace' });
  const ids = r.buttons.map(b => b.id);
  for (const id of ['.menu jianghu', '.menu economy', '.menu games', '.house', '.channel'])
    assert.ok(ids.includes(id), `button ${id}`);
  for (const b of r.buttons) {
    assert.ok(b.label && b.label !== b.id, `human label for ${b.id}`);
    assert.ok(b.label.length <= 40);
  }
  // Reaction fallback mirrors the first four doors.
  assert.equal(r.choices.length, 4);
  assert.deepEqual(r.choices.map(c => c.cmd), ids.slice(0, 4));
  const db = {};
  registerChoices(db, 'menu1', { chat: 'x@s.whatsapp.net', options: r.choices });
  assert.equal(resolveReaction(db, 'menu1', REACTION_KEYS[0], 'u@s.whatsapp.net'),
    '.menu jianghu');
});

test('interactive payload: image header + quick_reply buttons (Baileys 7.3.1 shape)', () => {
  const r = menuReply({ name: 'Peace' });
  const p = interactivePayload(r);
  assert.ok(p.interactive.body.includes('PEACE') || p.interactive.body.length > 50);
  assert.equal(p.interactive.header.image, r.media.buffer);
  const btns = p.interactive.nativeFlow.buttons;
  assert.equal(btns.length, r.buttons.length);
  for (const b of btns) {
    assert.equal(b.type, 'quick_reply');
    assert.match(b.id, /^\.\w/);
    assert.ok(b.text.length > 0 && b.text.length <= 40);
  }
  assert.match(p.interactive.footer, /Think Creativity/);
});

test('interactive payload: text-only reply has no media header; no buttons -> null', () => {
  const p = interactivePayload({ text: 'hi', buttons: ['.ping'] });
  assert.equal(p.interactive.header, undefined);
  assert.deepEqual(p.interactive.nativeFlow.buttons,
    [{ type: 'quick_reply', id: '.ping', text: '.ping' }]);
  assert.equal(interactivePayload({ text: 'hi' }), null);
  assert.equal(interactivePayload({ text: 'hi', buttons: [] }), null);
  // choices alone also build buttons
  const c = interactivePayload({ text: 'pick',
    choices: [{ label: 'A', cmd: '.trivia a' }] });
  assert.deepEqual(c.interactive.nativeFlow.buttons,
    [{ type: 'quick_reply', id: '.trivia a', text: 'A' }]);
});

test('button cap is the Baileys quick-reply limit, tap id round-trips', () => {
  assert.equal(normButtons(Array.from({ length: 12 }, (_, i) => `.c${i}`)).length, 10);
  const tap = { interactiveResponseMessage: { nativeFlowResponseMessage:
    { paramsJson: JSON.stringify({ id: '.menu games', display_text: '🎮 Games' }) } } };
  assert.equal(buttonTapId(tap), '.menu games');
});
