import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { subcommandDoorOffset } from '../src/nametag.js';
const A='2348111111111@s.whatsapp.net',B='2348333333333@s.whatsapp.net',
 C='2348444444444@s.whatsapp.net',BOT='2348222222222@s.whatsapp.net';
const say=(p,text,extra={})=>p.handle({from:A,name:'Ade',chat:'g@g.us',
 isGroup:true,text,mentions:[],botJid:BOT,...extra});
async function pools(){const p=new Peace({rng:()=>0.99,owner:'owner@s.whatsapp.net'});
 p.db.realmLinks['g@g.us']='arena';
 await say(p,'.wallet');await say(p,'.wallet',{from:B,name:'Bola'});
 await say(p,'.wallet',{from:C,name:'Chidi'});
 await say(p,'.forgeryclaim');
 const w=p.db.novelWorld;w.reprieveBondPools=[];
 w.reprieveBondPools[B]={rider:B,riderName:'Bola',total:200,
  contributors:{[A]:200},compound:true,dividend:false,at:Date.now()};
 w.reprieveBondPools[C]={rider:C,riderName:'Chidi',total:300,
  contributors:{[A]:300},compound:true,dividend:false,at:Date.now()};
 return [p,w];}

test('optional rider name selects that pool, never the first',async()=>{
 let [p,w]=await pools();
 let r=await say(p,'.reprievedividend dividend Chidi');
 assert.match(r.text,/pool behind Chidi/i,r.text);
 assert.equal(w.reprieveBondPools[C].dividend,true);
 assert.equal(w.reprieveBondPools[B].dividend,false);
 [p,w]=await pools();
 r=await say(p,'.reprieveclaim claim Chidi');
 assert.match(r.text,/share behind Chidi/i,r.text);
 assert.equal(w.reprieveBondPools[C],undefined);
 assert.equal(w.reprieveBondPools[B].contributors[A],200);
 [p,w]=await pools();
 w.reprieveBondPools[B].compound=false;w.reprieveBondPools[C].compound=false;
 r=await say(p,'.reprievecompound compound Chidi');
 assert.match(r.text,/pool behind Chidi/i,r.text);
 assert.equal(w.reprieveBondPools[C].compound,true);
 assert.equal(w.reprieveBondPools[B].compound,false);
 [p,w]=await pools();
 r=await say(p,'.releaselaw compound Chidi');
 assert.match(r.text,/pool behind Chidi/i,r.text);
 assert.equal(w.reprieveBondPools[C].royaltyCompound,true);
 assert.ok(!w.reprieveBondPools[B].royaltyCompound);
});

test('every optional-rider and amount-name door has a name offset',()=>{
 const doors=[
  ['reprievedividend','dividend Chidi',1],['reprievedividend','mark Chidi',1],
  ['reprievecompound','compound Chidi',1],['reprievecompound','grow Chidi',1],
  ['reprieveclaim','claim Chidi',1],['reprieveclaim','compoundclaim Chidi',1],
  ['releaselaw','compound Chidi',1],['releaselaw','grow Chidi',1],
  ['clan','withdraw 50000 Bola',2],['clan','withdraw 50k Bola',2],
  ['clan','withdraw 1.5m Bola',2],['clan','withdraw all Bola',2]];
 for(const [cmd,arg,want] of doors)
  assert.equal(subcommandDoorOffset(cmd,null,arg),want,`${cmd} ${arg}`);
 // amount slot is an amount only: a name or junk there is not skipped
 assert.equal(subcommandDoorOffset('clan',null,'withdraw Bola'),0);
 assert.equal(subcommandDoorOffset('clan',null,'withdraw 1e6 Bola'),0);
 assert.equal(subcommandDoorOffset('clan',null,'withdraw 0100 Bola'),0);
 assert.equal(subcommandDoorOffset('reprieveclaim',null,'royalty Chidi'),0);
});

test('clan withdraw by name pays the member; unknown fires nothing',async()=>{
 const p=new Peace({owner:'owner@s.whatsapp.net',rng:()=>0.9});
 const grp=(text,extra={})=>p.handle({from:'a@s.whatsapp.net',name:'Ada',
  chat:'g1@g.us',text,isGroup:true,isAdmin:true,botAdmin:true,
  mentions:[],...extra});
 await grp('.gang create Night Owls');
 await grp('.gang join night-owls',{from:'b@s.whatsapp.net',name:'Bola'});
 p.db.gangs['night-owls'].treasury=1000000;
 let r=await grp('.clan withdraw 50000 Bola');
 assert.match(r.text,/Withdrawn.*Bola/i,r.text);
 assert.equal(p.db.gangs['night-owls'].treasury,950000);
 r=await grp('.clan withdraw 50k Bola');
 assert.match(r.text,/Withdrawn.*Bola/i,r.text);
 assert.equal(p.db.gangs['night-owls'].treasury,900000);
 r=await grp('.clan withdraw 50000 Nobody');
 assert.doesNotMatch(r.text,/Withdrawn ₦/i,r.text);
 assert.equal(p.db.gangs['night-owls'].treasury,900000);
});
