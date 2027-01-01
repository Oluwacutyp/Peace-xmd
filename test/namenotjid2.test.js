import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderDisplayNames, renderDirectSend, renderRelayMessage } from '../src/nametag.js';
const users = { '2348000000002@s.whatsapp.net': { name: 'Stephanie Devon' } };
const D = '@2348000000002';

test('namenotjid2: direct poll/contacts/list/location render names, ids untouched', () => {
  const poll = renderDirectSend({ poll: { name: `Best ${D}?`, values: [D, 'No'], selectableCount: 1 } }, users);
  assert.equal(poll.poll.name, 'Best @Stephanie Devon?');
  assert.deepEqual(poll.poll.values, ['@Stephanie Devon', 'No']);
  assert.ok(poll.mentions.includes('2348000000002@s.whatsapp.net'));
  const card = renderDirectSend({ contacts: { displayName: D, contacts: [{ vcard: `FN:${D}` }] } }, users);
  assert.equal(card.contacts.displayName, '@Stephanie Devon');
  assert.equal(card.contacts.contacts[0].vcard, `FN:${D}`); // vcard never rewritten
  const list = renderDirectSend({ text: 'x', footer: D, title: D, buttonText: D,
    sections: [{ title: D, rows: [{ title: D, description: D, rowId: D }] }] }, users);
  assert.equal(list.footer, '@Stephanie Devon');
  assert.equal(list.buttonText, '@Stephanie Devon');
  assert.equal(list.sections[0].rows[0].title, '@Stephanie Devon');
  assert.equal(list.sections[0].rows[0].rowId, D);
  const loc = renderDirectSend({ location: { degreesLatitude: 1, degreesLongitude: 2, name: D, address: D } }, users);
  assert.equal(loc.location.name, '@Stephanie Devon');
  assert.equal(loc.location.address, '@Stephanie Devon');
});

test('namenotjid2: direct send never mutates caller, unknown keeps digits', () => {
  const orig = { poll: { name: `Best ${D}?`, values: [D] } };
  renderDirectSend(orig, users);
  assert.equal(orig.poll.name, `Best ${D}?`);
  assert.equal(orig.poll.values[0], D);
  const unknown = renderDirectSend({ poll: { name: 'Best @2348999999999?', values: ['@2348999999999'] } }, users);
  assert.equal(unknown.poll.name, 'Best @2348999999999?');
});

test('namenotjid2: reply name/subtitle/buttonText/address + relay address/message render', () => {
  const r = renderDisplayNames({ text: 'hi', name: D, subtitle: D, buttonText: D, address: D, mentions: [] }, users);
  assert.equal(r.name, '@Stephanie Devon');
  assert.equal(r.subtitle, '@Stephanie Devon');
  assert.equal(r.buttonText, '@Stephanie Devon');
  assert.equal(r.address, '@Stephanie Devon');
  const relay = renderRelayMessage({ eventMessage: { name: D, location: { name: D, address: D } },
    orderMessage: { message: D } }, users);
  assert.equal(relay.eventMessage.location.address, '@Stephanie Devon');
  assert.equal(relay.orderMessage.message, '@Stephanie Devon');
});
