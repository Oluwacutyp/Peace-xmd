// Scene-delta-door novelsystems remaining flat stone walls:
// premium/ransom/license/renewal/compulsory/deepening/stamp/
// buyback/dowry/contribute-amount + syndicate hires + tribute
// usage. Exact missing, why, working earn door that commits,
// never a flat "(you hold X)" database print.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel } from '../src/novelsystems.js';
const A = 'a@s.whatsapp.net', B = 'b@s.whatsapp.net';
const make = () => new Peace({ owner: 'owner@s.whatsapp.net', rng: () => 0.99,
  fetchImpl: async () => ({ ok: false, status: 404, json: async () => ({}), text: async () => '' }) });
const dm = (p, text, from = A, name = 'Ada', mentions = []) => p.handle({ from, name,
  chat: '', text, isGroup: false, isAdmin: true, botAdmin: true, mentions });
const ids = r => (r.buttons || []).map(b => typeof b === 'string' ? b : b.id);
const rows = r => (r.list?.sections || []).flatMap(s => s.rows || []).map(x => x.id);
const H = 3600e3, DAY = 86400e3;
const setup = async () => { const p = make(); const a = p.user(A, 'Ada');
  a.created = Date.now() - 72 * H; const j = ensureJ(a);
  j.energy = 100; j.sect = 'azure'; j.region = 'kaifeng'; j.stones = 10;
  const b = p.user(B, 'Bea'); b.created = Date.now() - 72 * H;
  ensureJ(b).energy = 100;
  await dm(p, '.vendettaboard');
  return { p, a, j, n: ensureNovel(a), w: p.db.novelWorld }; };
const gate = (r, want, more) => {
  assert.match(r.text, new RegExp(`wants ${want}`));
  assert.match(r.text, new RegExp(`${more} more`));
  assert.ok(ids(r).includes('.sect errand'), 'earn door commits');
  assert.ok(rows(r).includes('.sect errand'), 'quick-menu row');
};

test('scenedelta21: premium/ransom/license/renewal/compulsory walls exact', async () => {
  const { p, j, w } = await setup();
  w.trees = { kaifeng: { owner: A } };
  let r = await dm(p, '.vendettaboard insure 500');
  gate(r, 50, 40); assert.match(r.text, /500 cover|7 days/);
  assert.doesNotMatch(r.text, /Premium is 50 stones for 500 cover \(you hold/);
  // Ransom, insurance covering part: need is the uncovered rest.
  w.heartRansoms = { [B]: { planter: A, stones: 80, region: 'kaifeng' } };
  r = await dm(p, '.betrayal ransom pay');
  gate(r, 80, 70); assert.match(r.text, /ransom/i);
  assert.match(r.text, /factionwar/, 'war alternative named');
  assert.doesNotMatch(r.text, /The ransom is 80 stones \(you hold/);
  // License listing.
  w.patents = { jade: { name: 'Jade', owner: B, ownerName: 'Bea',
    expiresAt: Date.now() + 10 * DAY } };
  w.licenseListings = [{ id: 7, patent: 'Jade', price: 90, owner: B }];
  r = await dm(p, '.patentmarket buy 7');
  gate(r, 90, 80); assert.match(r.text, /Jade/);
  assert.doesNotMatch(r.text, /License #7 \(Jade\) costs 90 stones \(you hold/);
  // Renewal of own patent.
  w.patents.mine = { name: 'Mine', owner: A, ownerName: 'Ada',
    expiresAt: Date.now() + 10 * DAY };
  r = await dm(p, '.patentterm renew Mine');
  gate(r, 60, 50); assert.match(r.text, /30 days|term/);
  assert.doesNotMatch(r.text, /Renewing Mine costs 60 stones \(you hold/);
  // Compulsory license (no cheaper listing standing).
  w.licenseListings = [];
  r = await dm(p, '.patentcompulsory license Jade');
  gate(r, 120, 110); assert.match(r.text, /court|royalty-free/);
  assert.doesNotMatch(r.text, /A compulsory license costs 120 stones \(you hold/);
  assert.equal(j.stones, 10, 'no stones moved on any wall');
});

test('scenedelta21: contribute/pool/dowry/deepening/stamp walls exact', async () => {
  const { p, n, w } = await setup();
  n.hunterGuild = true;
  let r = await dm(p, '.hunterhall contribute 500');
  gate(r, 500, 490); assert.match(r.text, /hall/i);
  assert.doesNotMatch(r.text, /Contributing 500 stones to the hall \(you hold/);
  r = await dm(p, '.hallpool pool contribute 400');
  gate(r, 400, 390); assert.match(r.text, /pool|cover/i);
  assert.doesNotMatch(r.text, /Contributing 400 stones to the pool \(you hold/);
  n.household = { name: 'Ada House',
    spouse: { id: B, houseName: 'Bea House', dowry: 0 } };
  r = await dm(p, '.leaguedivision dowry 300');
  gate(r, 300, 290); assert.match(r.text, /Bea House/);
  assert.doesNotMatch(r.text, /Dowry pays 300 stones to Bea House \(you hold/);
  w.hunterHall.fund = 5000; w.hunterHall.level = 5;
  w.hunterHall.upgrades = { infirmary: 1 };
  r = await dm(p, '.halltier upgrade infirmary');
  gate(r, 1500, 1490); assert.match(r.text, /Infirmary/);
  assert.doesNotMatch(r.text, /Deepening the Infirmary to tier 2 costs 1500 stones \(you hold/);
  n.regalia = ['crown']; n.provenanceVerified = [];
  r = await dm(p, '.relicprovenance stamp crown');
  gate(r, 30, 20); assert.match(r.text, /heir power|provenance/i);
  assert.doesNotMatch(r.text, /Stamping provenance costs 30 stones \(you hold/);
});

test('scenedelta21: tribute/hire/gen10-hire/buyback walls exact', async () => {
  const { p, n, w } = await setup();
  n.higher.faction = 'courtremnant';
  w.pacts = { 'courtremnant+dragonpalace': { type: 'truce',
    until: Date.now() + 2 * DAY, tribute: 0 } };
  let r = await dm(p, '.factionpact tribute dragonpalace 50');
  gate(r, 50, 40); assert.match(r.text, /truce/i);
  assert.doesNotMatch(r.text, /Usage: \.factionpact tribute/);
  // Under the 25 floor still teaches usage, honestly.
  r = await dm(p, '.factionpact tribute dragonpalace 10');
  assert.match(r.text, /Usage: \.factionpact tribute/);
  n.offspring = [{ name: 'Mate5', gen: 5 }, { name: 'Mate9', gen: 9 }];
  w.studSyndicates = [
    { id: 3, owner: B, ownerName: 'Bea', price: 200, members: { [B]: 'Bea' },
      hires: 0, stud: { name: 'Origin', gen: 6, pedigree: 900 } },
    { id: 4, owner: B, ownerName: 'Bea', price: 300, members: { [B]: 'Bea' },
      hires: 0, gen10: true, stud: { name: 'Void', gen: 10, pedigree: 2000 } }];
  r = await dm(p, '.petsource syndicate hire 3');
  gate(r, 200, 190); assert.match(r.text, /pedigree 900/);
  assert.doesNotMatch(r.text, /Syndicate hire #3 costs 200 stones \(pedigree 900; you hold/);
  r = await dm(p, '.gen10syndicate hire 4');
  gate(r, 300, 290); assert.match(r.text, /pedigree 2000/);
  assert.doesNotMatch(r.text, /Gen10 syndicate hire #4 costs 300 stones \(pedigree 2000; you hold/);
  w.counterBidAuctionSales = [{ lot: 9, seller: A, winner: B,
    winnerName: 'Bea', price: 100, pieces: ['crown'] }];
  r = await dm(p, '.forgerycompound buyback 9');
  gate(r, 110, 100); assert.match(r.text, /110%|Bea/);
  assert.doesNotMatch(r.text, /The buyback pays 110 stones \(110% of 100\) to Bea \(you hold/);
});

test('scenedelta21: no flat premium/ransom/license/contribute wall remains', () => {
  const ns = readFileSync(new URL('../src/novelsystems.js', import.meta.url), 'utf8');
  for (const flat of [/Premium is \$\{premium\} stones/,
    /The ransom is \$\{ransom\.stones\} stones/,
    /Syndicate hire #\$\{lot\.id\} costs/,
    /License #\$\{listing\.id\} \(\$\{listing\.patent\}\) costs/,
    /Contributing \$\{amount\} stones to the (hall|pool)/,
    /Renewing \$\{patent\.name\} costs/,
    /Dowry pays \$\{amount\} stones/,
    /A compulsory license costs/,
    /Deepening the \$\{label\} to tier 2 costs/,
    /Stamping provenance costs/,
    /Gen10 syndicate hire #\$\{lot\.id\} costs/,
    /The buyback pays \$\{price\} stones/,
    /stones≥25> \(you hold \$\{j\.stones\}\)/])
    assert.doesNotMatch(ns, flat);
});
