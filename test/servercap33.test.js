import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Peace } from '../src/engine.js';
import { subcommandDoorOffset } from '../src/nametag.js';
const A='2348111111111@s.whatsapp.net',B='2348333333333@s.whatsapp.net',
 BOT='2348222222222@s.whatsapp.net';
const mk=()=>new Peace({rng:()=>0.99});
const say=(p,text,extra={})=>p.handle({from:A,name:'Ade',chat:A,text,mentions:[],botJid:BOT,...extra});
const rec=(p,id)=>Object.values(p.db.scopes||{}).map(s=>s.users?.[id]).find(Boolean)||p.db.users?.[id];
async function setup(){const p=mk();await say(p,'.wallet');
 await say(p,'.wallet',{from:B,name:'Bola',chat:B});
 const u=rec(p,A);u.wallet=100000;u.cars={camry:1};return [p,u];}

test('escrow/court name doors resolve like mentions',async()=>{
 let [p,u]=await setup();
 let r=await say(p,'.arena challenge Bola 5000');
 assert.match(r.text,/ARENA CHALLENGE/i,r.text);assert.equal(u.wallet,95000);
 [p,u]=await setup();
 r=await say(p,'.vehicle race Bola 5000');
 assert.match(r.text,/RACE CHALLENGE/i,r.text);assert.equal(u.wallet,95000);
 [p,u]=await setup();
 const b=rec(p,B);b.jailUntil=Date.now()+3600e3;b.jailBail=5000;b.case={charge:'x'};
 r=await say(p,'.court bail Bola');
 assert.match(r.text,/ALLY BAIL POSTED/i,r.text);
 assert.equal(rec(p,B).jailUntil,undefined);
});

test('every documented subcommand @person door has a name offset',()=>{
 const doors=[
  ['arena','challenge Bola',1],['vehicle','race Bola',1],
  ['court','bail Bola',1],['court','rescue Bola',1],
  ['forgeryappeal','vote Bola piece',1],
  ['heirinherit','designate Bola',1],['mayor','vote Bola',1],
  ['mayorbudget','support Bola',1],
  ['mayortax','regent appoint Bola',2],
  ['provenancetrial','trial Bola piece',1],
  ['renewalratify','auth judge Bola approve',2],
  ['reprievepool','pool Bola 200',1],['rivalheir','steal Bola',1],
  ['royaltyappeal','teach Bola venom',1],
  ['royaltyprecedent','lineage Bola venom',1],
  ['royaltyprecedent','pass Bola venom',1],
  ['stableleague','marry propose Bola',2],
  ['taxappeal','election vote Bola',2],['taxappeal','support Bola',1],
  ['treatyrenewal','auth judge Bola approve',2],
  ['syndicatesplit','lend 1 Bola',2],['syndicatesplit','loan 1 Bola',2],
  ['splitreunion','lendfee 1 Bola',2],['splitreunion','fee 1 Bola',2],
  ['splitreunion','lend 1 Bola',2]];
 for(const [cmd,arg,want] of doors)
  assert.equal(subcommandDoorOffset(cmd,null,arg),want,`${cmd} ${arg}`);
 // amount slot is numeric only: a name there is not skipped over
 assert.equal(subcommandDoorOffset('syndicatesplit',null,'lend Bola'),0);
 assert.equal(subcommandDoorOffset('arena',null,'spectate Bola'),0);
});

test('unknown/ambiguous names fire nothing, free text untouched',async()=>{
 const [p,u]=await setup();
 let r=await say(p,'.arena challenge Nobody 5000');
 assert.doesNotMatch(r.text,/in escrow, expires/i,r.text);
 assert.equal(u.wallet,100000);
 await say(p,'.wallet',{from:'2348555555555@s.whatsapp.net',name:'Mary Jane',chat:'2348555555555@s.whatsapp.net'});
 await say(p,'.wallet',{from:'2348666666666@s.whatsapp.net',name:'Mary Ann',chat:'2348666666666@s.whatsapp.net'});
 r=await say(p,'.vehicle race Mary 5000');
 assert.match(r.text,/more than one person/,r.text);
 assert.equal(u.wallet,100000);
 r=await say(p,'.deposit Bola');
 assert.doesNotMatch(r.text,/more than one person/,r.text);
});
