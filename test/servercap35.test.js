import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const A='2348111111111@s.whatsapp.net',B='2348333333333@s.whatsapp.net',
 BOT='2348222222222@s.whatsapp.net';
const say=(p,text,extra={})=>p.handle({from:A,name:'Ade',chat:'g@g.us',
 isGroup:true,text,mentions:[],botJid:BOT,...extra});
async function setup(){const p=new Peace({rng:()=>0.99,
 owner:'owner@s.whatsapp.net'});
 p.db.realmLinks['g@g.us']='arena';
 await say(p,'.wallet');await say(p,'.wallet',{from:B,name:'Bola'});
 await say(p,'.reprievepool');return p;}

test('junk entries in plain world lists never internal, real kept',async()=>{
 const p=await setup(), w=p.db.novelWorld;
 w.missions=[null,'junk',{id:7,title:'guard',pay:10000,poster:B,
  posterName:'Bola',taker:null,at:1}];
 w.bounties=[null,{id:8,poster:B,posterName:'Bola',target:A,
  targetName:'Ade',stones:500,at:1}];
 w.precedents=[null,{lot:'x',outcome:'overturned'}];
 let r=await say(p,'.missionhall');
 assert.doesNotMatch(r.text,/failed \(internal\)/,r.text);
 assert.match(r.text,/guard/,r.text);
 r=await say(p,'.vendettaboard');
 assert.doesNotMatch(r.text,/failed \(internal\)/,r.text);
 r=await say(p,'.heirset precedent');
 assert.doesNotMatch(r.text,/failed \(internal\)/,r.text);
 assert.equal(w.missions.length,1);
 assert.equal(w.bounties.length,1);
 assert.equal(w.precedents.length,1);
});

test('non-array world lists and junk maps/structured heal',async()=>{
 const p=await setup(), w=p.db.novelWorld;
 w.missions='junk'; w.bounties=42; w.studSyndicates={x:1};
 w.trees='junk'; w.escrowCases=[null]; w.library=[null];
 w.stableLeague='junk'; w.hunterHall=7;
 w.pacts={keep:{until:Date.now()+1e9}};
 const r=await say(p,'.missionhall');
 assert.doesNotMatch(r.text,/failed \(internal\)/,r.text);
 assert.deepEqual(w.missions,[]);
 assert.deepEqual(w.bounties,[]);
 assert.deepEqual(w.studSyndicates,[]);
 assert.deepEqual(w.trees,{});
 assert.deepEqual(w.escrowCases,{});
 assert.deepEqual(w.library,{});
 assert.equal(typeof w.stableLeague.entries,'object');
 assert.equal(typeof w.hunterHall.fund,'number');
 assert.ok(w.pacts.keep,'real map entry kept');
});

test('junk world seq derives above existing ids, no collision',async()=>{
 const p=await setup(), w=p.db.novelWorld;
 w.seq='x';
 w.missions=[{id:41,title:'old',pay:10000,poster:B,
  posterName:'Bola',taker:null,at:1}];
 const r=await say(p,'.missionhall post 10000 newjob');
 assert.match(r.text,/Mission #42 posted/,r.text);
 assert.equal(new Set(w.missions.map(m=>m.id)).size,2);
});
