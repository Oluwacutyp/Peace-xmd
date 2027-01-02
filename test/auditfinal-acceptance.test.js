import test from 'node:test'; import assert from 'node:assert/strict';
import { syncInstances } from '../src/worldcontract.js';
import { contributionCardSvg } from '../src/momentcard.js';
import { baselineReport } from '../src/auditrest.js';
import { createCommunityWorld, linkCommunityGroup, emitEvent } from '../src/auditnext.js';
import { CORE_COMMANDS } from '../src/corepack.js';
test('instances owner/location/history/decay/building',()=>{
 const u={cars:{bugatti:1},carInstances:[{catalogId:'bugatti',instanceId:'car-1',condition:90,acquiredAt:Date.now()-8*6048e5,owner:'1@s.whatsapp.net',location:'yaba',history:[{at:1,what:'bought'}]}]};
 const [i]=syncInstances(u,'car',u.cars);
 assert.equal(i.owner,'1@s.whatsapp.net'); assert.ok(i.condition<90); assert.equal(i.history.length,1);
 const b={}; assert.equal(syncInstances(b,'building',{hall:2}).length,2); });
test('contribution card + baseline',()=>{
 assert.match(contributionCardSvg({name:'A',contribution:500,sect:'Lotus',events:3}),/SECT CONTRIBUTION/);
 assert.match(baselineReport(),/3698/); });
test('two-community isolation scenario',()=>{
 const db={scopes:{},realmLinks:{},groups:{}};
 createCommunityWorld(db,'a','A'); createCommunityWorld(db,'b','B');
 linkCommunityGroup(db,'a','1@g.us'); linkCommunityGroup(db,'b','2@g.us');
 db.scopes['community:a'].users['u']={wallet:100};
 db.scopes['community:b'].users['u']={wallet:5};
 assert.notEqual(db.scopes['community:a'].users.u.wallet,db.scopes['community:b'].users.u.wallet);
 const r1=emitEvent(db,{type:'market.trade',worldId:'community:a',actor:'u',amount:10,correlationId:'x1'});
 const r2=emitEvent(db,{type:'market.trade',worldId:'community:a',actor:'u',amount:10,correlationId:'x1'});
 assert.equal(r2.duplicate,true); });
test('guest/season doors advertised',()=>{
 const pol=CORE_COMMANDS.find(c=>c.name==='importpolicy');
 assert.match(pol.desc,/guest/); assert.match(pol.desc,/season/); });
