import test from 'node:test'; import assert from 'node:assert';
import { Peace } from '../src/engine.js';
const mk=()=>new Peace({owner:'2348065574087',fetchImpl:async()=>{throw new Error('offline')}});
const H=(p,text,extra={})=>p.handle({from:'2348065574087@s.whatsapp.net',name:'Peace',chat:'2348065574087@s.whatsapp.net',text,...extra});
const ids=r=>(r.buttons||[]).map(b=>typeof b==='string'?b:b.id);

test('bare usage reply becomes desc + state + usage + tappable examples',async()=>{
 const p=mk(); const r=await H(p,'.deposit');
 assert.match(r.text,/Deposit to bank/);
 assert.match(r.text,/Wallet ₦100,000/);
 assert.match(r.text,/Usage: \.deposit <amount\|all>/);
 assert.ok(r.text.length>150,r.text);
 assert.ok(ids(r).includes('.deposit all'),ids(r).join());
 assert.ok(ids(r).some(x=>/^\.deposit \d+$/.test(x)),ids(r).join());
 assert.ok(ids(r).length<=6);
});
test('search/download usage gets a real working example button',async()=>{
 const p=mk();
 const w=await H(p,'.weather'); assert.match(w.text,/Usage: \.weather/);
 assert.ok(ids(w).includes('.weather Lagos'),ids(w).join());
 const a=await H(p,'.anime'); assert.ok(ids(a).includes('.anime Naruto'),ids(a).join());
 const t=await H(p,'.translate');
 assert.ok(ids(t).some(x=>x.startsWith('.translate ')),ids(t).join());
 assert.ok((t.text.match(/e\.g\./g)||[]).length<=1,t.text);
});
test('@user usage: example in text, never a placeholder button, state shown',async()=>{
 const p=mk(); const r=await H(p,'.give');
 assert.match(r.text,/@user/); assert.match(r.text,/Wallet/);
 assert.ok(!ids(r).some(x=>x.includes('@')||x.includes('<')),ids(r).join());
});
test('bare .buy does the useful thing: affordable items, tappable',async()=>{
 const p=mk(); const r=await H(p,'.buy');
 assert.match(r.text,/₦100,000/);
 assert.ok(ids(r).some(x=>x.startsWith('.buy ')),ids(r).join());
 assert.doesNotMatch(r.text,/^Unknown item/);
});
test('cooldown reply says ready-clock and what to do meanwhile',async()=>{
 const p=mk(); await H(p,'.daily'); const r=await H(p,'.daily');
 assert.match(r.text,/Daily in/); assert.match(r.text,/ready/i);
 assert.ok(ids(r).length>=2,ids(r).join());
});
test('unknown command: did-you-mean top suggestions with descriptions',async()=>{
 const p=mk(); const r=await H(p,'.walet');
 assert.match(r.text,/\.wallet/); assert.match(r.text,/Wallet, bank, safe/);
 assert.ok(ids(r).includes('.wallet'),ids(r).join());
 assert.ok(ids(r).length>=3,ids(r).join());
});
test('empty-state replies get next steps, not a dead end',async()=>{
 const p=mk(); const r=await H(p,'.inventory');
 assert.match(r.text,/No items/);
 assert.ok(ids(r).some(x=>x.startsWith('.shop')||x.startsWith('.buy')||x.startsWith('.daily')||x.startsWith('.work')),ids(r).join()); // starter ₦100k: earn-first buttons are the honest next step
 assert.ok(r.text.length>100,r.text);
 const m=await H(p,'.mine');
 assert.match(m.text,/Pickaxe/); assert.match(m.text,/₦80,000/); assert.match(m.text,/Wallet/);
 assert.ok(ids(m).includes('.buy pickaxe'),ids(m).join());
});
test('successful replies are not wrapped or bloated',async()=>{
 const p=mk();
 const d=await H(p,'.dice'); assert.match(d.text,/rolled/); assert.doesNotMatch(d.text,/┌─ム/);
 const w=await H(p,'.wallet'); assert.doesNotMatch(w.text,/Usage:/);
 const ping=await H(p,'.ping'); assert.match(ping.text,/alive/); assert.match(ping.text,/commands/);
});
test('gate refusals stay clean: no enriched failing buttons',async()=>{
 const p=mk(); const r=await H(p,'.kick'); // DM, group-only
 assert.match(r.text,/Group only/);
 assert.ok(!ids(r).some(x=>x.startsWith('.kick')),ids(r).join());
});
test('group usage reply enriched with desc and example, cap 6',async()=>{
 const p=mk(); const r=await H(p,'.poll',{isGroup:true,chat:'1@g.us',isAdmin:true,botAdmin:true});
 assert.match(r.text,/Usage: \.poll/); assert.ok(r.text.length>130,r.text);
 assert.ok(ids(r).some(x=>x.startsWith('.poll ')),ids(r).join());
 assert.ok(ids(r).length<=6,ids(r).join());
});

const G={isGroup:true,chat:'120363@g.us',isAdmin:true,botAdmin:true};
test('live1: .ai bare enriched; .ai question degrades gracefully, no env leak, buttons',async()=>{
 const p=mk(); delete process.env.GROQ_API_KEY;
 const bare=await H(p,'.ai',G);
 assert.match(bare.text,/Ask the AI brain/); assert.ok(ids(bare).some(x=>x.startsWith('.ai ')),ids(bare).join());
 const r=await H(p,'.ai what is gold',G);
 assert.doesNotMatch(r.text,/GROQ|API_KEY|configured on this host/);
 assert.match(r.text,/AI/); assert.ok(ids(r).length>=2,ids(r).join());
});
test('live2: .admin resolves to admin dashboard; .list online resolves; no filler buttons',async()=>{
 const p=mk();
 const a=await H(p,'.admin',G); assert.match(a.text,/ADMIN PANEL/);
 const l=await H(p,'.list online',G); assert.equal(l.action?.type,'listOnline');
 const u=await H(p,'.walet',G);
 assert.ok(!ids(u).includes('.daily')&&!ids(u).includes('.shop'),ids(u).join());
});
test('live3: adminbadge reply carries OFF toggle + state',async()=>{
 const p=mk(); const r=await H(p,'.adminbadge',G);
 assert.match(r.text,/ON/); assert.ok(ids(r).includes('.adminbadge off'),ids(r).join());
 assert.ok(r.text.length>80,r.text);
});
test('live4: gcsettings explicit ON/OFF + paginated toggle buttons',async()=>{
 const p=mk(); const r=await H(p,'.gcsettings',G);
 assert.match(r.text,/antilink — OFF/); assert.match(r.text,/page 1\/4/); // next44: 18 toggles listed
 assert.ok(ids(r).includes('.antilink'),ids(r).join()); // mode picker, not a bare toggle
 assert.ok(ids(r).includes('.gcsettings 2'),ids(r).join());
 assert.ok(ids(r).length<=6,ids(r).join());
 const r2=await H(p,'.gcsettings 2',G); assert.match(r2.text,/page 2\/4/);
 assert.ok(ids(r2).some(x=>/ on$/.test(x)),ids(r2).join());
});
test('live5: no incomplete buttons from realm/worldpulse replies',async()=>{
 const p=mk(); await H(p,'.wallet'); // arena account
 const ma=await H(p,'.myaccounts',G);
 for(const id of ids(ma)) assert.doesNotMatch(id,/^(\.bring|\.importaccount( from)?|\.worldpulse quiet)$/,id);
 const wp=await H(p,'.worldpulse status',G);
 assert.ok(!ids(wp).includes('.worldpulse quiet'),ids(wp).join());
 assert.ok(ids(wp).includes('.worldpulse quiet 23-6'),ids(wp).join());
 const br=await H(p,'.bring',G); // bare opens picker, not usage
 assert.doesNotMatch(br.text,/^Usage:/); assert.match(br.text,/Arena/);
});
test('live6: myaccounts human realm names, no JID, trust explained',async()=>{
 const p=mk(); await H(p,'.wallet'); await H(p,'.wallet',G);
 p.db.groups['120363@g.us'].name='Peace-xmd 🥷🏼🌌';
 const r=await H(p,'.myaccounts',G);
 assert.doesNotMatch(r.text,/@g\.us|group:|\[untrusted\]|\[trusted\]/);
 assert.match(r.text,/Arena/); assert.match(r.text,/Peace-xmd/);
 assert.match(r.text,/cannot move|stays/i);
 assert.ok(ids(r).some(x=>/^\.bring \d+$/.test(x)),ids(r).join());
});
test('live7/8: groupinfo/listonline placeholders carry no buttons (final does)',async()=>{
 const p=mk();
 const l=await H(p,'.listonline',G);
 assert.ok(!ids(l).length,ids(l).join());
});
test('live9: house compact, paginated, category buttons',async()=>{
 const p=mk(); const r=await H(p,'.house');
 assert.ok(r.text.length<800,'house len '+r.text.length);
 assert.ok(ids(r).includes('.house 2'),ids(r).join());
 const r2=await H(p,'.house 2'); assert.match(r2.text,/LinkedIn|github/i);
 assert.ok(r2.text.length<800);
});
