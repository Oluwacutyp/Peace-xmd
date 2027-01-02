// Next79 probe: city-store junk (next78 residual city stores).
// Junk cityFunds 1e16 + cityCorruption 1e12 made .tax revolt
// seize and split ₦2.5e15 to citizens present (wallet mint);
// string/bool cityWorks levels ('5'/true) granted free Lv5/Lv1
// public works never bought; junk-node fund/tax keys and a
// 5000-char citySkimmer persisted forever. Exact generated
// shapes only; real city records kept at face.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { Peace } from '../src/engine.js';
const OWN='2348065574087@s.whatsapp.net';
const boot=db=>{const dir=fs.mkdtempSync(path.join(os.tmpdir(),'peace-doorjunk20-'));
 const file=path.join(dir,'peace.json'); fs.writeFileSync(file,JSON.stringify(db));
 return new Peace({file,owner:'2348065574087',rng:()=>0.5,fetchImpl:async()=>{throw new Error('offline')}});};
const H=(p,text)=>p.handle({from:OWN,name:'Peace',chat:OWN,text,mentions:[],
 isGroup:false,isAdmin:true});
const clean=r=>{assert.doesNotMatch(r.text,/failed \(internal\)|\[object Object\]|Invalid Date|undefined|NaN|banana/);return r;};
const seed=city=>({scopes:{arena:{users:{
 [OWN]:{name:'Peace',wallet:5000000,bank:1000000}}}},...city});

test('doorjunk20: junk fund/corruption never revolt-mints',async()=>{
 const p=boot(seed({cityFunds:{yaba:1e16,banana:5e15},
  cityCorruption:{yaba:1e12},citySkim:{yaba:1e16}}));
 assert.ok(p.db.cityFunds.yaba<=1e15,`fund uncapped ${p.db.cityFunds.yaba}`);
 assert.equal(p.db.cityFunds.banana,undefined);
 assert.ok(p.db.cityCorruption.yaba<=100000,
  `corruption uncapped ${p.db.cityCorruption.yaba}`);
 assert.ok(p.db.citySkim.yaba<=1e15,`skim uncapped ${p.db.citySkim.yaba}`);
 const r=clean(await H(p,'.tax'));
 assert.doesNotMatch(r.text,/1000000000000|₦10,000,000,000,000,000/);
 // Real fund/corruption kept at face.
 const q=boot(seed({cityFunds:{yaba:750000},cityCorruption:{yaba:7},
  citySkim:{yaba:120000}}));
 assert.equal(q.db.cityFunds.yaba,750000);
 assert.equal(q.db.cityCorruption.yaba,7);
 assert.equal(q.db.citySkim.yaba,120000);
 const s=clean(await H(q,'.tax'));
 assert.match(s.text,/City fund: ₦750,000/);
 assert.match(s.text,/corruption index 7/);
});

test('doorjunk20: junk works levels grant no free works',async()=>{
 const p=boot(seed({cityWorks:{yaba:{hospital:'5',road:true,
  police:99,events:-3,evil:'x'.repeat(100)},banana:{hospital:5}}}));
 const r=clean(await H(p,'.tax'));
 assert.match(r.text,/hospital Lv0/);
 assert.match(r.text,/road Lv0/);
 assert.match(r.text,/police Lv5/);
 assert.match(r.text,/events Lv0/);
 assert.equal(p.db.cityWorks.yaba.evil,undefined);
 assert.equal(p.db.cityWorks.banana,undefined);
 // Real works kept at face.
 const q=boot(seed({cityWorks:{yaba:{hospital:2,road:1,police:0,events:3}}}));
 const s=clean(await H(q,'.tax'));
 assert.match(s.text,/hospital Lv2/);
 assert.match(s.text,/events Lv3/);
});

test('doorjunk20: junk tax/skimmer shapes drop, real kept',async()=>{
 const p=boot(seed({cityTax:{yaba:0.12,banana:0.3},
  citySkimmer:{yaba:'x'.repeat(5000),banana:OWN}}));
 clean(await H(p,'.tax'));
 assert.equal(p.db.cityTax.yaba,0.12);
 assert.equal(p.db.cityTax.banana,undefined);
 assert.equal(p.db.citySkimmer.yaba,undefined);
 assert.equal(p.db.citySkimmer.banana,undefined);
 // Real skimmer kept; audit still answers clean.
 const q=boot(seed({cityTax:{yaba:0.12},citySkimmer:{yaba:OWN},
  cityCorruption:{yaba:4},citySkim:{yaba:50000},
  cityFunds:{yaba:100000}}));
 assert.equal(q.db.citySkimmer.yaba,OWN);
 clean(await H(q,'.tax audit'));
});
