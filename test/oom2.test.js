// OOM round 2 (owner live: heap128 connected 3121, mem 128-159,
// killed ~4-5min twice = yt-dlp prewarm at 180s + eager novel parse).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { detectLowMem, cgroupLimitBytes } from '../src/lowmem.js';
import { NOVEL_LAZY_COMMANDS, novelLoaded } from '../src/novellazy.js';

const read = p => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('low-mem auto-detects cgroup <=384MB, env overrides', () => {
  assert.equal(detectLowMem({}, 256 * 1048576), true);
  assert.equal(detectLowMem({}, 2 * 1073741824), false);
  assert.equal(detectLowMem({}, null), false);
  assert.equal(detectLowMem({ PEACE_LOW_MEM: 'on' }, null), true);
  assert.equal(detectLowMem({ PEACE_LOW_MEM: 'off' }, 256 * 1048576), false);
  assert.equal(cgroupLimitBytes(() => '268435456\n'), 268435456);
  assert.equal(cgroupLimitBytes(() => 'max\n'), null);
});

test('heap cap 96 on launch surfaces', () => {
  assert.match(JSON.parse(read('package.json')).scripts.start, /--max-old-space-size=96/);
  assert.match(read('Dockerfile'), /--max-old-space-size=96/);
});

test('prewarm zipapp-only on low-mem, pulse/save throttled, timeline on', () => {
  const wa = read('src/whatsapp.js');
  assert.match(wa, /prewarm is zipapp-only/); // playoom2: no PyInstaller spawn on low-mem
  assert.match(wa, /lowMem\(\) \? 60000 : 15000/);
  assert.match(wa, /pulseTicks % 4/);
  assert.match(wa, /startMemTimeline\(\)/);
  assert.match(wa, /messages\.slice\(-30\)/); // append status cap
});

test('novel registry is lazy manifest, names match real module', async () => {
  assert.equal(novelLoaded(), false); // boot path never imported it
  const real = (await import('../src/novelsystems.js')).NOVEL_COMMANDS;
  assert.equal(NOVEL_LAZY_COMMANDS.length, real.length);
  assert.deepEqual(NOVEL_LAZY_COMMANDS.map(c => c.name), real.map(c => c.name));
  assert.deepEqual(NOVEL_LAZY_COMMANDS.map(c => c.aliases), real.map(c => c.aliases));
  // lazy run reaches the real handler
  const sectexam = NOVEL_LAZY_COMMANDS.find(c => c.name === 'sectexam');
  const r = await sectexam.run({ u: {}, args: [] });
  assert.match(r.text, /sect/i);
});

test('no static novelsystems import on boot path', () => {
  for (const f of ['src/commands.js', 'src/novelgaps.js', 'src/novelgaps2.js', 'src/savecodec.js'])
    assert.doesNotMatch(read(f), /from '\.\/novelsystems\.js'/, f);
});
