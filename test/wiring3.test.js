import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { rssMbSafe, memLevel } from '../src/lowmem.js';

const srcDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src');

test('wiring3: every named src import resolves to a real export', () => {
  const files = fs.readdirSync(srcDir).filter(f => f.endsWith('.js'));
  const exportsOf = {};
  for (const f of files) {
    const s = fs.readFileSync(path.join(srcDir, f), 'utf8');
    const ex = new Set([...s.matchAll(
      /export\s+(?:async\s+)?(?:function\*?|const|let|var|class)\s+(\w+)/g)]
      .map(m => m[1]));
    for (const m of s.matchAll(/export\s*\{([^}]+)\}/g))
      for (const p of m[1].split(','))
        if (p.trim()) ex.add(p.trim().split(' as ').at(-1).trim());
    exportsOf[f] = ex;
  }
  const bad = [];
  for (const f of files) {
    const s = fs.readFileSync(path.join(srcDir, f), 'utf8');
    for (const m of s.matchAll(
      /import\s*\{([^}]+)\}\s*from\s*'\.\/([\w.-]+\.js)'/gs)) {
      if (!exportsOf[m[2]]) { bad.push(`${f} -> missing ${m[2]}`); continue; }
      for (const p of m[1].split(',')) {
        const name = p.trim().split(' as ')[0].trim();
        if (name && !exportsOf[m[2]].has(name))
          bad.push(`${f} imports { ${name} } from ${m[2]} (not exported)`);
      }
    }
  }
  assert.deepEqual(bad, []);
});

test('wiring3: rssMbSafe unknown is null, never invented 0', () => {
  assert.equal(rssMbSafe(() => { throw new Error('no /proc'); }), null);
  assert.equal(rssMbSafe(() => NaN), null);
  assert.equal(rssMbSafe(() => -1), null);
  assert.equal(rssMbSafe(() => 350 * 1048576), 350);
  assert.equal(memLevel(rssMbSafe(() => { throw new Error('x'); })).level,
    'unknown');
  const live = rssMbSafe();
  assert.ok(live === null || (Number.isFinite(live) && live > 0));
});
