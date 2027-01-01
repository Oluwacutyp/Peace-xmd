import test from 'node:test'; import assert from 'node:assert';
import { Peace } from '../src/engine.js';
const mk=()=>new Peace({owner:'2348065574087',fetchImpl:async()=>{throw new Error('offline')}});
const H=(p,text,extra={})=>p.handle({from:'2348065574087@s.whatsapp.net',chat:'2348065574087@s.whatsapp.net',text,...extra});
const ids=r=>(r.buttons||[]).map(b=>typeof b==='string'?b:b.id);
test('game moves are buttons: rps/ttt/connect4/guess',async()=>{
 const p=mk();
 assert.deepEqual(ids(await H(p,'.rps')).slice(0,3),['.rps rock','.rps paper','.rps scissors']);
 const t=ids(await H(p,'.ttt')); assert.ok(t.includes('.ttt 5')&&t.length>=9,t);
 const gu=ids(await H(p,'.guess')); assert.ok(gu.length===3&&gu.every(x=>x.startsWith('.guess')),gu.join()); // cap-3 next-actions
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
 const j=await H(p,'.menu galaxy');
 assert.ok(j.text.length<6000,'jianghu len '+j.text.length);
 assert.ok(ids(j).some(x=>x==='.menu galaxy 2'),ids(j).join());
 const j2=await H(p,'.menu galaxy 2');
 assert.ok(j2.text!==j.text&&ids(j2).some(x=>x==='.menu galaxy 3'));
 const ma=await H(p,'.myaccounts');
 assert.ok(ids(ma).length>=2&&!ids(ma).some(x=>x.includes('confirm')),ids(ma).join());
});
test('live button bugs: semantic pagination dedupe, DM context, refusal, cap6 listing',async()=>{
 const p=mk();
 const j=await H(p,'.menu galaxy 2');
 const pageBtns=ids(j).filter(x=>/^\.menu( jianghu)? \d+$/.test(x));
 assert.equal(new Set(pageBtns.map(x=>x.split(' ').at(-1))).size,pageBtns.length,'dup page '+ids(j));
 assert.ok(!ids(j).includes('.menu 3')&&!ids(j).includes('.menu 1'),ids(j).join());
 assert.ok(ids(j).length<=6,ids(j).join());
 const wp=await H(p,'.worldpulse'); // DM refusal
 assert.ok(!ids(wp).some(x=>x.startsWith('.worldpulse')||x==='.groupinfo'||x==='.gcsettings'),ids(wp).join());
 assert.ok(ids(wp).includes('.menu')&&ids(wp).length<=3,ids(wp).join());
 const gi=await H(p,'.groupinfo');
 assert.ok(!ids(gi).some(x=>['.groupinfo','.gcsettings','.worldpulse status'].includes(x)),ids(gi).join());
 const mg=await H(p,'.menu group'); // DM: no group-only command buttons from listing
 assert.ok(!ids(mg).some(x=>['.tagall','.hidetag','.kick','.adminbadge'].includes(x)),ids(mg).join());
 for(const c of ['.shop','.careers','.menu','.house']){const r=await H(p,c);assert.ok(ids(r).length<=6,c+' '+ids(r))}
 const t=await H(p,'.ttt'); assert.ok(!ids(t).includes('.ttt'),'no repeat on grid '+ids(t));
 // group context keeps group buttons
 const g=await H(p,'.worldpulse status',{isGroup:true,chat:'1@g.us',isAdmin:true,botAdmin:true});
 assert.ok(ids(g).some(x=>x.startsWith('.worldpulse')),ids(g).join());
 // non-owner refusal: no owner-only buttons
 const p2=mk(); const r2=await p2.handle({from:'2348000000000@s.whatsapp.net',chat:'2348000000000@s.whatsapp.net',text:'.pulse'});
 assert.ok(!ids(r2).includes('.pulse')&&ids(r2).length<=3,ids(r2).join());
});
