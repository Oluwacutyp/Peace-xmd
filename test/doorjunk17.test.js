// Next76 probe: orisha record internals + group activity internals
// (next75 residual remaining stores / group-record internals).
// Junk egun kin/memorial/journal entries internal'd .egun tree and
// rendered [object Object]/Invalid Date/undefined; junk Ifa journal
// entries internal'd .ifa journal/review; ase/tutor streak+score
// 1e12 rendered at face; a junk tutor quiz idx crashed answer; a
// future oriki-audio timestamp blocked the voice queue forever; a
// junk patron value rendered "Your patron: undefined"; junk group
// activity count 1e12 rendered Lv316228 and a junk last crashed
// .listinactive. Exact generated shapes only; real records kept.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { Peace } from '../src/engine.js';
const OWN='2348065574087@s.whatsapp.net', B='2349000000001@s.whatsapp.net';
const G='120363000000000000@g.us';
const seed={scopes:{arena:{users:{[OWN]:{name:'Peace',wallet:5000000},[B]:{name:'Bola',wallet:5000}}}}};
const boot=db=>{const dir=fs.mkdtempSync(path.join(os.tmpdir(),'peace-doorjunk17-'));
 const file=path.join(dir,'peace.json'); fs.writeFileSync(file,JSON.stringify(db));
 return new Peace({file,owner:'2348065574087',rng:()=>0.5,fetchImpl:async()=>{throw new Error('offline')}});};
const H=(p,text,chat=OWN)=>p.handle({from:OWN,name:'Peace',chat,text,mentions:[],
 isGroup:chat.endsWith('@g.us'),isAdmin:true});
const clean=r=>{assert.doesNotMatch(r.text,/failed \(internal\)|\[object Object\]|Invalid Date|undefined|NaN/);return r;};
const today=new Date().toLocaleDateString('en-CA',{timeZone:'Africa/Lagos'});

test('doorjunk17: egun/ifa entry junk never internal or leaks',async()=>{
 const p=boot({...seed,orisha:{patrons:{[OWN]:{evil:1}},ase:{},
  egun:{[OWN]:{kin:[{name:'Mama Adebisi',relation:'mother',at:Date.now()},
    {name:{evil:1},relation:42},'banana',null],
   memorials:[{name:'Mama Adebisi',date:'03-14'},{name:{x:1},date:'banana'}],
   journal:[{at:Date.now(),kind:'journal',text:'She taught us patience'},
    {text:{x:1},at:'banana'},42]}},
  ifaJournal:{[OWN]:[{at:Date.now(),odu:'Ogbe',question:'road?',counsel:'walk'},
    {at:'banana',odu:{evil:1},question:42,choice:{x:1}},null,'banana']}}});
 let r=clean(await H(p,'.egun tree')); assert.match(r.text,/Mama Adebisi — mother/);
 assert.match(r.text,/Memorials: 1 · 📖 Journal entries: 1/);
 r=clean(await H(p,'.egun memorials')); assert.match(r.text,/03-14 — Mama Adebisi/);
 r=clean(await H(p,'.egun journal')); assert.match(r.text,/She taught us patience/);
 r=clean(await H(p,'.ifa journal')); assert.match(r.text,/Ogbe/); assert.match(r.text,/road\?/);
 r=clean(await H(p,'.ifa review')); assert.match(r.text,/1 cast\(s\)/);
 r=clean(await H(p,'.ifa choice walk slowly')); assert.match(r.text,/Choice journalled\* against Ogbe/);
 r=clean(await H(p,'.orisha')); assert.doesNotMatch(r.text,/Your patron/);
});

test('doorjunk17: ase/tutor/bond/audio counters exact shapes',async()=>{
 let p=boot({...seed,orisha:{patrons:{[OWN]:'shango'},
  ase:{[OWN]:{streak:1e12,last:today}},
  bond:{[OWN]:{shango:{points:50,offers:1e12,lastDuty:today,lastOffer:today}}},
  tutor:{[OWN]:{streak:1e12,score:1e12,scoredToday:99,last:today,scoredDay:today,quiz:{idx:99,answered:false}}},
  audio:{[OWN]:[1e20,1e20,1e20]}}});
 let r=clean(await H(p,'.ase')); assert.doesNotMatch(r.text,/1000000000000/);
 r=clean(await H(p,'.orisha bond')); assert.doesNotMatch(r.text,/1000000000000/);
 r=clean(await H(p,'.koyoruba streak')); assert.doesNotMatch(r.text,/1000000000000/);
 assert.match(r.text,/scored today 5\/5/);
 r=clean(await H(p,'.koyoruba answer A')); assert.match(r.text,/No open quiz/);
 r=clean(await H(p,'.oriki audio shango')); assert.match(r.text,/voice note coming/);
 // Real counters kept at face.
 p=boot({...seed,orisha:{patrons:{[OWN]:'shango'},
  ase:{[OWN]:{streak:7,last:today}},
  tutor:{[OWN]:{streak:3,score:11,scoredToday:2,last:today,scoredDay:today,quiz:null}}}});
 r=clean(await H(p,'.ase')); assert.match(r.text,/Day 7/);
 r=clean(await H(p,'.koyoruba streak')); assert.match(r.text,/day 3 · score 11 · scored today 2\/5/);
});

test('doorjunk17: group activity junk never renders absurd or crashes',async()=>{
 let p=boot({...seed,groups:{[G]:{activity:{[B]:{count:1e12,last:Date.now(),name:'Bola'},
   banana:{count:-5,last:Date.now()},junklast:{count:9,last:'banana'},[OWN]:{count:25,last:Date.now(),name:'Peace'}}}}});
 let r=clean(await H(p,'.topmembers',G));
 assert.doesNotMatch(r.text,/1000000000000|Lv316228/);
 r=clean(await H(p,'.rankxp',G)); assert.doesNotMatch(r.text,/1000000000000/);
 r=clean(await H(p,'.totalmembers',G)); assert.match(r.text,/2 members tracked/);
 p=boot({...seed,groups:{[G]:{activity:'banana'}}});
 r=clean(await H(p,'.totalmembers',G)); assert.match(r.text,/1 members tracked/);
 r=clean(await H(p,'.topmembers',G)); assert.match(r.text,/Top members/);
});
