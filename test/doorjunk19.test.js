// Next78 probe: profile/economy scalar junk (next77 residual
// taxArrears + remaining stores). Junk arrests/seizures/injury
// rendered banana/[object Object] on .wallet; junk afk object
// echoed [object Object] to mentioners and a 5000-char wall
// bypassed the 200 cap; negative credit defaults boosted the
// score/limit; future created granted permanent newbie shield
// age; junk insured/lawyer truthy granted cover never bought;
// junk taxArrears/looted shapes persisted. Exact generated
// shapes only; real records kept at face.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { Peace } from '../src/engine.js';
const OWN='2348065574087@s.whatsapp.net', B='2349000000001@s.whatsapp.net';
const boot=db=>{const dir=fs.mkdtempSync(path.join(os.tmpdir(),'peace-doorjunk19-'));
 const file=path.join(dir,'peace.json'); fs.writeFileSync(file,JSON.stringify(db));
 return new Peace({file,owner:'2348065574087',rng:()=>0.5,fetchImpl:async()=>{throw new Error('offline')}});};
const H=(p,text,from=OWN,mentions=[])=>p.handle({from,name:'Peace',chat:from,text,mentions,
 isGroup:false,isAdmin:true});
const clean=r=>{assert.doesNotMatch(r.text,/failed \(internal\)|\[object Object\]|Invalid Date|undefined|NaN|banana/);return r;};
const seedU=(extra={},bextra={})=>({scopes:{arena:{users:{
 [OWN]:{name:'Peace',wallet:5000000,bank:1000000,...extra},
 [B]:{name:'Bola',wallet:5000,...bextra}}}}});

test('doorjunk19: record/afk junk never renders banana or object',async()=>{
 const p=boot(seedU({arrests:1e12,seizures:'banana',injury:{evil:1}},
   {afk:{evil:1}}));
 let r=clean(await H(p,'.wallet'));
 assert.doesNotMatch(r.text,/1000000000000 arrest/);
 r=await H(p,'hi @2349000000001',OWN,[B]);
 assert.ok(!r||!/is AFK/.test(r.text||''));
 const q=boot(seedU({},{afk:'x'.repeat(5000)}));
 r=clean(await H(q,'hi @2349000000001',OWN,[B]));
 assert.ok(r.text.length<300,`afk wall echoed ${r.text.length}`);
 // Real record/afk kept at face.
 const s=boot(seedU({arrests:2,seizures:1,injury:1},{afk:'at market'}));
 r=clean(await H(s,'.wallet'));
 assert.match(r.text,/2 arrest\(s\) · 1 seizure\(s\) · ICU injury 1/);
 r=clean(await H(s,'hi @2349000000001',OWN,[B]));
 assert.match(r.text,/Bola is AFK: at market/);
});

test('doorjunk19: credit/created/insured junk grants no benefit',async()=>{
 const p=boot(seedU({credit:{repaid:'banana',defaults:-99},
   created:1e20,insured:'banana',lawyer:{evil:1},
   lawyerUntil:Date.now()+7*864e5,attackedFirst:'banana'}));
 const u=p.db.users[OWN];
 assert.equal(u.credit.defaults,0);
 assert.equal(u.credit.repaid,0);
 assert.ok(!u.created||u.created<=Date.now()+3600e3,
   `future created kept: ${u.created}`);
 assert.notEqual(u.insured,true);
 assert.notEqual(u.lawyer,true);
 const r=clean(await H(p,'.loan'));
 assert.doesNotMatch(r.text,/score 850\/850/);
 // Real credit/created/insured kept at face.
 const born=Date.now()-90*864e5;
 const q=boot(seedU({credit:{repaid:3,defaults:1},created:born,
   insured:true,lawyer:true,lawyerUntil:Date.now()+7*864e5}));
 assert.equal(q.db.users[OWN].credit.repaid,3);
 assert.equal(q.db.users[OWN].credit.defaults,1);
 assert.equal(q.db.users[OWN].created,born);
 assert.equal(q.db.users[OWN].insured,true);
 assert.equal(q.db.users[OWN].lawyer,true);
});

test('doorjunk19: tax/loot scalar junk shapes reset, real kept',async()=>{
 const p=boot(seedU({taxArrears:{evil:1},looted:'banana',
   lostLoot:-5,lastTaxDay:'banana',creditScore:{evil:1}}));
 clean(await H(p,'.tax'));
 const u=p.db.users[OWN];
 assert.ok(Number.isFinite(u.taxArrears)&&u.taxArrears>=0);
 assert.equal(u.looted,0); assert.equal(u.lostLoot,0);
 // Real arrears/loot kept at face (partial pay still works).
 const q=boot(seedU({taxArrears:250000,looted:12345,lostLoot:678,
   lastTaxDay:Math.floor((Date.now()+3600e3)/864e5)}));
 const r=clean(await H(q,'.tax'));
 assert.match(r.text,/Your arrears: ₦250,000/);
 assert.equal(q.db.users[OWN].looted,12345);
 assert.equal(q.db.users[OWN].lostLoot,678);
});
