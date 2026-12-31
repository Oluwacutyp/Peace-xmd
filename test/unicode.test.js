import test from 'node:test';
import assert from 'node:assert';
import { boldSans, smallCaps, monoNum, frame, bar } from '../src/unicode.js';
import { houseMenu, houseProducts } from '../src/house.js';
import { menuCaption } from '../src/menucard.js';
import { templateCaption } from '../src/chanauto.js';

test('unicode kit maps', () => {
  assert.equal(boldSans('PEACE 2460'), '𝗣𝗘𝗔𝗖𝗘 𝟮𝟰𝟲𝟬');
  assert.equal(smallCaps('Telegram'), 'ᴛᴇʟᴇɢʀᴀᴍ');
  assert.equal(monoNum(2460), '𝟸𝟺𝟼𝟶');
  assert.ok(frame('HOUSE').includes('𝗛𝗢𝗨𝗦𝗘'));
  assert.ok(bar(50).startsWith('█████░░░░░'));
});

test('captions styled headline/labels/counts, body/footer/links plain', () => {
  const menu = menuCaption({ name: 'peace' });
  assert.ok(menu.includes(boldSans('PEACE-XMD')));
  assert.ok(menu.includes(monoNum(2771) + ' commands'));
  assert.ok(menu.includes(smallCaps('jianghu')));
  assert.ok(menu.includes('https://t.me/mjhmtgrg')); // link unstyled
  assert.ok(menu.includes('✦ Think Creativity · Think Peace ✦')); // signature unstyled
  const house = houseMenu();
  assert.ok(house.includes(boldSans('PEACE-XMD · peacethefirst')));
  assert.ok(house.includes('Powered by peacethefirst')); // footer unstyled
  assert.ok(houseProducts().includes(boldSans('JobForge')));
  const chan = templateCaption('pair code shipped', 'build log');
  assert.ok(chan.includes(boldSans('PEACETHEFIRST')));
  assert.ok(chan.includes('pair code shipped')); // body unstyled
  assert.ok(chan.includes('[' + smallCaps('build log') + ']'));
  assert.ok(chan.length <= 1024 && menu.length <= 1024);
});
