import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { resolvePort, webAuthorized } from '../src/webpair.js';

test('port2: garbage fallback never reintroduces socket-path listen', () => {
  for (const bad of ['banana', 0, -1, 80.5, 99999, null, {}, []])
    assert.equal(resolvePort('bad', bad), 8080, String(bad));
  assert.equal(resolvePort('bad', 9000), 9000);
  assert.equal(resolvePort('bad', '9000'), 9000);
});

test('port2: webAuthorized never throws on hostile url/token', () => {
  assert.equal(webAuthorized('http://[bad', 's3cret'), false);
  assert.equal(webAuthorized(undefined, 's3cret'), false);
  assert.equal(webAuthorized('/pair?token=x', 12345), false);
  assert.equal(webAuthorized('/pair?token=s3cret', 's3cret'), true);
  assert.equal(webAuthorized('/pair?token=bad&token=s3cret', 's3cret'), false);
});

test('port2: health server guarded, timed, no-store, generic errors', () => {
  const src = fs.readFileSync(new URL('../src/whatsapp.js', import.meta.url), 'utf8');
  assert.match(src, /const healthServer = http\.createServer/);
  assert.match(src, /healthServer\.headersTimeout/);
  assert.match(src, /healthServer\.requestTimeout/);
  assert.match(src, /no-store/);
  assert.match(src, /405/);
  assert.doesNotMatch(src, /'Pairing failed: ' \+ e\.message/);
  assert.match(src, /catch \(e\) \{[\s\S]{0,300}500/);
});
