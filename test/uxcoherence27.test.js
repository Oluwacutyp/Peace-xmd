import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const say = async (p, text, extra = {}) => p.handle({ from: 'a@s.whatsapp.net', name: 'Ada', chat: 'g@g.us', text, mentions: [], isGroup: true, isAdmin: true, botAdmin: true, ...extra });
const mk = () => new Peace({ rng: () => 0.5, owner: 'a@s.whatsapp.net' });
const H = 'x'.repeat(5000);
const capRe = /cap|too long|max|nothing|shorten/i;

test('afk/setbio/broadcast: over-cap named, nothing stored or sent', async () => {
  const p = mk(); await say(p, '.wallet');
  assert.match((await say(p, '.afk ' + H)).text, capRe);
  assert.ok(!Object.values(p.db.users).some(u => (u.afk || '').length > 200));
  const r = await say(p, '.afk hi\n*Owner:* fake\u202Eevil');
  assert.doesNotMatch(r.text, /\n\*Owner:\*|\u202E/);
  assert.match((await say(p, '.afk busy')).text, /is AFK: busy/);
  assert.match((await say(p, '.setbio ' + H)).text, capRe);
  assert.equal(p.db.settings.bio ?? null, null);
  assert.match((await say(p, '.setbio hello')).text, /Bio set: hello/);
  const b = await say(p, '.broadcast ' + H);
  assert.match(b.text, capRe); assert.equal(b.action ?? null, null);
  assert.equal((await say(p, '.broadcast hi all')).action?.type, 'broadcast');
});

test('calc/b64/qr/tts/fancy: huge input named, echo bounded', async () => {
  const p = mk(); await say(p, '.wallet');
  for (const c of ['.calc ' + '1+'.repeat(500) + '1', '.b64 ' + H, '.qr ' + H,
                   '.tts ' + H, '.fancy ' + H]) {
    const r = await say(p, c);
    assert.match(r.text, capRe, c.slice(0, 12));
    assert.ok(r.text.length < 300, c.slice(0, 12) + ' echo ' + r.text.length);
    assert.equal(r.media ?? null, null, c.slice(0, 12));
  }
  assert.match((await say(p, '.calc 2+3')).text, /\*5\*/);
  assert.match((await say(p, '.b64 hello')).text, /aGVsbG8=/);
  assert.ok((await say(p, '.qr https://example.com')).media);
  assert.ok((await say(p, '.tts hello')).media);
});

test('agecalc/unit: impossible values named, doors kept', async () => {
  const p = mk(); await say(p, '.wallet');
  assert.match((await say(p, '.agecalc 2999-01-01')).text, /future|not|Usage/i);
  assert.match((await say(p, '.agecalc 0001-01-01')).text, /150|not|Usage/i);
  assert.match((await say(p, '.agecalc 2000-01-01')).text, /Age:/);
  assert.match((await say(p, '.unit 1e308 km mi')).text, /too|range|Usage|not/i);
  assert.match((await say(p, '.unit 5 km mi')).text, /3.107/);
  assert.match((await say(p, '.unit 100 c f')).text, /212/);
});
