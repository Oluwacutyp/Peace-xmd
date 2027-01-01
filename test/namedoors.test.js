import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { isTargetCommand, subcommandDoorOffset } from '../src/nametag.js';

const say = async (p, text, extra = {}) => p.handle({
  from: '2348000000001@s.whatsapp.net', name: 'Ada',
  chat: '2348000000001@s.whatsapp.net', isGroup: false, text, ...extra });
const setup = async () => {
  const p = new Peace({ rng: () => 0.5 });
  await say(p, '.wallet');
  p.user('2348000000002@s.whatsapp.net', 'Stephanie');
  return p;
};

test('namedoors: subcommand doors resolve the name after the subcommand', async () => {
  const p = await setup();
  const fame = await say(p, '.fame bond Stephanie');
  assert.match(fame.text, /Bond with Stephanie/);
  const icu = await say(p, '.icu visit Stephanie');
  assert.doesNotMatch(icu.text, /Visit who/);
  assert.equal(subcommandDoorOffset('federation', null, 'admin remove Stephanie'), 2);
  assert.equal(subcommandDoorOffset('clan', null, 'invite Stephanie'), 1);
  assert.equal(subcommandDoorOffset('give', null, 'Stephanie 100'), 0);
});

test('namedoors: handler-only doors and person fun doors resolve by name', async () => {
  const p = await setup();
  assert.equal(isTargetCommand('title', { name: 'title', usage: '.title' }), true);
  assert.equal(isTargetCommand('warncount', { name: 'warnings', usage: '.warnings' }), true);
  const roast = await say(p, '.roast Stephanie');
  assert.deepEqual(roast.mentions, ['2348000000002@s.whatsapp.net']);
  assert.match(roast.text, /@Stephanie/);
});

test('namedoors: template placeholders never eat the template', async () => {
  const p = await setup();
  assert.equal(isTargetCommand('setgoodbye',
    { name: 'setgoodbye', desc: 'Custom goodbye text (@user placeholder)' }), false);
  const r = await say(p, '.setgoodbye Stephanie has left us',
    { chat: '120363000000000000@g.us', isGroup: true, isAdmin: true, botAdmin: true });
  assert.match(r.text, /Goodbye text set/);
  assert.equal(p.db.groups['120363000000000000@g.us'].goodbyeText,
    'Stephanie has left us');
});

test('namedoors: ambiguous subcommand name fires nothing, names candidates', async () => {
  const p = await setup();
  p.user('2348000000003@s.whatsapp.net', 'Mary Jane');
  p.user('2348000000004@s.whatsapp.net', 'Mary Ann');
  const r = await say(p, '.fame bond Mary');
  assert.match(r.text, /more than one person/);
  assert.match(r.text, /Mary Jane/);
  assert.doesNotMatch(r.text, /@\d{7,}/);
});

test('namedoors: non-door free text untouched', async () => {
  const p = await setup();
  const r = await say(p, '.deposit Stephanie');
  assert.doesNotMatch(r.text, /more than one person/);
});
