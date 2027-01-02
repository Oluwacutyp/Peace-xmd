// Next77 probe: escrow/vehicle/property/streak internals
// (next76 residual remaining stores). Junk vehicleRaces/
// arenaChallenges wager 1e12 expired and refunded ₦1T each as
// wallet mint; junk u.vehicle/u.property bare strings
// internal'd .vehicle/.property forever; junk streak entries
// internal'd .gamestats; future vehicle-business/property-rent
// stamps blocked those doors for 27777777278112h. Exact
// generated shapes only; real records kept.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { Peace } from '../src/engine.js';
const OWN='2348065574087@s.whatsapp.net', B='2349000000001@s.whatsapp.net';
const seed={scopes:{arena:{users:{[OWN]:{name:'Peace',wallet:5000000,cars:{camry:1},land:{yaba:1}},[B]:{name:'Bola',wallet:5000,cars:{camry:1}}}}}};
const boot=db=>{const dir=fs.mkdtempSync(path.join(os.tmpdir(),'peace-doorjunk18-'));
 const file=path.join(dir,'peace.json'); fs.writeFileSync(file,JSON.stringify(db));
 return new Peace({file,owner:'2348065574087',rng:()=>0.5,fetchImpl:async()=>{throw new Error('offline')}});};
const H=(p,text,from=OWN)=>p.handle({from,name:'Peace',chat:from,text,mentions:[],
 isGroup:false,isAdmin:true});
const clean=r=>{assert.doesNotMatch(r.text,/failed \(internal\)|\[object Object\]|Invalid Date|undefined|NaN/);return r;};

test('doorjunk18: junk escrow wager never mints on expiry',async()=>{
 const p=boot({...seed,
  vehicleRaces:{r1:{id:'r1',from:OWN,to:B,wager:1e12,state:'open',
    at:Date.now()-7200e3,expiresAt:Date.now()-3600e3}},
  arenaChallenges:{a1:{id:'a1',from:B,to:OWN,wager:1e12,state:'open',
    at:Date.now()-48*3600e3,expiresAt:Date.now()-3600e3,spectators:'banana'}}});
 let r=clean(await H(p,'.vehicle'));
 assert.ok(p.db.users[OWN].wallet<=5000000+10000000,
   `race refund minted: ${p.db.users[OWN].wallet}`);
 r=clean(await H(p,'.arena'));
 assert.ok(p.db.users[B].wallet<=5000+10000000,
   `arena refund minted: ${p.db.users[B].wallet}`);
 // Real escrow kept at face and refunds in full on expiry.
 const q=boot({...seed,vehicleRaces:{r2:{id:'r2',from:OWN,to:B,wager:250000,
   state:'open',at:Date.now()-7200e3,expiresAt:Date.now()-3600e3}}});
 r=clean(await H(q,'.vehicle'));
 assert.equal(q.db.users[OWN].wallet,5250000);
});

test('doorjunk18: vehicle/property junk never internal or blocks forever',async()=>{
 let p=boot({scopes:{arena:{users:{[OWN]:{name:'Peace',wallet:5000000,
   cars:{camry:1},land:{yaba:1},vehicle:'banana',property:'banana'},
  [B]:{name:'Bola',wallet:5000}}}}});
 let r=clean(await H(p,'.vehicle')); assert.match(r.text,/VEHICLE — camry/);
 r=clean(await H(p,'.property')); assert.match(r.text,/Yaba Plot/);
 p=boot({scopes:{arena:{users:{[OWN]:{name:'Peace',wallet:5000000,
   cars:{camry:1},land:{yaba:1},
   vehicle:{fuel:80,condition:80,insuredUntil:1e20,lastBusinessAt:1e20},
   property:{yaba:{zone:'banana',tenants:99,condition:999,hood:-5,
     lastRentAt:1e20,evictAt:1e20,noticeAt:'banana'}}},
  [B]:{name:'Bola',wallet:5000}}}}});
 r=clean(await H(p,'.vehicle business'));
 assert.doesNotMatch(r.text,/27777777278112h/);
 r=clean(await H(p,'.property rent yaba'));
 assert.doesNotMatch(r.text,/27777777278112h/);
 assert.match(r.text,/Tenant rent/);
 // Real vehicle/property kept at face.
 p=boot({scopes:{arena:{users:{[OWN]:{name:'Peace',wallet:5000000,
   cars:{camry:1},land:{yaba:1},
   vehicle:{fuel:55,condition:66,insuredUntil:0,lastBusinessAt:0},
   property:{yaba:{zone:'commercial',tenants:2,condition:70,hood:50,
     lastRentAt:0,evictAt:0,noticeAt:0}}},
  [B]:{name:'Bola',wallet:5000}}}}});
 r=clean(await H(p,'.vehicle')); assert.match(r.text,/Fuel 55\/100 · 🔧 condition 66\/100/);
 r=clean(await H(p,'.property')); assert.match(r.text,/zoning commercial · tenants 2/);
});

test('doorjunk18: streak junk never internal or renders absurd',async()=>{
 const p=boot({scopes:{arena:{users:{[OWN]:{name:'Peace',wallet:5000000,
   streaks:{ttt:null,banana:{cur:'x',best:{evil:1}},rps:{cur:1e12,best:1e12,wins:1e12,played:1e12},
     scramble:{cur:3,best:5,wins:7,played:9}}},
  [B]:{name:'Bola',wallet:5000}}}}});
 const r=clean(await H(p,'.gamestats'));
 assert.doesNotMatch(r.text,/1000000000000/);
 assert.match(r.text,/scramble 🔥3 \(best 5\)/);
 const q=boot({scopes:{arena:{users:{[OWN]:{name:'Peace',wallet:5000000,streaks:'banana'},
  [B]:{name:'Bola',wallet:5000}}}}});
 clean(await H(q,'.gamestats'));
});
