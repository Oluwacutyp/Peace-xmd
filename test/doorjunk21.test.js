// Next80 probe: ledger/treasury/supply store junk (next79
// residual remaining stores). A null ledger row made
// .moneyledger fail (internal); object kind rendered
// [object Object] with a 200-char id in audit; junk
// systemTreasury/supply 1e18 rendered ₦1,000,000,000,000,000,000
// reserves and 100000000000000000000% inflation. Exact
// generated shapes only; real ledger/treasury kept at face.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { Peace } from '../src/engine.js';
const OWN='2348065574087@s.whatsapp.net';
const boot=db=>{const dir=fs.mkdtempSync(path.join(os.tmpdir(),'peace-doorjunk21-'));
 const file=path.join(dir,'peace.json'); fs.writeFileSync(file,JSON.stringify(db));
 return new Peace({file,owner:'2348065574087',rng:()=>0.5,fetchImpl:async()=>{throw new Error('offline')}});};
const H=(p,text)=>p.handle({from:OWN,name:'Peace',chat:OWN,text,mentions:[],
 isGroup:false,isAdmin:true});
const clean=r=>{assert.doesNotMatch(r.text,/failed \(internal\)|\[object Object\]|Invalid Date|undefined|NaN|banana/);return r;};
const seed=extra=>({scopes:{arena:{users:{
 [OWN]:{name:'Peace',wallet:5000000,bank:1000000}}}},...extra});
const junk=()=>seed({
 systemTreasury:1e18,
 supply:{issued:1e18,burned:1e17,godIssued:1e18,liability:1e18,
  genesis:1e18,seq:1e15},
 ledger:[
  {id:'x'.repeat(200),at:'banana',kind:{evil:1},amount:'banana',
   detail:'D'.repeat(5000),
   debit:{account:OWN,amount:'banana'},
   credit:{account:'treasury:system',amount:1e18}},
  {id:2,at:Date.now(),kind:'mint',amount:1e18,detail:'real-ish',
   debit:{account:'treasury:issuance',amount:1e18},
   credit:{account:OWN,amount:1e18},
   legs:[{account:'a',delta:1e18},{account:'b',delta:-1e18}]},
  'junk',null,42,
  {id:3,at:Date.now()+1e13,kind:'transfer',amount:-5,detail:'future',
   debit:{account:OWN,amount:-5},credit:{account:'x',amount:-5}},
 ]});

test('doorjunk21: junk ledger rows never internal or render raw',async()=>{
 const p=boot(junk());
 const r=clean(await H(p,'.moneyledger'));
 assert.ok(r.text.length<2000,`ledger wall ${r.text.length}`);
 assert.doesNotMatch(r.text,/x{50}|D{200}/);
 const a=clean(await H(p,'.moneyledger audit'));
 assert.doesNotMatch(a.text,/x{50}|₦1,000,000,000,000,000,000/);
 assert.ok(p.db.ledger.every(e=>e&&typeof e==='object'
  &&typeof e.kind==='string'&&e.kind.length<=24
  &&typeof e.detail==='string'&&e.detail.length<=120
  &&Number.isFinite(e.amount)&&e.amount>=0&&e.amount<=1e15),
  'ledger rows not exact-shape');
});

test('doorjunk21: junk treasury/supply capped at wallet bound',async()=>{
 const p=boot(junk());
 const t=clean(await H(p,'.moneyledger treasury'));
 assert.doesNotMatch(t.text,/₦1,000,000,000,000,000,000/);
 assert.ok(p.db.systemTreasury<=1e15,
  `treasury uncapped ${p.db.systemTreasury}`);
 const s=clean(await H(p,'.mint supply'));
 assert.doesNotMatch(s.text,/₦1,000,000,000,000,000,000|Inflation \d{10,}/);
 for(const k of ['issued','burned','godIssued','liability','genesis'])
  assert.ok(p.db.supply[k]<=1e15,`supply.${k} uncapped ${p.db.supply[k]}`);
});

test('doorjunk21: real ledger/treasury/supply kept at face',async()=>{
 const p=boot(seed({systemTreasury:123456789,
  supply:{issued:5000000,burned:100000,godIssued:2000000,
   liability:504900000,genesis:500000000,seq:7},
  ledger:[{id:7,at:Date.now(),kind:'mint',amount:5000000,
   detail:'president-issuance',
   debit:{account:'treasury:issuance',amount:5000000},
   credit:{account:OWN,amount:5000000}}]}));
 const r=clean(await H(p,'.moneyledger'));
 assert.match(r.text,/#7 mint ₦5,000,000 — president-issuance/);
 assert.match(r.text,/balanced/);
 const t=clean(await H(p,'.moneyledger treasury'));
 assert.match(t.text,/System reserve: ₦123,456,789/);
 const s=clean(await H(p,'.mint supply'));
 assert.match(s.text,/Genesis reserve ₦500,000,000/);
 assert.match(s.text,/Printed since: ₦5,000,000/);
 assert.equal(p.db.systemTreasury,123456789);
 assert.equal(p.db.supply.issued,5000000);
});
