import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { resolvePort, routePath, webAuthorized } from '../src/webpair.js';

test('portready: PORT garbage never becomes a socket path or crash', () => {
  assert.equal(resolvePort(undefined), 8080);
  assert.equal(resolvePort(''), 8080);
  assert.equal(resolvePort('8080'), 8080);
  assert.equal(resolvePort(' 3000 '), 3000);
  assert.equal(resolvePort(3000), 3000);
  for (const bad of ['banana', '99999', '-1', '0', '80.5', '8080x', '1e3', null, {}, []])
    assert.equal(resolvePort(bad), 8080, String(bad));
  assert.equal(resolvePort('bad', 9000), 9000);
});

test('portready: health detail reachable, prefix routes refused', () => {
  assert.equal(routePath('/healthz?token=x'), '/healthz');
  assert.equal(routePath('/?token=x'), '/');
  assert.equal(routePath('/pair?token=x'), '/pair');
  assert.equal(routePath('/pairXYZ?token=x'), '/pairXYZ');
  assert.equal(routePath('/metricsXYZ'), '/metricsXYZ');
  assert.equal(routePath(undefined), '');
  assert.equal(routePath('http://[bad'), '');
  assert.equal(webAuthorized('/healthz?token=s3cret', 's3cret'), true);
});

test('portready: whatsapp wires exact routes, bounded pair body, safe port', () => {
  const src = fs.readFileSync(new URL('../src/whatsapp.js', import.meta.url), 'utf8');
  assert.match(src, /routePath\(req\.url\)/);
  assert.match(src, /path === '\/pair'/);
  assert.match(src, /path === '\/metrics'/);
  assert.match(src, /path === '\/healthz' \|\| path === '\/'/);
  assert.doesNotMatch(src, /req\.url\?\.startsWith\('\/pair'\)/);
  assert.match(src, /listen\(resolvePort\(process\.env\.PORT\)\)/);
  assert.match(src, /413/);
});
