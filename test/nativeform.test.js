import test from 'node:test';
import assert from 'node:assert/strict';
import { parseFormSpec, buildFormPayload, parseFormAnswer,
  FormSessions, parseWebviewArgs, BUTTON_ICONS, iconButtons }
  from '../src/nativeform.js';

test('templates + custom spec parse, bounds honest', () => {
  assert.equal(parseFormSpec('feedback').title, 'Galaxy feedback');
  const c = parseFormSpec('custom Clan tryout | Role:Striker/Healer/Scout | Your name | Note?');
  assert.equal(c.title, 'Clan tryout');
  assert.equal(c.fields[0].options.length, 3);
  assert.equal(c.fields[2].required, false);
  assert.match(parseFormSpec('custom X').error, /field/);
  assert.match(parseFormSpec('nope').error, /feedback/);
});

test('payload is a2ui_form with session-suffixed ids, no foreign branding', () => {
  const spec = parseFormSpec('order');
  const { payload, session } = buildFormPayload(spec, 'abc123');
  assert.equal(payload.version, '2');
  assert.equal(payload.payload.type, 'a2ui_form');
  const ids = payload.payload.data.components.map(x => x.id);
  assert.ok(ids.some(i => i.endsWith('_abc123')));
  assert.ok(!JSON.stringify(payload).match(/SILENT|92319/));
  assert.equal(session, 'abc123');
});

test('answer parse: nested response, suffix gate, dedupe store bounded', () => {
  const msg = { key: { id: 'M1', remoteJid: '1@g.us', participant: '2@s.whatsapp.net' },
    message: { interactiveResponseMessage: { nativeFlowResponseMessage:
      { name: 'form_message', paramsJson: JSON.stringify(
        { response: JSON.stringify({ rating_abc123: 'great', name_abc123: 'Peace' }) }) } } } };
  const a = parseFormAnswer(msg);
  assert.equal(a.session, 'abc123');
  assert.deepEqual(a.answers, { rating: 'great', name: 'Peace' });
  const s = new FormSessions({ max: 2, ttlMs: 1000 });
  s.add('a', { chat: 'c', title: 'T', creator: 'x' }, 0);
  s.add('b', { chat: 'c', title: 'T', creator: 'x' }, 0);
  s.add('c', { chat: 'c', title: 'T', creator: 'x' }, 0);
  assert.equal(s.get('a', 10), null); // evicted, bounded
  assert.ok(s.get('c', 10));
  assert.equal(s.get('c', 5000), null); // expired
  assert.equal(s.markSeen('M1'), true);
  assert.equal(s.markSeen('M1'), false);
});

test('webview https only, icons enum only', () => {
  assert.equal(parseWebviewArgs('https://example.com Open site').url,
    'https://example.com/');
  assert.match(parseWebviewArgs('http://example.com').error, /https/);
  assert.match(parseWebviewArgs('javascript:alert(1)').error, /https/);
  assert.ok(BUTTON_ICONS.includes('REVIEW'));
  const b = iconButtons([{ label: 'Rate', id: '.nativeform feedback', icon: 'REVIEW' },
    { label: 'Bad', id: 'x', icon: 'EVIL' }]);
  assert.equal(JSON.parse(b[0].buttonParamsJson).icon, 'REVIEW');
  assert.equal(JSON.parse(b[1].buttonParamsJson).icon, undefined);
});
