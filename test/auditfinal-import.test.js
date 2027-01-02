import test from 'node:test'; import assert from 'node:assert/strict';
import { importPowerValue, applyImportCap, CORE_COMMANDS } from '../src/corepack.js';
import { expireFavorGrants } from '../src/constitution.js';
import { synergyLines } from '../src/worldcontract.js';
test('cap values businesses/ammo/cultivation and trims them',()=>{
 const u={wallet:100000,bank:0,safe:0,items:{a:10},businesses:[{},{},{}],ammo:1000,jianghu:{realm:2,stage:5},level:50};
 assert.ok(importPowerValue(u)>400000);
 const c=applyImportCap(structuredClone(u),100000);
 assert.ok(importPowerValue(c)<=110000); assert.ok(c.businesses.length<3); assert.ok(c.ammo<1000); });
test('link merge refused, preview computed',()=>{
 const imp=CORE_COMMANDS.find(c=>c.name==='importaccount');
 const db={scopes:{arena:{users:{'1@s.whatsapp.net':{name:'A',wallet:5000,level:3}}},'group:9@g.us':{users:{}}},
  realmLinks:{},groups:{},importPolicy:{'9@g.us':{mode:'allowed',transfer:'link',cap:0,cooldownDays:30}},imports:{}};
 const ctx={peace:{db},args:['from','1','merge'],chat:'9@g.us',isGroup:true,from:'1@s.whatsapp.net',u:{name:'A'},mentions:[]};
 assert.match(imp.run(ctx).text,/Merge under a link policy refused/);
 db.importPolicy['9@g.us']={mode:'cap',transfer:'copy',cap:1000,cooldownDays:30};
 const prev=imp.run({...ctx,args:['from','1']}); assert.match(prev.text,/Computed result/); });
test('favor expiry + synergies declared',()=>{
 const tc={blessed:true,blessedSource:'favor',favor:null,insight:5,cultType:'qi',
  favorGrants:[{id:'fg1',type:'blessing',status:'active',expiresAt:1}]};
 assert.equal(expireFavorGrants(tc,Date.now()).length,1); assert.equal(tc.blessed,false);
 assert.match(synergyLines(),/cores absorb/); });
