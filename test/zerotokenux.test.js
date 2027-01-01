import test from 'node:test'; import assert from 'node:assert';
import { Peace } from '../src/engine.js';
const mk=()=>{const p=new Peace({rng:()=>0.5});const say=async t=>(await p.handle({from:'111@s.whatsapp.net',name:'A',chat:'g@g.us',text:t,isGroup:true}))?.text||'';return{p,say}};
test('deposit/withdraw strict, no clamp-substitute',async()=>{
 const{say}=mk();
 assert.match(await say('.deposit 500abc'),/500abc|Usage/); assert.match(await say('.wallet'),/Wallet ₦100,000/);
 assert.match(await say('.deposit 999999999'),/more than|Usage/); assert.match(await say('.wallet'),/Wallet ₦100,000/);
 assert.match(await say('.deposit 500'),/Deposited ₦500/);
 assert.match(await say('.withdraw 200xyz'),/200xyz|Usage/); assert.match(await say('.withdraw 9999'),/more than|Usage/);
 assert.match(await say('.withdraw 200'),/Withdrew ₦200/); assert.match(await say('.deposit all'),/Deposited/);
});
test('market/orders/mines garbage qty trades nothing',async()=>{
 const{say}=mk();
 assert.match(await say('.market buy cores banana'),/banana|Usage/);
 assert.match(await say('.market sell cores -5'),/-5|Usage/);
 assert.match(await say('.market buy cores 99999'),/1000|Usage/);
 assert.match(await say('.orders post buy ore banana xyz'),/Usage/);
 assert.match(await say('.orders post buy ore 2 xyz'),/Usage/);
 assert.match(await say('.wallet'),/Wallet ₦100,000/);
 assert.match(await say('.mines 1000 banana'),/banana|Usage/);
 assert.match(await say('.mines 1000 99'),/1-20|Usage/);
 assert.match(await say('.wallet'),/Wallet ₦100,000/);
 assert.match(await say('.orders post buy ore 2 100'),/ORDER #1 POSTED/);
});
test('passgen/careers unknown named, bare defaults kept',async()=>{
 const{say}=mk();
 assert.match(await say('.passgen banana'),/banana|Usage/);
 assert.match(await say('.passgen 999'),/8-64|Usage/);
 assert.match(await say('.passgen 4'),/8-64|Usage/);
 const bare=await say('.passgen'); assert.ok(bare.replace(/[^A-Za-z0-9!@#$%^&*]/g,'').length>=16);
 assert.match(await say('.careers banana'),/banana|Unknown/);
 assert.match(await say('.careers 99'),/99|Unknown/);
 assert.match(await say('.careers'),/CAREER LADDER/);
 assert.match(await say('.careers 1'),/TIER 1/);
});
