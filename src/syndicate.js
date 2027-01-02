// Syndicate dossier (Septorch benchmark, built beyond): the gang IS the
// syndicate — one connected system over Galaxy/gang/economy. Vault
// diamonds are minted from treasury deposits (₦1,000 = 1💎) and burned
// on withdraw/share, so heist/rob tithe money and clan money are the
// same money. Ranks step one at a time; officer power feeds raid power
// alongside members' Galaxy realm, level and units.
import { canonicalJid, identityForms, sameIdentity, ARENA, leftText } from './corepack.js';
import { militaryHeader } from './brand.js';
import { syncTreasury } from './coherence.js';
import { regroupRefusal, recordRegroup, travelPlan, waitText } from './regroup.js';
import { resolveForces } from './forces.js';
import { recordLedger, treasuryIn } from './groupfocus.js';
import { jidList } from './settings.js';
const R=(text,extra={})=>({text,buttons:[],...extra});
// servercap25: live-tail law (servercap24 sibling) — finite, future,
// <=31d, no coercion; corrupt tails grant no benefit.
const liveUntil=(v,now=Date.now())=>typeof v==='number'&&Number.isFinite(v)&&v>now&&v<=now+31*864e5?v:null;
const C=[]; const cmd=(name,cat,desc,run,opts={})=>C.push({name,category:cat,desc,run,usage:opts.usage||`.${name}`,aliases:opts.aliases||[],ownerOnly:!!opts.ownerOnly,groupOnly:!!opts.groupOnly,adminOnly:!!opts.adminOnly});
export const RANKS=[
 {id:'boss',label:'Boss',icon:'👑',power:20,perk:'withdraw, share, promote, raid, upgrade, close/open'},
 {id:'coboss',label:'Co-Boss',icon:'🥈',power:15,perk:'withdraw, share, promote below Co-Boss, raid, upgrade'},
 {id:'lieutenant',label:'Lieutenant',icon:'🎖️',power:10,perk:'raid, shield, safehouse, invite, bunker host'},
 {id:'enforcer',label:'Enforcer',icon:'🔫',power:5,perk:'+raid power, heat decays faster'},
 {id:'operative',label:'Operative',icon:'🕶️',power:0,perk:'deposit, earn shares, climb by promotion'}];
const rankIdx=id=>RANKS.findIndex(r=>r.id===id);
export const MAX_OPERATIVES=75;
const fmt=n=>'₦'+(typeof n==='number'&&Number.isFinite(n)&&n>0?Math.floor(n):0).toLocaleString();
const slug=s=>String(s).toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
// Allied bunker (owner screenshot 2027-01-01, built beyond): a syndicate
// fortress shelters allied guests behind titanium blast doors. Guest
// slots + blast-defense charges scale with fortress tier (turrets add
// charges); a charge absorbs raid/rob loot (-75%), doors alone -25%
// when charges are spent. Guests expire (12h, extendable), exit free
// any time (.exit bunker), host officers eject/repair from treasury.
export const bunkerSlots=g=>Math.min(9,1+Math.floor(((g.fortressTier||1)-1)/12));
export const blastMax=g=>3+Math.floor(((g.fortressTier||1)-1)/12)+Math.min(5,Math.floor((g.turrets||0)/1000));
export const BUNKER_HOURS=12;
export function shelterOf(db,jid){
 for(const g of Object.values(db.gangs&&typeof db.gangs==='object'?db.gangs:{})){ if(!g||typeof g!=='object'||Array.isArray(g))continue; ensureSyndicate(g);
  const guest=g.bunker.guests.find(x=>x.jid===jid);
  if(guest) return {host:g,guest}; }
 return null; }
// Consume one blast charge protecting jid (as guest, or own syndicate
// doors when their gang hosts guests). Returns null when unsheltered.
export function consumeBunkerBlast(db,jid){
 const sh=shelterOf(db,jid);
 const own=Object.values(db.gangs&&typeof db.gangs==='object'?db.gangs:{}).find(g=>Array.isArray(g?.members)&&g.members.includes(jid)&&ensureSyndicate(g).bunker.guests.length);
 const host=sh?.host||own; if(!host) return null;
 const charged=host.bunker.blast>0;
 if(charged) host.bunker.blast--;
 return {host,charged,left:host.bunker.blast,max:blastMax(host)}; }
const intOf=(v,lo=0,hi=Number.MAX_SAFE_INTEGER)=>(typeof v==='number'&&Number.isFinite(v))?Math.max(lo,Math.min(hi,Math.floor(v))):lo;
export function ensureSyndicate(g){
 if(!g||typeof g!=='object'||Array.isArray(g)) return g;
 // Identity coherence: a gang name is bounded display text, never a raw
 // JID; id is its slug; leader must be a roster member (fixed below).
 g.name=(typeof g.name==='string'?g.name.trim().replace(/\s+/g,' '):'').slice(0,40);
 if(!g.name||g.name.includes('@')) g.name=slug(g.id||'')||'Gang';
 g.id=slug(typeof g.id==='string'&&g.id?g.id:g.name);
 syncTreasury(g); // diamonds derived, never drift; corrupt treasury -> 0
 // next74: exact generated envelopes — wins/rep step by single
 // digits per war, turrets/armory by +200 per upgrade; 1e12 is junk.
 g.wins=intOf(g.wins,0,100000); g.losses=intOf(g.losses,0,100000);
 g.fortressTier=intOf(g.fortressTier,1,100)||1;
 g.turrets=intOf(g.turrets,0,20000); g.armory=intOf(g.armory,0,20000);
 g.heat=intOf(g.heat,0,100);
 // next75: heatAt is a Date.now() stamp; an absurd-future tail
 // (1e20) blocked decay forever — reset outside the envelope.
 if(!Number.isFinite(g.heatAt)||g.heatAt<=0||g.heatAt>Date.now()+31*864e5)g.heatAt=Date.now();
 // next75: clan-war internals exact generated shapes. Captured
 // is at most 3 per ambush; junk prisoners ('banana'/1e12)
 // NaN-poisoned both treasuries / drained a foe whole on
 // ransom. warFoe/prisonersFrom are gang slugs or null;
 // calmStreak is a small ladder counter, never a string.
 g.prisoners=intOf(g.prisoners,0,1000);
 g.prisonersFrom=(typeof g.prisonersFrom==='string'&&slug(g.prisonersFrom)===g.prisonersFrom)?g.prisonersFrom:null;
 g.warFoe=(typeof g.warFoe==='string'&&slug(g.warFoe)===g.warFoe)?g.warFoe:null;
 g.calmStreak=intOf(g.calmStreak,0,1000);
 if(!Array.isArray(g.members))g.members=[];
 g.members=[...new Set(g.members.filter(m=>typeof m==='string'&&m.includes('@')))].slice(0,MAX_OPERATIVES);
 if(!g.personalVaults||typeof g.personalVaults!=='object'||Array.isArray(g.personalVaults))g.personalVaults={};
 // Sealed money answers to a roster operative only, inside the same
 // ₦100M envelope as the war chest; banana keys never render/seal.
 for(const k of Object.keys(g.personalVaults)){ const v=intOf(g.personalVaults[k],0,100000000);
   if(v>0&&g.members.includes(k))g.personalVaults[k]=v; else delete g.personalVaults[k]; }
 g.shieldUntil=liveUntil(g.shieldUntil)||0; if(!liveUntil(g.calmUntil))g.calmUntil=0; if(!liveUntil(g.peaceUntil))g.peaceUntil=0;
 g.safehouse=!!g.safehouse; g.closed=!!g.closed;
 if(!g.ranks||typeof g.ranks!=='object'||Array.isArray(g.ranks))g.ranks={};
 for(const k of Object.keys(g.ranks)){
   if(!g.members.includes(k)) delete g.ranks[k];
   else if(rankIdx(g.ranks[k])<0)g.ranks[k]='operative'; }
 if(!Array.isArray(g.log))g.log=[];
 g.log=g.log.filter(e=>e&&typeof e==='object'&&!Array.isArray(e)&&
   typeof e.at==='number'&&Number.isFinite(e.at)&&e.at>0).slice(-100)
   .map(e=>({at:Math.floor(e.at),
     type:typeof e.type==='string'?e.type.slice(0,40):'event',
     by:typeof e.by==='string'?e.by.slice(0,80):'',
     note:typeof e.note==='string'?e.note.slice(0,120):''}));
 if(!Array.isArray(g.groups))g.groups=[];
 g.groups=[...new Set(g.groups.filter(x=>typeof x==='string'&&x.endsWith('@g.us')))].slice(0,500);
 g.rep=intOf(g.rep,0,100000); g.territoryPts=intOf(g.territoryPts,0,100000);
 if(!g.bunker||typeof g.bunker!=='object')g.bunker={guests:[],blast:null};
 if(!Array.isArray(g.bunker.guests))g.bunker.guests=[];
 g.bunker.guests=g.bunker.guests.filter(x=>x&&typeof x.jid==='string'&&x.jid.includes('@')&&liveUntil(x.until)).slice(0,9);
 if(g.bunker.blast==null) g.bunker.blast=blastMax(g);
 g.bunker.blast=Math.max(0,Math.min(blastMax(g),intOf(g.bunker.blast)));
 if(!g.members.includes(g.leader)) g.leader=g.members[0]||null;
 if(g.leader) g.ranks[g.leader]='boss';
 for(const m of g.members||[]) g.ranks[m]??=(m===g.leader?'boss':'operative');
 // heat decays 1/hr, safehouse doubles it, enforcers+ shave extra
 const hrs=Math.floor((Date.now()-g.heatAt)/3600e3);
 if(hrs>0){ const officers=Object.values(g.ranks).filter(r=>rankIdx(r)<=3).length;
   g.heat=Math.max(0,g.heat-hrs*(g.safehouse?2:1)-Math.min(5,officers)); g.heatAt=Date.now(); }
 return g;
}
// Store junk (next58): gangs/settings as a bare string, the owner
// gang record as a bare string, and members/ranks/groups as bare
// strings crashed BOOT in ensureOwnerSyndicate. Non-plain stores
// reset here; a real gang (treasury/roster) is kept.
const plainObj=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
const gangs=ctx=>{const db=ctx.peace.db;
 if(!plainObj(db.gangs))db.gangs={};return db.gangs;};
// Automatic owner syndicate (Devon shape): the flagship gang exists by
// itself — never manually created. Owner is Boss; auto-present in every
// claimed group the bot serves. A manually-created same-name gang (e.g.
// founded by the bot account via selfreply) is adopted: vault, members
// and war record survive, Boss transfers to the owner, founder steps
// down to Co-Boss. Idempotent; safe on every boot/message.
export function ensureOwnerSyndicate(db, owner, chat='', opts={}){
 if(!db||!owner) return null;
 const botJid=typeof opts==='string'?opts:(opts?.botJid||'');
 if(!plainObj(db.gangs))db.gangs={};
 if(!plainObj(db.settings))db.settings={};
 // Bot account pushName (e.g. "cutyp rebirth") is never the owner's
 // name: record it so display paths can refuse it, and purge any
 // ownerName already polluted with it.
 if(opts?.botName) db.settings.botName=opts.botName;
 if(db.settings.botName&&db.settings.ownerName===db.settings.botName)
   delete db.settings.ownerName;
 // Owner identity resolution (live: Boss stayed the bot account):
 // PEACE_OWNER may arrive as LID, phone, or — misconfigured — the bot's
 // own number. Canonicalize through the learned LID<->phone map; the
 // bot itself is never Boss when a real owner identity is known (sudo).
 let boss=canonicalJid(db,owner);
 if(botJid&&sameIdentity(db,boss,botJid)){
   const alt=jidList(db.sudo).map(j=>canonicalJid(db,j))
     .find(j=>j&&!sameIdentity(db,j,botJid));
   if(alt) boss=alt;
 }
 const name=db.settings?.syndicateName||'Peacethefirst';
 const id=slug(name);
 let g=(plainObj(db.gangs[id])?db.gangs[id]:null)||
   Object.values(db.gangs).find(x=>plainObj(x)&&x.autoOwner)||
   Object.values(db.gangs).find(x=>plainObj(x)&&slug(x.name||'')===id);
 if(!g){ g=db.gangs[id]={id,name,leader:boss,members:[boss],treasury:0,
   wins:0,losses:0,rep:0,territoryPts:0,closed:true,autoOwner:true,groups:[]}; }
 g.autoOwner=true;
 if(!Array.isArray(g.groups))g.groups=[];
 if(!plainObj(g.ranks))g.ranks={};
 g.members=Array.isArray(g.members)?g.members.filter(m=>typeof m==='string'):[];
 // Merge identity twins (same person as LID + phone) across roster and
 // ranks, canonical phone form wins — no phantom duplicate operative
 // and no owner-LID lingering as Co-Boss under the owner-phone Boss.
 const canon=j=>canonicalJid(db,j);
 g.members=[...new Set(g.members.map(canon))];
 const ranks={};
 for(const [j,r] of Object.entries(g.ranks)){
   const c=canon(j);
   if(!ranks[c]||rankIdx(r)<rankIdx(ranks[c])) ranks[c]=r;
 }
 g.ranks=ranks;
 const prev=g.leader?canon(g.leader):null;
 if(prev&&!sameIdentity(db,prev,boss)&&g.members.includes(prev))
   g.ranks[prev]='coboss';
 g.leader=boss;
 if(!g.members.includes(boss)) g.members.unshift(boss);
 g.ranks[boss]='boss';
 if(chat&&chat.endsWith('@g.us')&&!g.groups.includes(chat)) g.groups.push(chat);
 return ensureSyndicate(g);
}
const mineOf=ctx=>{const g=Object.values(gangs(ctx)).find(x=>Array.isArray(x?.members)&&x.members.includes(ctx.from));return g?ensureSyndicate(g):null;};
const rankOf=(g,jid)=>RANKS[rankIdx(g.ranks?.[jid]||'operative')]||RANKS[4];
const officerPower=g=>Object.entries(g.ranks||{}).filter(([j])=>g.members.includes(j)).reduce((s,[,r])=>s+(RANKS[rankIdx(r)]?.power||0),0);
export function syndicatePower(ctx,g){ ensureSyndicate(g);
 const crew=g.members.reduce((s,jid)=>{const u=ctx.peace.db.users[jid];
  return s+10+(u?.level||1)*5+(u?.jianghu?.realm||0)*25+(u?.jianghu?.stage||0)*2+Object.values(u?.units||{}).reduce((a,n)=>a+n,0);},0);
 return crew+officerPower(g)*10+g.turrets+g.armory+g.fortressTier*20; }
// Clan personal vaults: each operative's own sealed money inside the
// clan fortress. Immune to nukes, street rob, clash and assassination
// (those only ever touch wallet/bank) — strength IS the clan. The one
// door in: clan war / direct clan-vault raid by a stronger or lucky
// clan. Breach chance + take scale with the power gap, capped 25% per
// vault per breach so one bad night never wipes a player; shield
// blocks entirely, safehouse halves the take. Officers can never
// withdraw another operative's personal vault — only its owner.
export const personalVaultTotal=g=>Object.values(g.personalVaults||{}).reduce((a,n)=>a+(n||0),0);
export function breachPersonalVaults(defG,pa,pd,rng=Math.random){
 ensureSyndicate(defG);
 const sealed=personalVaultTotal(defG);
 if(!sealed||liveUntil(defG.shieldUntil)) return {total:0,chance:0,pct:0,sealed};
 const ratio=pa/Math.max(1,pd);
 const chance=Math.max(0.05,Math.min(0.85,0.15+(ratio-1)*0.5));
 if(rng()>chance) return {total:0,chance,pct:0,sealed,held:true};
 let pct=Math.max(0.10,Math.min(0.25,0.10+(ratio-1)*0.10));
 if(defG.safehouse) pct/=2;
 let total=0;
 for(const [jid,amt] of Object.entries(defG.personalVaults)){
   const take=Math.min(amt,Math.floor(amt*pct));
   defG.personalVaults[jid]=amt-take; total+=take; }
 return {total,chance,pct,sealed};
}
const log=(g,type,by,note)=>{g.log.push({at:Date.now(),type,by,note}); if(g.log.length>100)g.log=g.log.slice(-100);};
// Owner display name: recorded genuine owner name, else the house
// default. NEVER a user-record name for the owner-syndicate Boss —
// that record is the bot account's ("cutyp rebirth") when PEACE_OWNER
// is mis-set to the bot number with no sudo, or pre-fix selfreply
// pollution renamed the owner record (live 2027-01-01).
export const ownerDisplayName=db=>{
 const n=db.settings?.ownerName;
 return (n&&n!==db.settings?.botName)?n:'Peacethefirst'; };
const nameOf=(ctx,jid)=>{
 const db=ctx.peace.db, forms=identityForms(db,jid);
 const isOwnerSynBoss=Object.values(db.gangs||{})
   .some(g=>g.autoOwner&&g.leader&&sameIdentity(db,jid,g.leader));
 if(isOwnerSynBoss||(ctx.peace.owner&&sameIdentity(db,jid,ctx.peace.owner)))
   return ownerDisplayName(db);
 const arena=db.scopes?.[ARENA]?.users||{};
 for(const f of forms) if(arena[f]?.name) return arena[f].name;
 for(const f of forms) if(db.users[f]?.name) return db.users[f].name;
 for(const scope of Object.values(db.scopes||{}))
   for(const f of forms) if(scope.users?.[f]?.name) return scope.users[f].name;
 return 'Operative'; };
function dossier(ctx,g){
 const shield=liveUntil(g.shieldUntil)?`ACTIVE ✅ (${Math.ceil((g.shieldUntil-Date.now())/3600e3)}h left)`:'OFF';
 return R([militaryHeader('Galaxy Syndicate Command'),`╭┄〔 🏴‍☠️ *SYNDICATE DOSSIER: ${g.name.toUpperCase()}* 〕┄⊱`,
 `┆ 👑 *Syndicate Boss:* ${nameOf(ctx,g.leader)}`,
 `┆ 👥 *Active Operatives:* *${g.members.length}/${MAX_OPERATIVES} Members* ${g.closed?'🔒 *(CLOSED)*':'🟢 *(OPEN)*'}`,
 `┆ 🏛️ *Headquarters Level:* *Tier-${g.fortressTier} Fortress*`,
 `┆┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,
 `┆ 🔐 *Clan Personal Vaults:* ${fmt(personalVaultTotal(g))} sealed by operatives — immune to nuke/rob/clash/assassination, only clan war/raid can breach`,
 `┆ 🏦 *War Chest (Vault):* *${g.vaultDiamonds.toLocaleString()} 💎 Diamonds* · treasury ${fmt(g.treasury)}`,
 `┆ 🔥 *Task Force Heat:* *${g.heat}/100* ${g.heat>=75?'⚠️ (HIGH RISK)':g.heat>=40?'🟠 (WATCHED)':'🟢 (LOW)'}`,
 `┆ 🛡️ *12h Vault Shield:* ${shield} | 🏠 *Safehouse:* ${g.safehouse?'ON ✅':'OFF'}`,
 `┆ 🚪 *Allied Bunker:* Blast Defenses ${g.bunker.blast}/${blastMax(g)} · Guest Slot: ${g.bunker.guests.length}/${bunkerSlots(g)}${g.bunker.guests.length?' · sheltering '+g.bunker.guests.map(x=>nameOf(ctx,x.jid)).join(', '):''}`, 
 `┆ ⚔️ *War Record:* *${g.wins} Wins* | *${g.losses} Losses* · 🏴 territory ${g.territoryPts||0}pts · rep ${g.rep||0}`,
 `┆ 🎖️ *Officer Command Power:* *+${officerPower(g)} Power*`,
 `┆ 🛡️ *Turret Defense:* *+${g.turrets} Power*`,
 `┆ 🔫 *Heavy Armory:* *+${g.armory} Power*`,
 `┆ 📍 *Present in ${g.groups?.length||0} claimed group${(g.groups?.length||0)===1?'':'s'}*${g.autoOwner?' · automatic owner syndicate':''}`,
 `┆ 💪 *Total Syndicate Power:* *${syndicatePower(ctx,g).toLocaleString()}* (crew Galaxy realm/level/units + officers + fortress)`,
 `╰━━━━━━━━━━━━━━━━━━━⊷`,'',
 `⚡ *Syndicate Actions:*`,
 `• Deposit into vault: \`.clan deposit <amount>\` (₦1,000 = 1💎)`,
 `• Your sealed money: \`.clan vault deposit|withdraw <amount|all>\` — personal vault, clan-strength, only you withdraw`,
 `• Withdraw (Boss/Co-Boss): \`.clan withdraw <amount> [@member]\``,
 `• Share loot equally: \`.clan share [amount|all]\``,
 `• Ranks & promotions: \`.clan promote @member\` • \`.clan demote @member\` • \`.clan ranks\` • \`.clan roster\``,
 `• Fortress upgrades: \`.clan upgrade <turrets|armory|fortress>\` _(₦2M–₦50M power & +slots!)_`,
 `• Raid a rival syndicate: \`.clan raid <clanName | @user>\``,
 `• Defence & heat: \`.clan shield\` • \`.clan safehouse\` • \`.clan lowkey\` • \`.clan heat\` • \`.lawyer\``,
 `• Allied bunker: \`.bunker @ally\` pull ally inside · \`.exit bunker\` leave · \`.bunker repair|extend|eject @guest\``, 
 `• Membership: \`.clan close\` • \`.clan open\` • \`.clan invite @member\``,
 `🌌 Peace-xmd Galaxy Season`].join('\n'),
 {buttons:['.clan roster','.clan ranks','.bunker','.clan upgrade turrets','.clan shield','.gang list']});
}
const needMine=ctx=>mineOf(ctx)||null;
const noClan=()=>R('🏴‍☠️ No syndicate yet. Found one: `.gang create <name>` · join open one: `.gang list` then `.gang join <id>` — your gang becomes your syndicate, vault and all.',{buttons:['.gang list','.gang create Syndicate']});
// Canonical amount only: 1.5.2 used to deposit ₦1, 0100 applied,
// 1e6 fell through to a usage card. Plain integer, or decimal k/m.
const amt=(s,fallback)=>{ if(!s) return fallback; if(/^all$/i.test(s)) return Infinity;
 const m=String(s).match(/^([1-9]\d{0,14}|[1-9]\d*(?:\.\d{1,3})?[km])$/i); if(!m) return NaN;
 const suf=/[km]$/i.test(s)?s.slice(-1).toLowerCase():null;
 return Math.floor(parseFloat(s)*(suf==='m'?1e6:suf?1e3:1)); };
const extraRefusal=(ctx,rest,max,usage)=>rest.length>max
 ?R(`⚠️ Extra “${rest.slice(max).join(' ').slice(0,40)}” — nothing changed. Usage: ${usage}`,{buttons:['.clan','.clan vault']}) : null;
const words=rest=>rest.filter(a=>!/^@/.test(a));
// UX34: Peace is never a clan target — not recruited, ranked, paid,
// raided through, or sheltered. Same law as UX30/31 combat/game doors.
const isPeace=(ctx,jid)=>!!(jid&&ctx.botJid&&sameIdentity(ctx.peace.db,jid,ctx.botJid));
// UX39: clan doors never recruit/shelter/pay a non-player. Invite
// recruited any mention; share/withdraw stub-created {wallet:share}
// for legacy roster rows, stealing that person's fresh 100k start.
const operative=(ctx,jid)=>!!(jid&&ctx.peace.db.users?.[jid]&&!isPeace(ctx,jid));
const noAccount=what=>R(`🕶️ *No account yet* — they have not played, so nothing ${what}. Ask them to tap .wallet first, then try again.`,{buttons:['.clan roster','.clan']});
const peaceRefusal=what=>R(`🕊️ *Peace cannot ${what}.* Mention a person — nothing changed, nobody paid, no slot burned.`,{buttons:['.clan roster','.clan']});

cmd('clan','group','Syndicate dossier: vault diamonds, ranks, fortress, heat, raid (.clan deposit|withdraw|share|promote|upgrade|raid|shield|heat)',ctx=>{
 let g=needMine(ctx); const [sub,...rest]=ctx.args; const s=(sub||'').toLowerCase();
 const ownerSyn=ensureOwnerSyndicate(ctx.peace.db,ctx.peace.owner,ctx.isGroup?ctx.chat:'',{botJid:ctx.botJid});
 if(!g) g=ownerSyn;
 if(!g) return noClan();
 const member=g.members.includes(ctx.from);
 const CLAN_SUBS=['','info','dossier','ranks','roster','members','join','vault','deposit','withdraw','share','promote','demote','upgrade','shield','safehouse','bunker','heat','lowkey','close','open','invite','raid','log'];
 if(!CLAN_SUBS.includes(s))
   return R(`🏴‍☠️ Unknown clan door “${String(sub).slice(0,40)}” — nothing changed. Doors: deposit · vault · withdraw · share · promote · upgrade · raid · shield · safehouse · heat · roster · ranks · log`,{buttons:['.clan','.clan roster','.clan vault']});
 const MAXREST={'':0,info:0,dossier:0,ranks:0,heat:0,shield:0,safehouse:0,lowkey:0,close:0,open:0,log:0,join:0,bunker:0,roster:1,members:1,deposit:1,share:1,upgrade:1,vault:2};
 if(s in MAXREST){ const ex=extraRefusal(ctx,rest,MAXREST[s],'.clan '+(s||'')); if(ex) return ex; }
 if(['promote','demote','invite'].includes(s)&&(words(rest).length||ctx.mentions.length>1))
   return R(`🎖️ Usage: \`.clan ${s} @member\` — one member, nothing else. Nothing changed.`,{buttons:['.clan roster','.clan ranks']});
 if(s==='withdraw'&&(words(rest).length>1||ctx.mentions.length>1))
   return R('🏦 Usage: `.clan withdraw <amount> [@member]` — one amount, one member. Nothing withdrawn.',{buttons:['.clan']});
 if(s==='raid'&&ctx.mentions.length&&(words(rest).length||ctx.mentions.length>1))
   return R('⚔️ Usage: `.clan raid <clanName | @user>` — one target. Nothing raided.',{buttons:['.gang list','.clan']});
 if(s==='join'){ if(member) return R(`🏴‍☠️ Already an operative of *${g.name}*.`,{buttons:['.clan','.clan roster']});
   if(g.closed) return R(`🔒 *${g.name} roster is CLOSED* (${g.members.length}/${MAX_OPERATIVES}) — Boss/Co-Boss invites: \`.clan invite @member\``,{buttons:['.clan','.clan ranks']});
   if(g.members.length>=MAX_OPERATIVES) return R(`👥 *${g.name} is full* (${MAX_OPERATIVES}/${MAX_OPERATIVES}).`,{buttons:['.clan']});
   g.members.push(ctx.from); g.ranks[ctx.from]='operative'; log(g,'join',ctx.from,ctx.u.name);
   return R(`🕶️ *${ctx.u.name} joined ${g.name}* — operative ${g.members.length}/${MAX_OPERATIVES}. Deposit, earn shares, climb: .clan ranks`,{buttons:['.clan','.clan ranks']}); }
 if(!member&&!['','info','dossier','ranks','roster','members'].includes(s))
   return R(`🏴‍☠️ *${g.name}* is the automatic owner syndicate — you're not on the roster yet. ${g.closed?'Roster CLOSED: Boss/Co-Boss invites with `.clan invite @member`.':'Join: `.clan join`'}`,{buttons:['.clan','.clan join','.clan ranks']});
 const myRank=rankOf(g,ctx.from); const bossTier=rankIdx(myRank.id)<=1;
 if(!s||s==='info'||s==='dossier') return dossier(ctx,g);
 if(s==='ranks') return R('🎖️ *SYNDICATE RANKS* — promotion steps ONE rank at a time\n'+
   RANKS.map(r=>`│ ${r.icon} *${r.label}* +${r.power} Power — ${r.perk}`).join('\n')+
   `\n👥 Roster cap ${MAX_OPERATIVES} operatives. Boss promotes anyone; Co-Boss promotes below Co-Boss.\n▶ .clan promote @member · .clan demote @member · .clan roster`,
   {buttons:['.clan roster','.clan']});
 if(s==='roster'||s==='members'){ const per=25; const pages=Math.max(1,Math.ceil(g.members.length/per));
   if(rest[0]!==undefined&&!/^[1-9]\d{0,3}$/.test(rest[0]))
     return R(`👥 “${String(rest[0]).slice(0,40)}” is not a page — roster has ${pages} page(s). Usage: .clan roster [page]`,{buttons:['.clan roster','.clan ranks']});
   const page=rest[0]===undefined?1:parseInt(rest[0]);
   if(page>pages) return R(`👥 Page ${page} does not exist — roster has ${pages} page(s), ${g.members.length} operative(s). Usage: .clan roster [1-${pages}]`,{buttons:['.clan roster','.clan ranks']});
   const rows=[...g.members].sort((a,b)=>rankIdx(g.ranks[a])-rankIdx(g.ranks[b]));
   const slice=rows.slice((page-1)*per,page*per);
   return R(`👥 *${g.name} roster* ${g.members.length}/${MAX_OPERATIVES} ${g.closed?'🔒 CLOSED':'🟢 OPEN'} · page ${page}/${Math.max(1,Math.ceil(rows.length/per))}\n`+
    slice.map((j,i)=>`│ ${(page-1)*per+i+1}. ${rankOf(g,j).icon} ${nameOf(ctx,j)} — ${rankOf(g,j).label} (+${rankOf(g,j).power})`).join('\n')+
    `\n▶ .clan roster ${page+1} · .clan ranks`,{buttons:['.clan ranks','.clan']}); }
 if(s==='vault'){ const action=(rest[0]||'').toLowerCase();
   const mine=g.personalVaults[ctx.from]||0;
   const strength=syndicatePower(ctx,g);
   if(action==='deposit'||action==='withdraw'){
     if(ctx.mentions[0]&&ctx.mentions[0]!==ctx.from)
       return R(`🔐 *Personal vaults are owner-only.* ${nameOf(ctx,ctx.mentions[0])}'s sealed money answers to them alone — no Boss, officer or ally can ${action} it.`,{buttons:['.clan vault','.clan roster'],mentions:[ctx.mentions[0]]});
     let n=amt(rest[1]); if(n===Infinity) n=action==='deposit'?ctx.u.wallet+ctx.u.bank:mine;
     if(!(n>0)) return R(`🔐 Usage: \`.clan vault ${action} <amount|all>\` — your personal vault inside ${g.name}. Example: .clan vault deposit 500k`,{buttons:['.clan vault','.wallet']});
     if(action==='deposit'){ if(ctx.u.wallet+ctx.u.bank<n) return R(`🔐 You hold ${fmt(ctx.u.wallet+ctx.u.bank)} (wallet+bank) — short ${fmt(n-ctx.u.wallet-ctx.u.bank)}. Earn: .work · .heist lagos · .daily`,{buttons:['.wallet','.work']});
       const fromPocket=Math.min(ctx.u.wallet,n); ctx.u.wallet-=fromPocket; ctx.u.bank-=n-fromPocket;
       g.personalVaults[ctx.from]=mine+n; log(g,'pvault-deposit',ctx.from,fmt(n));
       recordLedger(ctx.peace.db,{kind:'transfer',from:ctx.from,to:'clanvault:'+g.id,amount:n,detail:'personal vault deposit'});
       const sanctioned=!!liveUntil(ctx.u.depositSanctionUntil);
       if(sanctioned){ g.heat=Math.min(100,(g.heat||0)+5); log(g,'sanctioned-deposit',ctx.from,fmt(n)); }
       return R(`🔐 *Sealed ${fmt(n)} in your clan personal vault* (${g.name}).\nBalance: ${fmt(g.personalVaults[ctx.from])} · clan strength ${strength.toLocaleString()} guards it.\n🛡️ Immune to nukes, rob, clash and assassination — only a clan war / direct clan raid by a stronger or lucky clan can breach it (max 25% per breach).${sanctioned?`\n👁️ *Sanction loophole:* the bank door was shut, the clan door was not — but the tail watched it happen. Syndicate heat +5 (now ${g.heat}/100).`:''}`,{buttons:['.clan vault','.clan','.wallet']}); }
     if(mine<n) return R(`🔐 Your personal vault holds ${fmt(mine)} — cannot withdraw ${fmt(n)}. Only you can withdraw your own vault; no officer can touch it.`,{buttons:['.clan vault','.wallet']});
     g.personalVaults[ctx.from]=mine-n; ctx.u.wallet+=n; log(g,'pvault-withdraw',ctx.from,fmt(n));
     recordLedger(ctx.peace.db,{kind:'transfer',from:'clanvault:'+g.id,to:ctx.from,amount:n,detail:'personal vault withdraw'});
     return R(`🔐 *Withdrew ${fmt(n)} from your clan personal vault* → wallet ${fmt(ctx.u.wallet)}.\nVault balance: ${fmt(g.personalVaults[ctx.from])} still sealed behind ${g.name}.`,{buttons:['.clan vault','.wallet']}); }
   if(action&&action!=='status'&&action!=='info')
     return R(`🔐 Unknown vault door “${String(rest[0]).slice(0,40)}” — nothing sealed or withdrawn. Usage: \`.clan vault deposit|withdraw <amount|all>\``,{buttons:['.clan vault','.clan']});
   if(action&&(rest.length>1)) return extraRefusal(ctx,rest,1,'.clan vault');
   return R([militaryHeader('Galaxy Syndicate Command'),
    `🔐 *CLAN PERSONAL VAULT — ${g.name.toUpperCase()}*`,
    `│ Your sealed balance: *${fmt(mine)}* (only you withdraw it — Boss included cannot)`,
    `│ Clan strength guarding it: *${strength.toLocaleString()}* · Tier-${g.fortressTier} Fortress · turrets +${g.turrets}`,
    `│ Total sealed by all operatives: ${fmt(personalVaultTotal(g))}`,
    `│ 🛡️ Immune: ☢️ nukes · 🦹 rob · ⚔️ clash · 🔫 assassination — they only touch wallet/bank`,
    `│ ⚠️ One door in: clan war / \`.clan raid\` by a stronger or lucky clan — breach capped 25%, shield blocks it, safehouse halves it`,
    `▶ \`.clan vault deposit <amount|all>\` · \`.clan vault withdraw <amount|all>\``].join('\n'),
    {buttons:[{label:'🔐 Seal ₦500k',id:'.clan vault deposit 500k'},{label:'💸 Withdraw All',id:'.clan vault withdraw all'},'.clan','.wallet']}); }
 if(s==='deposit'){ const n=amt(rest[0]); if(!(n>0)) return R('🏦 Usage: `.clan deposit <amount>` — from your wallet into the vault (₦1,000 = 1💎). Example: .clan deposit 500k');
   if(ctx.u.wallet<n) return R(`🏦 Wallet ${fmt(ctx.u.wallet)} — short ${fmt(n-ctx.u.wallet)}. Earn: .work · .heist lagos · .daily`);
   ctx.u.wallet-=n; const diaBefore=g.vaultDiamonds; g.treasury+=n; syncTreasury(g); const dia=g.vaultDiamonds-diaBefore; log(g,'deposit',ctx.from,fmt(n));
   recordLedger(ctx.peace.db,{kind:'transfer',from:ctx.from,to:'treasury:clan',amount:n,detail:'clan deposit'});
   return R(`🏦 *Deposited ${fmt(n)}* → vault +${dia.toLocaleString()}💎\nWar chest: ${g.vaultDiamonds.toLocaleString()}💎 · treasury ${fmt(g.treasury)} · wallet ${fmt(ctx.u.wallet)}`,{buttons:['.clan','.clan share 100k']}); }
 if(s==='withdraw'){ if(!bossTier) return R('👑 Withdraw is Boss/Co-Boss rank only. Your rank: '+myRank.label+'. Earn promotion: .clan ranks');
   const n=Math.min(amt(rest[0]),g.treasury); if(!(n>0)) return R('🏦 Usage: `.clan withdraw <amount> [@member]` — Boss/Co-Boss only.');
   const target=ctx.mentions[0]||ctx.from;
   if(isPeace(ctx,target)) return peaceRefusal('take war-chest money');
   if(!g.members.includes(target)) return R(`🏦 ${nameOf(ctx,target)} is not on the ${g.name} roster — war chest pays operatives only. Nothing withdrawn.`,{buttons:['.clan roster','.clan'],mentions:[target]});
   if(!operative(ctx,target)) return noAccount('withdrawn');
   const tu=ctx.peace.db.users[target];
   tu.wallet=(tu.wallet||0)+n; g.treasury-=n; syncTreasury(g); log(g,'withdraw',ctx.from,fmt(n));
   recordLedger(ctx.peace.db,{kind:'transfer',from:'treasury:clan',to:target,amount:n,detail:'clan withdraw'});
   return R(`🏦 *Withdrawn ${fmt(n)}* → ${nameOf(ctx,target)} wallet.\nVault: ${g.vaultDiamonds.toLocaleString()}💎 · treasury ${fmt(g.treasury)}`,{buttons:['.clan']}); }
 if(s==='share'){ if(!bossTier) return R('👑 Share is Boss/Co-Boss rank only. Your rank: '+myRank.label);
   const people=g.members.filter(j=>operative(ctx,j));
   let n=rest[0]?Math.min(amt(rest[0]),g.treasury):Math.floor(g.treasury*0.1);
   if(!(n>=people.length&&people.length)) return R('💎 Usage: `.clan share [amount|all]` — splits treasury equally across every operative.');
   const each=Math.floor(n/people.length); const total=each*people.length;
   for(const j of people){ const u=ctx.peace.db.users[j]; u.wallet=(u.wallet||0)+each; }
   g.treasury-=total; syncTreasury(g); log(g,'share',ctx.from,fmt(total));
   recordLedger(ctx.peace.db,{kind:'transfer',from:'treasury:clan',to:'clan:members',amount:total,detail:`clan share ${fmt(each)} each`});
   return R(`💎 *Loot shared:* ${fmt(total)} split equally — ${fmt(each)} each to ${people.length} operative(s).\nVault: ${g.vaultDiamonds.toLocaleString()}💎 · treasury ${fmt(g.treasury)}`,{buttons:['.clan','.wallet']}); }
 if(s==='promote'||s==='demote'){ if(!bossTier) return R('🎖️ Promote/demote is Boss/Co-Boss rank only. Your rank: '+myRank.label+'. .clan ranks');
   const target=ctx.mentions[0]; if(isPeace(ctx,target)) return peaceRefusal('hold a syndicate rank');
   if(target&&g.members.includes(target)&&!operative(ctx,target)) return noAccount('ranked');
   if(!target||!g.members.includes(target)) return R(`🎖️ Usage: \`.clan ${s} @member\` — steps ONE rank ${s==='promote'?'up':'down'}. .clan roster`);
   if(target===g.leader) return R('👑 The Boss rank moves only by gang leadership transfer.');
   const cur=rankIdx(g.ranks[target]||'operative');
   if(s==='promote'&&myRank.id==='coboss'&&cur<=2) return R('🥈 Co-Boss can promote up to Lieutenant only — Boss makes Co-Bosses.');
   const next=s==='promote'?Math.max(1,cur-1):Math.min(4,cur+1);
   if(next===cur) return R(`🎖️ ${nameOf(ctx,target)} is already ${RANKS[cur].label} — no further step that way.`);
   g.ranks[target]=RANKS[next].id; log(g,s,ctx.from,nameOf(ctx,target));
   return R(`🎖️ *${nameOf(ctx,target)} ${s==='promote'?'promoted':'demoted'}:* ${RANKS[cur].label} → ${RANKS[next].icon} *${RANKS[next].label}* (+${RANKS[next].power} Power)\nPerk: ${RANKS[next].perk} · Officer power now +${officerPower(g)}`,{buttons:['.clan roster','.clan ranks']}); }
 if(s==='upgrade'){ if(rankIdx(myRank.id)>2) return R('🏛️ Upgrades need Lieutenant rank or above. Your rank: '+myRank.label);
   const kind=(rest[0]||'').toLowerCase();
   if(!['turrets','armory','fortress'].includes(kind)) return R('🏛️ Usage: `.clan upgrade <turrets|armory|fortress>`\n🛡️ Turrets +200 defence · 🔫 Armory +200 raid · 🏛️ Fortress +1 tier (max Tier-100, +slots/power). Costs scale ₦2M–₦50M from treasury.');
   if(kind==='fortress'&&g.fortressTier>=100) return R('🏛️ Tier-100 Fortress — maximum headquarters. Nothing left to build.');
   const lvl=kind==='fortress'?g.fortressTier:Math.floor((kind==='turrets'?g.turrets:g.armory)/200);
   const cost=Math.min(50000000,2000000+Math.floor(lvl*lvl*50000));
   if(g.treasury<cost) return R(`🏛️ ${kind} upgrade costs ${fmt(cost)} from treasury (have ${fmt(g.treasury)}). Deposit: .clan deposit ${Math.ceil((cost-g.treasury)/1000)}k · heist together: .heist lagos`);
   g.treasury-=cost; syncTreasury(g);
   treasuryIn(ctx.peace.db,cost,{kind:'sink',from:'treasury:clan',detail:`clan upgrade ${kind}`});
   if(kind==='turrets')g.turrets+=200; else if(kind==='armory')g.armory+=200; else { g.fortressTier++; g.bunker.blast=Math.min(blastMax(g),g.bunker.blast+1); }
   log(g,'upgrade',ctx.from,kind);
   return R(`🏛️ *${kind==='fortress'?`Fortress Tier-${g.fortressTier}`:kind==='turrets'?`Turret Defense +${g.turrets} Power`:`Heavy Armory +${g.armory} Power`}* — paid ${fmt(cost)}.\n💪 Syndicate power ${syndicatePower(ctx,g).toLocaleString()} · vault ${g.vaultDiamonds.toLocaleString()}💎`,{buttons:['.clan','.clan upgrade armory']}); }
 if(s==='shield'){ if(rankIdx(myRank.id)>2) return R(`🛡️ *The shield lever is officer-only.* Raising the 12h vault shield needs Lieutenant rank or above — you are ${myRank.label}. Earn the climb: promotions come from the Boss, and raids/deposits are how officers notice you.`,{buttons:['.clan','.clan roster']});
   const cost=1000000; if(liveUntil(g.shieldUntil)) return R(`🛡️ Vault shield already ACTIVE (${leftText(g.shieldUntil)} left) — rival raids bounce off the war chest until it drops. Spend the window raiding, not re-buying:`,{buttons:['.gang list','.clan heat']});
   if(g.treasury<cost) return R(`🛡️ *The war chest cannot cover the shield yet.* 12h vault shield costs ${fmt(cost)} treasury, the chest holds ${fmt(g.treasury)} — exactly ${fmt(cost-g.treasury)} short. Deposit the difference and the shield rises:`,{buttons:[`.clan deposit ${cost-g.treasury}`,'.clan']});
   g.treasury-=cost; syncTreasury(g); g.shieldUntil=Date.now()+12*3600e3; log(g,'shield',ctx.from,'12h');
   treasuryIn(ctx.peace.db,cost,{kind:'sink',from:'treasury:clan',detail:'clan shield'});
   return R(`🛡️ *12h Vault Shield ACTIVE* — rival raids cannot loot the war chest until it drops. Paid ${fmt(cost)}.`,{buttons:['.clan','.clan heat']}); }
 if(s==='safehouse'){ if(rankIdx(myRank.id)>2) return R('🏠 Safehouse needs Lieutenant rank or above.');
   g.safehouse=!g.safehouse; return R(`🏠 *Safehouse ${g.safehouse?'ON ✅':'OFF'}* — ${g.safehouse?'heat decays twice as fast, raid loot taken -25%':'heat decays at normal rate'}.`,{buttons:['.clan heat','.clan']}); }
 if(s==='bunker') return bunkerStatus(ctx,g);
 if(s==='heat') return R(`🔥 *Task Force Heat: ${g.heat}/100* ${g.heat>=75?'⚠️ HIGH RISK — raids/heists draw fines, go lowkey or call .lawyer':g.heat>=40?'🟠 watched':'🟢 low'}\nDecays 1/hr${g.safehouse?' ×2 safehouse':''} · .clan lowkey (-15, ₦500k treasury) · .lawyer (personal heat/bounty)`,{buttons:['.clan lowkey','.lawyer','.clan safehouse']});
 if(s==='lowkey'){ const cost=500000; if(g.heat<=0) return R('🌑 Already ice cold — heat 0/100.');
   if(g.treasury<cost) return R(`🌑 Lowkey costs ${fmt(cost)} treasury (have ${fmt(g.treasury)}).`);
   g.treasury-=cost; syncTreasury(g); g.heat=Math.max(0,g.heat-15); log(g,'lowkey',ctx.from,'-15');
   treasuryIn(ctx.peace.db,cost,{kind:'sink',from:'treasury:clan',detail:'clan lowkey'});
   return R(`🌑 *Lowkey.* Heat burned down to ${g.heat}/100. Paid ${fmt(cost)} — routes changed, phones swapped.`,{buttons:['.clan heat','.clan']}); }
 if(s==='close'||s==='open'){ if(!bossTier) return R('🔒 Closing/opening roster is Boss/Co-Boss rank only.');
   g.closed=s==='close'; return R(g.closed?`🔒 *${g.name} roster CLOSED* — ${g.members.length}/${MAX_OPERATIVES}. New operatives need .clan invite @member.`:`🟢 *${g.name} roster OPEN* — anyone can .gang join ${g.id} until ${MAX_OPERATIVES}.`,{buttons:['.clan roster','.clan']}); }
 if(s==='invite'){ if(rankIdx(myRank.id)>2) return R('✉️ Invite needs Lieutenant rank or above.');
   const target=ctx.mentions[0]; if(isPeace(ctx,target)) return peaceRefusal('be recruited into a syndicate');
   if(!target) return R('✉️ Usage: `.clan invite @member`');
   if(!operative(ctx,target)) return noAccount('recruited');
   if(g.members.length>=MAX_OPERATIVES) return R(`👥 Roster full ${MAX_OPERATIVES}/${MAX_OPERATIVES}.`);
   if(Object.values(gangs(ctx)).some(x=>Array.isArray(x?.members)&&x.members.includes(target))) return R('✉️ They already run with a syndicate.');
   g.members.push(target); g.ranks[target]='operative'; log(g,'invite',ctx.from,nameOf(ctx,target));
   return R(`✉️ *${nameOf(ctx,target)} recruited* into ${g.name} as Operative — ${g.members.length}/${MAX_OPERATIVES}.`,{mentions:[target],buttons:['.clan roster']}); }
 if(s==='raid'){ if(isPeace(ctx,ctx.mentions[0])) return peaceRefusal('be raided or name a rival clan');
   if(rankIdx(myRank.id)>2) return R('⚔️ Raid needs Lieutenant rank or above. Your rank: '+myRank.label);
   let target=ctx.mentions[0]?Object.values(gangs(ctx)).find(x=>Array.isArray(x?.members)&&x.members.includes(ctx.mentions[0])):gangs(ctx)[slug(rest.join(' '))];
   if(!target) return R('⚔️ Usage: `.clan raid <clanName | @user>` — .gang list shows rivals.');
   target=ensureSyndicate(target);
   if(target.id===g.id) return R('⚔️ You cannot raid your own syndicate.');
   // Clan raid obeys the same world as rob/heist/clash: attacker
   // regroup ladder, victim-clan calm window, troop return run,
   // forces response on heat. No free treasury farm on repeat taps.
   { const rr=regroupRefusal(ctx.u); if(rr) return R(rr,{buttons:['.trainall','.gang list','.deposit all'],exactButtons:true});
     if(liveUntil(target.calmUntil)) return R(`🕊️ *${target.name} is in a calm window* — ${waitText(target.calmUntil-Date.now())} left after being raided. Peace does not let one clan be farmed (ladder 4→5→16) — pick another rival meanwhile:`,{buttons:['.gang list','.trainall'],exactButtons:true}); }
   if(liveUntil(target.shieldUntil)){ g.heat=Math.min(100,g.heat+3);
     return R(`🛡️ *${target.name} vault shield is ACTIVE* — ${leftText(target.shieldUntil)} left, raid bounced, heat +3 (${g.heat}/100). Their war chest sleeps behind glass until the clock runs out; wait it out or pick another target: .gang list`,{buttons:['.gang list','.clan heat']}); }
   const pa=syndicatePower(ctx,g)*(0.8+ctx.peace.rng()*0.4);
   const pd=syndicatePower(ctx,target)*(0.8+ctx.peace.rng()*0.4); // turrets already inside syndicatePower — counted once
   g.heat=Math.min(100,g.heat+5);
   const raidTravel=travelPlan(ctx.u,ctx.peace.db.users[target.leader]||{});
   const raidRegroup=recordRegroup(ctx.u,{kind:'clash',travelMin:raidTravel.travelMin});
   target.calmStreak=(typeof target.calmUntil==='number'&&Number.isFinite(target.calmUntil)&&Date.now()>target.calmUntil+45*60e3)?1:(target.calmStreak||0)+1;
   target.calmUntil=Date.now()+[4,5,16][Math.min(target.calmStreak-1,2)]*60e3;
   const raidForces=resolveForces({u:ctx.u,heat:g.heat,stakes:Math.min(target.treasury,5000000),rng:ctx.peace.rng,fmt,success:pa>pd});
   if(raidForces.fine+raidForces.seized>0) treasuryIn(ctx.peace.db,raidForces.fine+raidForces.seized,{kind:'seizure',from:ctx.from,detail:'clan raid forces'});
   if(raidForces.heatAfter!=null) g.heat=raidForces.heatAfter;
   const raidTail=`\n${raidForces.text}\n${raidTravel.text} · ${raidRegroup.text}\n🕊️ ${target.name} calm window ${[4,5,16][Math.min(target.calmStreak-1,2)]}m (cannot be farmed)`;
   if(pa<=pd){ g.losses++; target.wins++; log(g,'raid-loss',ctx.from,target.name);
     return R(`⚔️ *Raid on ${target.name} repelled.* Their turrets held (power ${Math.round(pd).toLocaleString()} vs ${Math.round(pa).toLocaleString()}).\nWar record ${g.wins}W/${g.losses}L · heat ${g.heat}/100. Upgrade: .clan upgrade armory${raidTail}`,{buttons:['.clan upgrade armory','.clan heat']}); }
   let loot=Math.min(target.treasury,Math.floor(target.treasury*0.15)+50000);
   if(target.safehouse) loot=Math.floor(loot*0.75);
   // Allied bunker: sheltered leader/members (or own blast doors)
   // absorb the breach — charge spent, loot cut 75% (25% doors-only).
   const blast=consumeBunkerBlast(ctx.peace.db,target.leader)
     ||target.members.map(m=>consumeBunkerBlast(ctx.peace.db,m)).find(Boolean);
   let bunkerNote='';
   if(blast){ loot=Math.floor(loot*(blast.charged?0.25:0.75));
     bunkerNote=`\n🚪 *Allied bunker blast doors absorbed the breach* (${blast.host.name} Blast Defenses ${blast.left}/${blast.max}) — loot cut ${blast.charged?75:25}%.`; }
   const breach=breachPersonalVaults(target,pa,pd,ctx.peace.rng);
   let breachNote='';
   const treasuryLoot=loot; // breach debited from personal vaults already — never again from treasury
   if(breach.total>0){ loot+=breach.total;
     breachNote=`\n🔐 *Personal vaults breached!* ${fmt(breach.total)} cracked from ${target.name} operatives' sealed vaults (${Math.round(breach.pct*100)}% each, breach chance was ${Math.round(breach.chance*100)}%).`;
     log(target,'pvault-breach',ctx.from,fmt(breach.total)); }
   else if(breach.sealed>0) breachNote=`\n🔐 ${target.name} personal vaults HELD (${fmt(breach.sealed)} sealed, breach chance ${Math.round(breach.chance*100)}% — the fortress doors kept them).`;
   const dia=Math.floor(loot/1000);
   target.treasury=Math.max(0,target.treasury-treasuryLoot);
   
   g.treasury+=loot; syncTreasury(g); syncTreasury(target);
   recordLedger(ctx.peace.db,{kind:'loot',from:'treasury:clan:'+target.id,to:'treasury:clan:'+g.id,amount:loot,detail:'clan raid loot (treasury+personal vault breach)'}); const dia2=g.vaultDiamonds; g.wins++; target.losses++;
   g.rep=(g.rep||0)+5; g.territoryPts=(g.territoryPts||0)+10;
   target.territoryPts=Math.max(0,(target.territoryPts||0)-5);
   log(g,'raid-win',ctx.from,target.name); if(blast)log(blast.host,'bunker-blast',ctx.from,target.name);
   return R(`🏴‍☠️ *${g.name} breaches ${target.name}!*\n💎 Loot ${fmt(loot)} + ${dia.toLocaleString()}💎 into the war chest (vault ${g.vaultDiamonds.toLocaleString()}💎).\n⚔️ War record ${g.wins}W/${g.losses}L · heat ${g.heat}/100 · territory ${g.territoryPts}pts${bunkerNote}${breachNote}\nShare it: .clan share ${Math.max(1000,Math.floor(loot/2/1000))}k${raidTail}`,{buttons:['.clan share 100k','.clan','.clan lowkey']}); }
 if(s==='log'){ const rows=g.log.slice(-10).reverse();
   const scrub=v=>String(v||'').replace(/\d{5,}@[a-z.]+/gi,'Operative').replace(/\d{10,}/g,'…').slice(0,80);
   return R(`📜 *${g.name} syndicate log*\n`+(rows.length?rows.map(e=>`│ ${scrub(e.type)} — ${scrub(e.note)} by ${nameOf(ctx,e.by)}`).join('\n'):'│ empty — deposit, raid, promote to write history.'),{buttons:['.clan']}); }
 return dossier(ctx,g);
},{aliases:['syndicate'],usage:'.clan [vault|deposit|withdraw|share|promote|demote|ranks|roster|upgrade|raid|shield|safehouse|lowkey|heat|close|open|invite|log]'});

// Scene-delta-door: sealed/open is a place with consequences, not a
// panel line — headline scene, durability, lockdown/unlocked
// consequences enumerated, exact clock, exact exit/retreat door.
const bunkerStatus=(ctx,g,extra='')=>{
 const slots=bunkerSlots(g), max=blastMax(g);
 const guests=g.bunker.guests, sealed=guests.length>0;
 const blast=g.bunker.blast, missing=max-blast, cost=missing*500000;
 const names=guests.map(x=>nameOf(ctx,x.jid)).join(', ');
 const scene=sealed
  ? `🔒 The titanium doors are shut on ${names} inside the ${g.name} fortress — a raider outside meets the doors before the guest.`
  : `🔓 The hatch stands open and nobody is sheltered inside — the ${g.name} fortress is unlocked, and an ally caught in the open takes a raid or rob at full price.`;
 const durability=blast>0
  ? `🧱 Durability — Blast Defenses: ${blast}/${max} charges: each hit on a guest burns one charge and cuts the loot 75%; once charges are spent, doors alone cut only 25%.`
  : `🧱 Durability — Blast Defenses: 0/${max}: charges spent, so the doors alone cut loot only 25% until repaired.`;
 const repairLine=missing
  ? `🛠️ Repair ${missing} charge(s) for ${fmt(cost)} from treasury (have ${fmt(g.treasury)}${g.treasury<cost?`, short ${fmt(cost-g.treasury)} — \`.clan deposit ${Math.ceil((cost-g.treasury)/1000)}k\``:''}): \`.bunker repair\`.`
  : `🛠️ Blast doors at full strength — nothing to repair.`;
 const consequences=sealed
  ? [`🔒 Lockdown, while sealed:`,
     `│ ⚔️ Guest raid/rob/clash loot cut ${blast>0?'75% per hit while a charge burns':'25% doors-only — charges spent'} · slot held until the clock ends or the host ejects`,
     `│ 🚪 Leaving costs nothing and needs nobody's permission — the exit door is always live`]
  : [`🔓 Unlocked, while open:`,
     `│ 🚪 Pull-in door open to ${slots-guests.length} allied guest(s) · repair/eject answer to host officers (Lieutenant+)`,
     `│ ⚠️ Exposure: no guest cover exists until someone is inside — cover starts the moment the doors shut`];
 const doorLine=sealed
  ? `▶ Exact exit door: \`.exit bunker\` (free, any time) · extend the clock \`.bunker extend\` (+${BUNKER_HOURS}h) · eject \`.bunker eject @guest\``
  : `▶ Retreat door: \`.bunker @ally\` pulls an ally behind the doors for ${BUNKER_HOURS}h (Lieutenant+) — then the hatch seals.`;
 const rows=[...new Map([
  ...(missing?[['.bunker repair',{id:'.bunker repair',title:'🛠️ Repair blast doors',description:`${missing} charge(s) · ${fmt(cost)} treasury`}]]:[]),
  ...(sealed?[['.bunker extend',{id:'.bunker extend',title:'⏳ Extend shelter',description:`+${BUNKER_HOURS}h on the guest clock`}],
              ['.exit bunker',{id:'.exit bunker',title:'🚪 Exit bunker',description:'Leave free — cover ends outside'}]]:[]),
  ['.clan',{id:'.clan',title:'🏰 Syndicate',description:'Fortress, vault, roster'}],
  ['.clan upgrade fortress',{id:'.clan upgrade fortress',title:'⬆️ Upgrade fortress',description:'More slots and blast charges'}],
  ['.protection',{id:'.protection',title:'🛡️ Protection',description:'Every layer, priced per threat'}],
 ].map(r=>[r[0],r[1]])).values()];
 const buttons=sealed
  ? (missing?['.bunker repair','.bunker extend','.exit bunker']:['.bunker extend','.exit bunker','.clan'])
  : (missing?['.bunker repair','.clan','.clan upgrade fortress']:['.clan','.clan upgrade fortress','.protection']);
 return R([sealed?`🛡️🚪 *ALLIED BUNKER — SEALED* 🔒`:`🛡️🚪 *ALLIED BUNKER — HATCH OPEN* 🔓`,
  scene,
  `🏰 Host Bunker: ${nameOf(ctx,g.leader)} (${blast}/${max} Blast Defenses) · Tier-${g.fortressTier} Fortress · ${g.name}`,
  `👤 Guest Slot: ${guests.length}/${slots} Occupied (${guests.length+1}/${slots+1} total occupants incl. host)`,
  ...(sealed?guests.map(x=>`│ 🕶️ ${nameOf(ctx,x.jid)} — sheltered, ${leftText(x.until)} left on the clock · leaves free: \`.exit bunker\``)
            :['│ 🚪 No allied guests sheltered yet — the slots wait empty.']),
  durability, repairLine, ...consequences, doorLine+extra].join('\n'),
  {buttons,exactButtons:true,mentions:guests.map(x=>x.jid),
   list:{title:'🚪 Bunker doors',sections:[{title:'Select — applied at once',rows}]}}); };
cmd('bunker','group','Allied bunker: pull ally behind blast doors (.bunker @ally · .exit bunker · .bunker repair|extend|eject @guest)',ctx=>{
 const db=ctx.peace.db; const args=ctx.args.map(a=>String(a).toLowerCase());
 // .exit bunker (screenshot shape) arrives via the exit alias.
 if(ctx.cmd==='exit'&&!(args.length===1&&args[0]==='bunker'))
   return R(`🚪 Unknown exit door “${ctx.args.join(' ').slice(0,40)}” — nothing changed. Leave a bunker with \`.exit bunker\`.`,{buttons:['.exit bunker','.bunker']});
 if(args[0]==='exit'&&args.length>1)
   return R('🚪 Extra words — nothing changed. Usage: `.exit bunker`',{buttons:['.exit bunker','.bunker']});
 if(ctx.cmd==='exit'||args[0]==='exit'){
   const sh=shelterOf(db,ctx.from);
   if(!sh) return R('🚪 You are not inside any allied bunker — nothing to exit. Hosts pull allies in with `.bunker @ally`.',{buttons:['.bunker','.clan']});
   sh.host.bunker.guests=sh.host.bunker.guests.filter(x=>x.jid!==ctx.from);
   log(sh.host,'bunker-exit',ctx.from,ctx.u.name);
   const left=sh.host.bunker.guests.length;
   return R(`🚪 *${ctx.u.name} left the ${sh.host.name} bunker and stepped outside* — the hatch swung shut behind you${left?` on ${left} guest(s) still sealed inside`:' and the bunker stands open, nobody sheltered'}. Guest Slot: ${left}/${bunkerSlots(sh.host)} occupied.\n⚠️ Outside again: raid/rob protection ended — your pocket is exposed at full price. Bank what you cannot afford to lose (\`.deposit all\`), or get pulled back behind the doors.`,
    {buttons:['.deposit all','.bunker','.wallet'],exactButtons:true,
     list:{title:'🚪 Outside doors',sections:[{title:'Select — applied at once',rows:[
      {id:'.deposit all',title:'🏦 Deposit all',description:'Bank pocket cash — safe from robbers'},
      {id:'.bunker',title:'🚪 Bunker',description:'Sealed or open, and who is inside'},
      {id:'.wallet',title:'💰 Wallet',description:'What the street can reach'},
      {id:'.protection',title:'🛡️ Protection',description:'Every layer, priced per threat'}]}]}}); }
 let g=mineOf(ctx);
 if(!g){ const sh=shelterOf(db,ctx.from);
   if(sh) return bunkerStatus(ctx,sh.host,`\n🕶️ You are sheltered here — leave any time: \`.exit bunker\``);
   return R('🚪 No syndicate fortress yet — your gang IS your bunker. Found one: `.gang create <name>`, then `.bunker @ally` pulls allies behind your blast doors.',{buttons:['.gang list','.gang create Syndicate']}); }
 const sub=args[0]||'';
 if(sub&&!['status','info','extend','repair','eject'].includes(sub)&&!ctx.mentions.length)
   return R(`🚪 Unknown bunker door “${String(ctx.args[0]).slice(0,40)}” — nothing changed. Doors: \`.bunker @ally\` · repair · extend · eject @guest · \`.exit bunker\``,{buttons:['.bunker','.clan']});
 if((sub==='status'||sub==='info')&&args.length>1)
   return R('🚪 Extra words — nothing changed. Usage: `.bunker`',{buttons:['.bunker','.clan']});
 if(['extend','repair'].includes(sub)&&args.length>1)
   return R(`🚪 Extra “${ctx.args.slice(1).join(' ').slice(0,40)}” — nothing ${sub==='repair'?'repaired':'extended'}. Usage: \`.bunker ${sub}\``,{buttons:['.bunker','.clan']});
 if(sub==='eject'&&(words(ctx.args.slice(1)).length||ctx.mentions.length>1))
   return R('🚪 Usage: `.bunker eject @guest` — one guest. Nobody ejected.',{buttons:['.bunker']});
 if(!sub||sub==='status'||sub==='info') return bunkerStatus(ctx,g);
 const myRank=rankOf(g,ctx.from);
 if(sub==='extend'){
   const sh=shelterOf(db,ctx.from);
   const targets=sh&&sh.host.id===g.id?[sh.guest]:g.bunker.guests;
   if(!targets.length) return R('🚪 No guests sheltered to extend. Pull an ally: `.bunker @ally`',{buttons:['.bunker','.clan']});
   for(const t of targets) t.until=Math.max(liveUntil(t.until)||0,Date.now())+BUNKER_HOURS*3600e3;
   log(g,'bunker-extend',ctx.from,targets.length+' guest(s)');
   return R(`🚪 *Bunker stay extended +${BUNKER_HOURS} hours* for ${targets.map(t=>`${nameOf(ctx,t.jid)} (${leftText(t.until)} left)`).join(', ')} — blast doors stay sealed, lockdown consequences unchanged. Exit stays free: \`.exit bunker\`.`,{buttons:['.bunker','.exit bunker'],mentions:targets.map(t=>t.jid)}); }
 if(rankIdx(myRank.id)>2) return R('🚪 Bunker host actions need Lieutenant rank or above. Your rank: '+myRank.label+'. Guests always leave free: `.exit bunker`',{buttons:['.bunker','.clan ranks']});
 if(sub==='repair'){
   const max=blastMax(g), missing=max-g.bunker.blast;
   if(!missing) return R(`🛡️ Blast Defenses already full (${max}/${max}) — titanium doors at maximum.`,{buttons:['.bunker','.clan']});
   const cost=missing*500000;
   if(g.treasury<cost) return R(`🛡️ Repairing ${missing} blast charge(s) costs ${fmt(cost)} treasury (have ${fmt(g.treasury)}, short ${fmt(cost-g.treasury)}) — until then the doors ${g.bunker.blast>0?`hold ${g.bunker.blast} charge(s)`:'are spent and cut loot only 25% doors-only'}. Deposit the shortfall: .clan deposit ${Math.ceil((cost-g.treasury)/1000)}k`,{buttons:[`.clan deposit ${Math.ceil((cost-g.treasury)/1000)}k`,'.bunker'],exactButtons:true});
   g.treasury-=cost; syncTreasury(g);
   treasuryIn(ctx.peace.db,cost,{kind:'sink',from:'treasury:clan',detail:'bunker repair'});
   g.bunker.blast=max; log(g,'bunker-repair',ctx.from,missing+' charge(s)');
   return R(`🛡️ *Blast Defenses repaired to ${max}/${max}* — paid ${fmt(cost)} from treasury. Guests sheltered: ${g.bunker.guests.length}/${bunkerSlots(g)}.`,{buttons:['.bunker','.clan']}); }
 if(sub==='eject'){
   const target=ctx.mentions[0];
   if(!target||!g.bunker.guests.some(x=>x.jid===target)) return R('🚪 Usage: `.bunker eject @guest` — opens the blast doors and puts that guest outside.',{buttons:['.bunker']});
   g.bunker.guests=g.bunker.guests.filter(x=>x.jid!==target); log(g,'bunker-eject',ctx.from,nameOf(ctx,target));
   return R(`🚪 *${nameOf(ctx,target)} ejected* — the hatch opened and put them outside the ${g.name} bunker${g.bunker.guests.length?`, sealing again on ${g.bunker.guests.length} guest(s) inside`:'; nobody is sheltered now, the bunker stands open'}. Guest Slot: ${g.bunker.guests.length}/${bunkerSlots(g)}. Their raid/rob cover ended at the door — pocket exposed at full price.`,{buttons:['.bunker','.clan'],mentions:[target]}); }
 // .bunker @ally — host pulls ally inside (screenshot shape)
 if(words(ctx.args).length||ctx.mentions.length>1)
   return R('🚪 Usage: `.bunker @ally` — one ally, nothing else. Nobody pulled inside.',{buttons:['.bunker','.clan']});
 const target=ctx.mentions[0];
 if(!target) return bunkerStatus(ctx,g,'\n▶ Mention an ally to pull them inside: `.bunker @ally`');
 if(isPeace(ctx,target)) return peaceRefusal('shelter in a bunker');
 if(target===ctx.from) return R('🚪 You cannot pull yourself inside — you ARE the host. Mention an ally: `.bunker @ally`',{buttons:['.bunker','.clan']});
 if(g.members.includes(target)) return R(`🚪 ${nameOf(ctx,target)} is already inside the fortress — syndicate members shelter by default. Bunker slots are for allied guests.`,{buttons:['.bunker','.clan roster'],mentions:[target]});
 const existing=shelterOf(db,target);
 if(existing) return R(`🚪 ${nameOf(ctx,target)} is already sheltered in the ${existing.host.name} bunker — one bunker at a time. They leave free with \`.exit bunker\`.`,{buttons:['.bunker'],mentions:[target]});
 const slots=bunkerSlots(g);
 if(g.bunker.guests.length>=slots) return R(`🚪 *Bunker guest slots full* (${g.bunker.guests.length}/${slots}) — Tier-${g.fortressTier} fortress holds ${slots} allied guest(s). Upgrade fortress for +slots: \`.clan upgrade fortress\`, or eject a guest: \`.bunker eject @guest\``,{buttons:['.clan upgrade fortress','.bunker'],mentions:[target]});
 if(!operative(ctx,target)) return noAccount('sheltered');
 g.bunker.guests.push({jid:target,by:ctx.from,at:Date.now(),until:Date.now()+BUNKER_HOURS*3600e3});
 log(g,'bunker-guest',ctx.from,nameOf(ctx,target));
 return R([`🛡️🚪 *ALLIED BUNKER SHIELD ACTIVATED!* 🔒`,'',
  `@${nameOf(ctx,ctx.from)} opened their titanium blast doors, pulled @${nameOf(ctx,target)} inside their ${g.name} Fallout Bunker, and the hatch SEALED behind them — a raider now meets the doors first.`,'',
  `• 🏰 Host Bunker: @${nameOf(ctx,g.leader)} (${g.bunker.blast}/${blastMax(g)} Blast Defenses)`,
  `• 👤 Guest Slot: ${g.bunker.guests.length}/${slots} Occupied (${g.bunker.guests.length+1}/${slots+1} total occupants incl. host)`,
  `• 🔒 Lockdown: raid/rob/clash loot on the guest cut ${g.bunker.blast>0?'75% per hit while a blast charge burns':'25% doors-only — charges spent, repair restores 75%'} · slot held for the clock or until ejected`,
  `• ⏳ Shelter: ${BUNKER_HOURS}h on the clock (extend: \`.bunker extend\`)`,
  `• 🚪 Exact exit door: @${nameOf(ctx,target)} can leave free anytime with \`.exit bunker\` — cover ends outside`].join('\n'),
  {buttons:['.exit bunker','.bunker','.bunker extend'],exactButtons:true,mentions:[target,ctx.from],
   list:{title:'🚪 Bunker doors',sections:[{title:'Select — applied at once',rows:[
    {id:'.exit bunker',title:'🚪 Exit bunker',description:'Leave free — cover ends outside'},
    {id:'.bunker',title:'🚪 Bunker',description:'Sealed scene, clock, durability'},
    {id:'.bunker extend',title:'⏳ Extend shelter',description:`+${BUNKER_HOURS}h on the guest clock`},
    {id:'.protection',title:'🛡️ Protection',description:'Every layer, priced per threat'}]}]}});
},{aliases:['exit'],usage:'.bunker [@ally|repair|extend|eject @guest] · .exit bunker'});


cmd('lawyer','economy','Lawyer: burn personal + syndicate heat/bounty for a fee (.lawyer)',ctx=>{
 const g=mineOf(ctx);
 // Never write an empty jianghu {} — it poisoned ensureJ/market.
 const j=(ctx.u.jianghu&&typeof ctx.u.jianghu==='object')?ctx.u.jianghu:{};
 const heat=g?intOf(g.heat,0,100):0, bounty=intOf(j.bounty), chaos=intOf(j.chaos), pHeat=intOf(ctx.u.heat,0,100);
 if(!heat&&!bounty&&!chaos&&!pHeat) return R('⚖️ *Lawyer on retainer.* No heat, bounty or chaos on your name — nothing to bury. Raid/heist first, then call me.',{buttons:['.clan heat','.heist lagos']});
 const cost=250000+heat*10000+pHeat*10000+bounty*50000;
 if(ctx.u.wallet+ctx.u.bank<cost) return R(`⚖️ Lawyer wants ${fmt(cost)} (heat ${heat}, personal ${pHeat}, bounty ${bounty}). Pocket ${fmt(ctx.u.wallet)} + bank ${fmt(ctx.u.bank)} — .work · .daily · ask Boss .clan share`);
 ctx.u.wallet=intOf(ctx.u.wallet); ctx.u.bank=intOf(ctx.u.bank);
 const pull=Math.max(0,cost-ctx.u.wallet); ctx.u.bank-=pull; ctx.u.wallet+=pull-cost;
 treasuryIn(ctx.peace.db,cost,{kind:'sink',from:ctx.from,detail:'lawyer fee'});
 if(g)g.heat=Math.max(0,heat-20);
 if(ctx.u.jianghu&&typeof ctx.u.jianghu==='object'){ ctx.u.jianghu.bounty=0; ctx.u.jianghu.chaos=Math.max(0,chaos-2); }
 ctx.u.heat=Math.max(0,pHeat-25); ctx.u.lawyer=true; ctx.u.lawyerUntil=Date.now()+7*864e5;
 return R(`⚖️ *Lawyer handled it.* Paid ${fmt(cost)} — syndicate heat ${g?g.heat+'/100':'—'}, personal heat ${ctx.u.heat}/100, bounty cleared, chaos ${Math.max(0,chaos-2)}. Retainer 7d: intercept −10%, trial evidence −25%. Paperwork says you were never there.`,{buttons:['.clan heat','.wallet']});
},{usage:'.lawyer'});
export const SYNDICATE_COMMANDS=C;
