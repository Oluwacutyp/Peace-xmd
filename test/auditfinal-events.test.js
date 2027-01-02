import test from 'node:test'; import assert from 'node:assert/strict';
import { recordEvent, closeTicket, createTicket } from '../src/smdpack.js';
import { classifyIntent } from '../src/aiintent.js';
import { dispatchSystem, onSystem } from '../src/connections.js';
import { emitEvent, onEvent } from '../src/auditnext.js';
test('event schema location/preconditions/diff',()=>{
 const db={}; const r=recordEvent(db,{type:'land.buy',from:'1@s.whatsapp.net',amount:-5,locationId:'yaba',preconditions:['wallet>=price'],before:{wallet:10},after:{wallet:5}});
 assert.equal(r.entry.locationId,'yaba'); assert.equal(r.entry.diff.wallet.after,5); });
test('ticket intents + close state machine',()=>{
 assert.equal(classifyIntent('this is abuse and scam').intent,'support_abuse');
 assert.equal(classifyIntent('how do I earn?').intent,'support_question');
 const db={}; const t=createTicket(db,{from:'1',intent:'support_feature',grade:'P3',text:'x',status:'patch_drafted'});
 assert.equal(closeTicket(db,t.id),null); assert.equal(closeTicket(db,t.id,'owner',true).status,'closed'); });
test('systems dispatcher + subscriber failure log',()=>{
 const db={}; onSystem('ledger',()=>{throw new Error('boom')});
 dispatchSystem(db,'economy',{}); assert.ok(db.subscriberFailures.length>=1);
 const off=onEvent('quest.complete',()=>{throw new Error('no')});
 const db2={scopes:{arena:{users:{},world:{}}}}; emitEvent(db2,{type:'quest.complete',worldId:'arena',actor:'1'});
 assert.ok(db2.subscriberFailures.length>=1); off(); });
