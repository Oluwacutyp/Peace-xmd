import test from 'node:test'; import assert from 'node:assert';
import { Peace } from '../src/engine.js';
const mk=()=>new Peace({owner:'2348065574087',fetchImpl:async()=>{throw new Error('offline')}});
const H=(p,text,extra={})=>p.handle({from:'2348065574087@s.whatsapp.net',chat:'2348065574087@s.whatsapp.net',text,...extra});
const ids=r=>(r.buttons||[]).map(b=>typeof b==='string'?b:b.id);
test('game moves are buttons: rps/ttt/connect4/guess',async()=>{
 const p=mk();
 assert.deepEqual(ids(await H(p,'.rps')).slice(0,3),['.rps rock','.rps paper','.rps scissors']);
 const t=ids(await H(p,'.ttt')); assert.ok(t.includes('.ttt 5')&&t.length>=9,t);
 assert.ok(ids(await H(p,'.guess')).length>=4);
});
test('toggles/settings/worldpulse/realm/careers/shop doors',async()=>{
 const p=mk();
 for(const c of ['.worldpulse','.realm','.myaccounts','.pulse','.careers','.shop','.menu games','.house'])
  {const r=await H(p,c); assert.ok(ids(r).length>=2,c+' '+JSON.stringify(ids(r))); assert.ok(r.choices?.length>=2,c+' choices')}
 const g=await H(p,'.antilink',{isGroup:true,chat:'1@g.us',isAdmin:true,botAdmin:true});
 assert.ok(ids(g).some(x=>/antilink (on|off)/.test(x)),JSON.stringify(ids(g)));
});
test('mentioned concrete next commands become buttons, placeholders do not',async()=>{
 const p=mk(); const r=await H(p,'.register');
 assert.ok(ids(r).includes('.daily')&&ids(r).includes('.shop'));
 const u=await H(p,'.8ball'); assert.ok(!ids(u).some(x=>x.includes('<')));
});
test('fun/reaction/anime replies get repeat+category doors, cap 10',async()=>{
 const p=mk();
 for(const c of ['.dice','.joke','.truth','.wyr','.airing','.schedule','.topgames','.wordle'])
  {const r=await H(p,c); assert.ok(ids(r).length>=2&&ids(r).length<=10,c+' '+ids(r))}
});
test('moderation/AI/action-only stay buttonless',async()=>{
 const p=mk();
 const r=await H(p,'hello https://x.com',{isGroup:true,chat:'1@g.us'});
 assert.ok(!r||!ids(r).length);
});
test('pagination mentioned page becomes next/prev buttons',async()=>{
 const p=mk(); const r=await H(p,'.airing 2');
 assert.ok(ids(r).some(x=>x.startsWith('.airing')),ids(r).join());
});
test('live bugs: no self button, no dup footer, pulse grammar, jianghu paginated',async()=>{
 const p=mk();
 const h=await H(p,'.house'); assert.ok(!ids(h).includes('.house'),ids(h).join());
 const m=await H(p,'.menu');
 assert.ok((m.text.match(/Think Creativity/g)||[]).length<=1,m.text.slice(-150));
 const pu=await H(p,'.pulse'); assert.ok(!/1 users/.test(pu.text),pu.text);
 assert.ok(ids(pu).length>=2&&!ids(pu).includes('.pulse'));
 const j=await H(p,'.menu jianghu');
 assert.ok(j.text.length<6000,'jianghu len '+j.text.length);
 assert.ok(ids(j).some(x=>x==='.menu jianghu 2'),ids(j).join());
 const j2=await H(p,'.menu jianghu 2');
 assert.ok(j2.text!==j.text&&ids(j2).some(x=>x==='.menu jianghu 3'));
 const ma=await H(p,'.myaccounts');
 assert.ok(ids(ma).length>=2&&!ids(ma).some(x=>x.includes('confirm')),ids(ma).join());
});
