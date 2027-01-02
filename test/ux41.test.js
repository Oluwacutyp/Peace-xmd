import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { ensureJ } from '../src/jianghu.js';
import { ensureNovel } from '../src/novelsystems.js';
const A='2348111111111@s.whatsapp.net',B='2348333333333@s.whatsapp.net',
 BOT='2348222222222@s.whatsapp.net';
const mk=()=>new Peace({rng:()=>0.99});
const say=(p,text,extra={})=>p.handle({from:A,name:'Ade',chat:A,text,mentions:[],botJid:BOT,...extra});
const rec=(p,id)=>Object.values(p.db.scopes||{}).map(s=>s.users?.[id]).find(Boolean)||p.db.users?.[id];

test('documented novel forms are not arity-dead',async()=>{
 const p=mk(); await say(p,'.wallet');
 await say(p,'.wallet',{from:B,name:'Bola',chat:B});
 const forms=[
  ['.mayortax regent appoint @b',[B]],['.stableleague marry propose @b',[B]],
  ['.renewalratify auth judge @b approve',[B]],['.taxappeal election vote @b',[B]],
  ['.mutlineage mount 1',[]],['.mutlineage servant 1',[]],['.mutlineage ascend 1',[]],
  ['.royaltyclaim graduate venom',[]],['.royaltyclaim graduation venom',[]],
  ['.syndicatesplit lend 1 @b',[B]],['.syndicatesplit loan 1 @b',[B]],
  ['.royaltyprecedent lineage @b venom',[B]],['.royaltyprecedent pass @b venom',[B]],
  ['.splitreunion lendfee 1 @b',[B]],['.splitreunion fee 1 @b',[B]],
  ['.splitreunion lend 1 @b',[B]],['.reprievepool dowry tier3',[]],
  ['.reprievepool tier3',[]],
  ['.forfeitprecedent stipend tier',[]]];
 for(const [t,m] of forms){
  const r=await say(p,t,{mentions:m});
  assert.doesNotMatch(r.text,/Extra “|Unknown “/,`${t}: ${r.text.slice(-200)}`);
 }
});

test('mutlineage picks named offspring; reprievepool tier3 raises escrow',async()=>{
 const p=mk(); await say(p,'.wallet');
 const u=rec(p,A), j=ensureJ(u), n=ensureNovel(u);
 j.energy=100; n.beastCrystals=20;
 n.offspring=[
  {name:'Scarling',form:'Thornskin Roc',gen:3,lineage:'swift+arcane+swift',
   parents:['One','Two'],power:300,xp:0,evolutions:1,branch2:'apex',
   mutation:{level:2,trait:'Tideblood Physique',region:'qinghe',depth:2}},
  {name:'Pup',form:'Thornskin Chimera',gen:3,lineage:'swift+swift+arcane',
   parents:['One','Two'],power:200,xp:0,evolutions:0,branch2:null,
   mutation:{level:1,trait:'Thornskin Physique',region:'qinghe',depth:2}}];
 let r=await say(p,'.mutlineage mount 1');
 assert.match(r.text,/MUTATION MOUNT — Scarling/,r.text);
 assert.equal(n.offspring[0].mount,true);
 assert.ok(!n.offspring[1].mount);
 await say(p,'.reprievepool');
 p.db.novelWorld.dowryEscrows[A]={amount:1000,compoundTier:2,at:Date.now(),
  fromHouse:'Ade House',toHouse:'Bola House'};
 r=await say(p,'.reprievepool tier3');
 assert.match(r.text,/DOWRY TIER 3/,r.text);
 assert.equal(p.db.novelWorld.dowryEscrows[A].compoundTier,3);
 p.db.novelWorld.dowryEscrows[A].compoundTier=2;
 r=await say(p,'.reprievepool dowry tier3');
 assert.match(r.text,/DOWRY TIER 3/,r.text);
 assert.equal(p.db.novelWorld.dowryEscrows[A].compoundTier,3);
});

test('junk past documented forms still named, nothing done',async()=>{
 const p=mk(); await say(p,'.wallet');
 await say(p,'.wallet',{from:B,name:'Bola',chat:B});
 let r=await say(p,'.mutlineage mount 1 junk');
 assert.match(r.text,/Extra “junk”/,r.text);
 r=await say(p,'.reprievepool tier junk');
 assert.match(r.text,/Extra “junk”/,r.text);
 r=await say(p,'.mayortax regent bogus @b',{mentions:[B]});
 assert.match(r.text,/Unknown “bogus”/,r.text);
 r=await say(p,'.stableleague marry bogus @b',{mentions:[B]});
 assert.match(r.text,/Unknown “bogus”/,r.text);
 r=await say(p,'.taxappeal election bogus @b',{mentions:[B]});
 assert.match(r.text,/Unknown “bogus”/,r.text);
});
