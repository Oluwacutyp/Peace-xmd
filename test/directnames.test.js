import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { renderDirectSend } from '../src/nametag.js';

const users = {
  '2348000000002@s.whatsapp.net': { name: 'Stephanie Devon' },
  '12345678901234@lid': { name: 'Lid Person' },
  '2348000000003@s.whatsapp.net': { name: 'Player' },
};

test('directnames: .getpp caption names known person, mention intact', () => {
  const payload = { image: { url: 'x' }, caption: '🖼️ @2348000000002',
    mentions: ['2348000000002@s.whatsapp.net'] };
  const out = renderDirectSend(payload, users);
  assert.equal(out.caption, '🖼️ @Stephanie Devon');
  assert.deepEqual(out.mentions, ['2348000000002@s.whatsapp.net']);
  assert.equal(payload.caption, '🖼️ @2348000000002'); // caller untouched
});

test('directnames: LID caption (no mention attached) names + tags LID', () => {
  const out = renderDirectSend(
    { image: { url: 'x' }, caption: '🖼️ @12345678901234', mentions: [] }, users);
  assert.equal(out.caption, '🖼️ @Lid Person');
  assert.deepEqual(out.mentions, ['12345678901234@lid']);
});

test('directnames: tagall-style text renders every known tag', () => {
  const out = renderDirectSend({ text: '@2348000000002 @12345678901234',
    mentions: ['2348000000002@s.whatsapp.net', '12345678901234@lid'] }, users);
  assert.equal(out.text, '@Stephanie Devon @Lid Person');
  assert.equal(out.mentions.length, 2);
});

test('directnames: unknown / Player keep honest @digits, same object', () => {
  const payload = { text: '@2348999999999 @2348000000003', mentions: [] };
  assert.equal(renderDirectSend(payload, users), payload);
});

test('directnames: non-text payloads untouched', () => {
  for (const payload of [
    { delete: { id: 'x' } }, { react: { text: '🥷🏼', key: {} } },
    { sticker: Buffer.from('x') },
    { pin: {}, type: 1 }, null, undefined, 'text',
  ]) assert.equal(renderDirectSend(payload, users), payload);
  // namenotjid2: plain-poll name/values now render (was the stale pin)
  assert.equal(renderDirectSend(
    { poll: { name: '@2348000000002', values: ['a'] } }, users).poll.name,
    '@Stephanie Devon');
});

test('directnames: no-tag text untouched, extra fields preserved', () => {
  const plain = { text: 'hello', mentions: [] };
  assert.equal(renderDirectSend(plain, users), plain);
  const out = renderDirectSend({ document: Buffer.from('x'),
    fileName: 'a.vcf', caption: '📇 @2348000000002', mentions: [] }, users);
  assert.equal(out.fileName, 'a.vcf');
  assert.equal(out.caption, '📇 @Stephanie Devon');
});

test('directnames: whatsapp wrapper routes direct sends through helper', () => {
  const src = fs.readFileSync(new URL('../src/whatsapp.js', import.meta.url), 'utf8');
  assert.match(src, /import \{ renderDirectSend, renderRelayMessage \} from '\.\/nametag\.js';/);
  assert.match(src, /content = renderDirectSend\(content, scopeUsers\(peace\.db,/);
  // Rendered text is what the self-guard notes (echo matches).
  assert.ok(src.indexOf('renderDirectSend(content') <
    src.indexOf('selfGuard.noteSentText(content?.text)'));
});
