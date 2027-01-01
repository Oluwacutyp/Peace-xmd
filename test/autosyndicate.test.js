import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
const make=()=>new Peace({owner:'owner@s.whatsapp.net',rng:()=>0.9,fetchImpl:async()=>({ok:false,status:404,json:async()=>({}),text:async()=>''})});
const say=(p,text,extra={})=>p.handle({from:'a@s.whatsapp.net',name:'Ada',chat:'g1@g.us',text,isGroup:true,isAdmin:true,botAdmin:true,...extra});

test('automatic owner syndicate: exists without create, owner boss, present in claimed groups', async()=>{
 const p=make();
 const g=p.db.gangs?.peacethefirst;
 assert.ok(g,'owner syndicate auto-created at boot');
 assert.equal(g.leader,'owner@s.whatsapp.net');
 assert.ok(g.members.includes('owner@s.whatsapp.net'));
 assert.equal(g.ranks['owner@s.whatsapp.net'],'boss');
 // non-member in a claimed group sees the dossier (auto-present), no manual create
 let r=await say(p,'.clan');
 assert.match(r.text,/SYNDICATE DOSSIER: PEACETHEFIRST/);
 assert.match(r.text,/Present in 1 claimed group/);
 // second group claims presence too, still one syndicate
 r=await say(p,'.clan',{chat:'g2@g.us'});
 assert.match(r.text,/Present in 2 claimed groups/);
 assert.equal(Object.values(p.db.gangs).filter(x=>x.name==='Peacethefirst').length,1);
 // owner runs it from anywhere
 r=await say(p,'.clan ranks',{from:'owner@s.whatsapp.net',name:'Peace'});
 assert.match(r.text,/Boss.*\+20/s);
});

test('automatic owner syndicate adopts manual Peacethefirst, transfers boss to owner, keeps vault/members', async()=>{
 const p=make();
 // simulate live manual creation by bot account before this feature
 p.db.gangs.peacethefirst={id:'peacethefirst',name:'Peacethefirst',leader:'bot@s.whatsapp.net',members:['bot@s.whatsapp.net','a@s.whatsapp.net'],treasury:5000000,vaultDiamonds:5000,wins:3,losses:1,ranks:{'bot@s.whatsapp.net':'boss'}};
 let r=await say(p,'.clan');
 assert.match(r.text,/SYNDICATE DOSSIER: PEACETHEFIRST/);
 const g=p.db.gangs.peacethefirst;
 assert.equal(g.leader,'owner@s.whatsapp.net');
 assert.equal(g.ranks['owner@s.whatsapp.net'],'boss');
 assert.equal(g.ranks['bot@s.whatsapp.net'],'coboss');
 assert.ok(g.members.includes('a@s.whatsapp.net')&&g.members.includes('owner@s.whatsapp.net'));
 assert.equal(g.treasury,5000000); assert.equal(g.wins,3);
});
