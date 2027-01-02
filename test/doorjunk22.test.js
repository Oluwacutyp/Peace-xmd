// Next81 probe: turf/road-closure/event-log store junk (next80
// residual remaining stores). A 5000-char gang name walled
// .whereami/.whereami map (5351/6144 chars) with a forged line,
// a future/junk turf stamp made presence immortal (never
// decays, rival tax forever), and junk eventLog amounts
// rendered ₦1,000,000,000,000,000,000 in .moneyledger. Exact
// generated shapes only; real turf/closure/events kept at face.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { Peace } from '../src/engine.js';
import { turfOf, claimTurf, roadClosure } from '../src/geography.js';
const OWN='2348065574087@s.whatsapp.net';
const boot=db=>{const dir=fs.mkdtempSync(path.join(os.tmpdir(),'peace-doorjunk22-'));
 const file=path.join(dir,'peace.json'); fs.writeFileSync(file,JSON.stringify(db));
 return new Peace({file,owner:'2348065574087',rng:()=>0.5,fetchImpl:async()=>{throw new Error('offline')}});};
const H=(p,text)=>p.handle({from:OWN,name:'Peace',chat:OWN,text,mentions:[],
 isGroup:false,isAdmin:true});
const clean=r=>{assert.doesNotMatch(r.text,/failed \(internal\)|\[object Object\]|Invalid Date|undefined|NaN|banana|FORGED/);return r;};
const seed=extra=>({scopes:{arena:{users:{
 [OWN]:{name:'Peace',wallet:5000000,bank:1000000,
  geo:{node:'yaba',since:Date.now()}}}}},...extra});
const junk=()=>seed({
 turf:{yaba:{gang:'G'.repeat(5000)+'\nFORGED LINE',presence:100,
   at:Date.now()+1e13},
  ibadan:{gang:'Rivals',presence:100,at:'banana'}},
 roadClosures:{ibadan:{node:'ibadan',reason:'flood\nFORGED CLOSURE',
  delayMin:30,until:Date.now()+3600e3}},
 eventLog:[{at:Date.now(),type:'daily.claimed',from:OWN,amount:1e18},
  {at:Date.now(),type:'work.done',from:OWN,amount:-1e18},
  null,'junk',42]});

test('doorjunk22: junk turf never walls, forges or lives forever',async()=>{
 const p=boot(junk());
 const r=clean(await H(p,'.whereami'));
 assert.ok(r.text.length<2000,`whereami wall ${r.text.length}`);
 const m=clean(await H(p,'.whereami map'));
 assert.ok(m.text.length<3000,`map wall ${m.text.length}`);
 assert.doesNotMatch(m.text,/G{50}/);
 const now=Date.now();
 assert.equal(turfOf(junk(),'yaba',now).presence,0,'future stamp immortal');
 assert.equal(turfOf(junk(),'ibadan',now+30*864e5).presence,0,
  'junk stamp immortal');
 const cl=roadClosure(junk(),'ibadan',now);
 assert.ok(!cl||!/\n/.test(cl.reason),'closure reason forges a line');
});

test('doorjunk22: junk eventLog never renders absurd',async()=>{
 const p=boot(junk());
 const r=clean(await H(p,'.moneyledger'));
 assert.doesNotMatch(r.text,/₦1,000,000,000,000,000,000/);
 assert.ok(p.db.eventLog.every(e=>e&&typeof e==='object'
  &&typeof e.type==='string'&&e.type.length<=40
  &&Number.isFinite(e.amount)&&Math.abs(e.amount)<=1e15),
  'event rows not exact-shape');
});

test('doorjunk22: real turf/closure/events kept at face',async()=>{
 const now=Date.now();
 const db=seed({turf:{yaba:{gang:'Peacethefirst',presence:65,at:now}},
  roadClosures:{ibadan:{node:'ibadan',reason:'storm flooding',
   delayMin:12,until:now+3600e3}},
  eventLog:[{at:now,type:'daily.claimed',from:OWN,amount:250000},
   {at:now,type:'transfer.sent',from:OWN,amount:-50000}]});
 assert.deepEqual(turfOf(db,'yaba',now),
  {gang:'Peacethefirst',presence:65});
 assert.ok(turfOf(db,'yaba',now+10*864e5).presence<65,'decay kept');
 const cl=roadClosure(db,'ibadan',now);
 assert.equal(cl.reason,'storm flooding'); assert.equal(cl.delayMin,12);
 const claimed=claimTurf(db,'yaba','Peacethefirst',now);
 assert.equal(claimed.presence,90);
 const p=boot(db);
 const r=clean(await H(p,'.whereami'));
 assert.match(r.text,/Turf: Peacethefirst presence 90\/100/);
 const l=clean(await H(p,'.moneyledger'));
 assert.match(l.text,/In ₦250,000 · Out ₦50,000 · movements 2/);
});
