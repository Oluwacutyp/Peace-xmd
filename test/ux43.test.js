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
 return p;}

test('reprieve bond pool survives the next novel command',async()=>{
 const p=await setup();
 await say(p,'.reprievepool');
 p.db.novelWorld.reprieveBondPools=
  {[B]:{total:5000,contributors:{[A]:5000},riderName:'Bola'}};
 const r=await say(p,'.reprievepool');
 assert.match(r.text,/Pool 5000 stones behind Bola/,r.text);
 assert.equal(Array.isArray(p.db.novelWorld.reprieveBondPools),false);
 assert.equal(p.db.novelWorld.reprieveBondPools[B].total,5000);
 // JSON round-trip (persistence) keeps the escrow
 const rt=JSON.parse(JSON.stringify(p.db.novelWorld.reprieveBondPools));
 assert.equal(rt[B].total,5000);
});

test('legacy array-form bond pools migrate, junk drops',async()=>{
 const p=await setup();
 await say(p,'.reprievepool');
 const arr=[]; arr[B]={total:700,contributors:{[A]:700},riderName:'Bola'};
 arr.junk={total:'x'}; arr.bad='nope';
 p.db.novelWorld.reprieveBondPools=arr;
 const r=await say(p,'.reprievepool');
 assert.match(r.text,/Pool 700 stones behind Bola/,r.text);
 assert.equal(Array.isArray(p.db.novelWorld.reprieveBondPools),false);
 assert.equal(p.db.novelWorld.reprieveBondPools.bad,undefined);
});

test('corrupt bond pool map heals, list pools still clean',async()=>{
 const p=await setup();
 await say(p,'.reprievepool');
 p.db.novelWorld.reprieveBondPools='junk';
 p.db.novelWorld.buybackRoyaltyPools=[{pool:10},'junk',null];
 const r=await say(p,'.reprievepool');
 assert.match(r.text,/REPRIEVE POOLS/,r.text);
 assert.deepEqual(p.db.novelWorld.reprieveBondPools,{});
 assert.deepEqual(p.db.novelWorld.buybackRoyaltyPools,[{pool:10}]);
});
