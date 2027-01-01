// Tap retest defects 2: .menu couldn't-load on Web (single_select
// list mixed with quick_reply), orisha pagination doors eaten,
// delivery funnel counts contradicting, assistant not running the
// safe command, mint genesis not reconciling circulating.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { interactivePayload } from '../src/buttons.js';
import { nativeCardContent } from '../src/nativecard.js';
import { DeliveryLedger, deliveryView } from '../src/delivery.js';

const OWNER = '2348000000001@s.whatsapp.net';
const A = '2348000000002@s.whatsapp.net';
const GROUP = '120363000000000001@g.us';
const mk = () => new Peace({ owner: OWNER });
const say = (p, from, text, extra = {}) => p.handle(
  { from, chat: GROUP, text, isGroup: true, isAdmin: true,
    botAdmin: true, name: 'Tester', mentions: [], ...extra });
const btnIds = r => (r.buttons || []).map(b => b.id || b);

test('menu: no single_select mixed with quick replies (Web load)', async () => {
  const p = mk();
  const r = await say(p, A, '.menu');
  const payload = interactivePayload(r, []);
  const types = payload.interactive.nativeFlow.buttons.map(b => b.type);
  assert.ok(!(types.includes('single_select') &&
    types.includes('quick_reply')),
    `mixed flow buttons: ${types}`);
  assert.ok(types.filter(t => t === 'quick_reply').length >= 4,
    `menu doors survive decoration: ${types}`);
  // Anti-mix law holds for any reply, both send shapes.
  const mixed = { text: 'x', buttons: [{ label: 'A', id: '.wallet' }],
    list: { title: 'L', sections: [{ title: 'S',
      rows: [{ id: '.shop', title: 'Shop' }] }] } };
  const p2 = interactivePayload(mixed, []);
  assert.ok(!p2.interactive.nativeFlow.buttons
    .some(b => b.type === 'single_select'), 'list dropped when mixed');
  const proto = nativeCardContent(mixed, {}, []);
  assert.ok(!proto.interactiveMessage.nativeFlowMessage.buttons
    .some(b => b.name === 'single_select'), 'relay shape same law');
  // List alone still rides (feature not dead).
  const alone = interactivePayload({ text: 'x', list: mixed.list }, []);
  assert.equal(alone.interactive.nativeFlow.buttons[0].type,
    'single_select');
});

test('orisha: every listed orisha on the page is tappable', async () => {
  const p = mk();
  const r1 = await say(p, A, '.orisha');
  for (const id of ['.orisha shango', '.orisha ogun', '.orisha oshun',
    '.orisha yemoja', '.orisha page 2'])
    assert.ok(btnIds(r1).includes(id), `${id} in ${btnIds(r1)}`);
  const r3 = await say(p, A, '.orisha page 3');
  assert.ok(btnIds(r3).includes('.orisha aja'), btnIds(r3).join());
  assert.ok(btnIds(r3).some(id => id === '.orisha page 2' ||
    id === '.ifa'), `page3 door ${btnIds(r3)}`);
});

test('delivery: funnel counts never contradict', () => {
  const l = new DeliveryLedger(500);
  for (let i = 0; i < 7; i++) l.record({ id: 'm' + i, kind: 'card' });
  for (let i = 0; i < 7; i++) l.update('m' + i, 'read');
  const view = deliveryView(l);
  assert.match(view, /sent 7/);
  assert.match(view, /delivered 7/);
  assert.match(view, /read 7/);
  assert.ok(!/sent 0/.test(view), view);
});

test('assistant: safe match actually runs, shows the money', async () => {
  const p = mk();
  const r = await say(p, A, '.assistant show my money');
  assert.match(r.text, /wallet/i);
  assert.match(r.text, /₦/);
  assert.ok(!/did not run|your tap runs/i.test(r.text), r.text);
  const bad = await say(p, A, '.assistant remove spammer');
  assert.ok(!btnIds(bad).includes('.kick'), btnIds(bad).join());
});

test('mint supply: genesis + legacy reconciles circulating', async () => {
  const p = mk();
  await say(p, A, '.wallet'); // starter money, pre-ledger
  const r = await say(p, A, '.mint supply');
  assert.match(r.text, /pre-ledger|legacy|before the ledger/i);
  assert.match(r.text, /balance|reconcile/i);
  const nums = [...r.text.matchAll(/₦([\d,]+)/g)]
    .map(m => Number(m[1].replace(/,/g, '')));
  assert.ok(nums.some(n => n > 0), `nonzero figures ${nums}`);
});
