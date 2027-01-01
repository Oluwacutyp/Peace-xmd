// .outfit — AI clothes changer (mechanism mined from owner-shared
// script / Devon /outfit; clean reimplementation, house branding).
// Low-memory law: no sharp/native deps, source capped 8MB, result
// streamed bounded, global queue 2 concurrent / 8 waiting, one job
// per user, sessions bounded+expiring. Honest named failures only.
import crypto from 'node:crypto';
import { readBoundedBody, readBoundedJson } from './mediaguard.js';
const API='https://apiv1.deepfakemaker.io/api', APP_ID='ai_df', SALT='NHGNy5YFz7HeFb';
const RSA=`-----BEGIN PUBLIC KEY-----
MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDa2oPxMZe71V4dw2r8rHWt59gH
W5INRmlhepe6GUanrHykqKdlIB4kcJiu8dHC/FJeppOXVoKz82pvwZCmSUrF/1yr
rnmUDjqUefDu8myjhcbio6CnG5TtQfwN2pz3g6yHkLgp8cFfyPSWwyOCMMMsTU9s
snOjvdDb4wiZI8x3UwIDAQAB
-----END PUBLIC KEY-----`;
const HEADERS={'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/128.0.0.0 Safari/537.36',
 Accept:'application/json, text/plain, */*',Origin:'https://deepfakemaker.io',Referer:'https://deepfakemaker.io/ai-clothes-changer/'};
export const OUTFIT_ASPECTS=['1:1','16:9','9:16','4:3','3:4','auto'];
export function parseOutfit(arg=''){let s=String(arg||'').trim();let aspect='1:1';
 const m=s.match(/^(.*?)\|\s*(auto|1:1|16:9|9:16|4:3|3:4)\s*$/i);
 if(m){s=m[1].trim();aspect=m[2].toLowerCase()==='auto'?'auto':m[2];}
 return{prompt:s.slice(0,200),aspect};}
export const outfitCaption=(prompt,aspect,secs)=>
 `👕 *Outfit changed* in ${Number(secs).toFixed(1)}s\n👕 *Prompt:* ${prompt}\n📐 *Aspect:* ${aspect}\n✦ Think Creativity · Think Peace ✦`;
export function signedParams(nowSec=Math.floor(Date.now()/1000)){
 const nonce=crypto.randomUUID(),aes=crypto.randomBytes(12).toString('base64url').slice(0,16).padEnd(16,'0');
 const secret=crypto.publicEncrypt({key:RSA,padding:crypto.constants.RSA_PKCS1_PADDING},Buffer.from(aes)).toString('base64');
 const c=crypto.createCipheriv('aes-128-cbc',Buffer.from(aes),Buffer.from(aes));
 const sign=c.update([APP_ID,SALT,nowSec,nonce,secret].join(':'),'utf8','base64')+c.final('base64');
 return{app_id:APP_ID,t:String(nowSec),nonce,sign,secret_key:secret};}
export class OutfitSessions{
 constructor({now=()=>Date.now(),max=20,ttlMs=5*60e3}={}){this.now=now;this.max=max;this.ttlMs=ttlMs;this.map=new Map();}
 get size(){return this.map.size;}
 set(key,buffer){this.map.delete(key);this.map.set(key,{buffer,at:this.now()});
  while(this.map.size>this.max)this.map.delete(this.map.keys().next().value);}
 get(key){const v=this.map.get(key);if(!v)return null;
  if(this.now()-v.at>this.ttlMs){this.map.delete(key);return null;}return v.buffer;}
 take(key){const b=this.get(key);if(b)this.map.delete(key);return b;}
 has(key){return !!this.get(key);}}
export function createOutfitQueue({concurrent=2,max=8}={}){
 let active=0;const waiting=[],users=new Set();
 const pump=()=>{while(active<concurrent&&waiting.length){const j=waiting.shift();active++;
  j.fn().then(j.res,j.rej).finally(()=>{active--;users.delete(j.user);pump();});}};
 return{run(user,fn){if(users.has(user))return Promise.reject(new Error('already running — wait for your outfit'));
  if(active+waiting.length>=max)return Promise.reject(new Error('busy — outfit queue full, try again shortly'));
  users.add(user);return new Promise((res,rej)=>{waiting.push({user,fn,res,rej});pump();});},
  stats:()=>({active,waiting:waiting.length})};}
const sniff=b=>!b||b.length<12?null:b[0]===0x89&&b[1]===0x50?'image/png':
 b[0]===0xff&&b[1]===0xd8?'image/jpeg':
 b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WEBP'?'image/webp':null;
async function fetchRetry(fetchImpl,url,opts,label,sleep){
 let last;for(let i=0;i<3;i++){try{return await fetchImpl(url,{...opts,signal:AbortSignal.timeout(30000)});}
  catch(e){last=e;await sleep(800*(i+1));}}
 throw new Error(`${label} failed: ${last?.name==='TimeoutError'?'timeout':last?.message||'network'}`);}
export async function changeOutfit({buffer,prompt,aspect='1:1',fetchImpl=fetch,
 sleep=ms=>new Promise(r=>setTimeout(r,ms)),onStage=()=>{}}){
 const mime=sniff(buffer);if(!mime)throw new Error('that photo is not a readable image — send JPG/PNG/WebP');
 if(buffer.length>8*1024*1024)throw new Error('photo too large (max 8MB) — send a smaller one');
 const t0=Date.now();onStage('upload');
 const ext=mime.split('/')[1].replace('jpeg','jpg');
 const hash=crypto.createHash('sha256').update(buffer).digest('hex');
 const signRes=await fetchRetry(fetchImpl,`${API}/user/v2/upload-sign?${new URLSearchParams(signedParams())}`,
  {method:'POST',headers:{...HEADERS,'Content-Type':'application/json'},
   body:JSON.stringify({filename:`outfit_${Date.now()}.${ext}`,hash})},'upload sign',sleep);
 const sign=await readBoundedJson(signRes,256*1024).catch(()=>({}));
 if(sign.code!==200||!sign.data?.url)throw new Error(`upload sign refused (${sign.msg||signRes.status})`);
 const putUrl=sign.data.url;let putCT=mime;
 try{putCT=new URL(putUrl).searchParams.get('Content-Type')||mime;}catch{}
 const put=await fetchRetry(fetchImpl,putUrl,{method:'PUT',headers:{'Content-Type':putCT},body:buffer},'photo upload',sleep);
 if(put.status!==200)throw new Error(`photo upload failed (${put.status})`);
 const uploaded=putUrl.split('?')[0].replace(/mrpa-chatpdf\.oss-[a-z0-9-]+\.aliyuncs\.com/i,'cdn.deepfakemaker.io');
 onStage('create');
 const userId=crypto.createHash('sha256').update(crypto.randomBytes(16)).digest('hex');
 const createRes=await fetchRetry(fetchImpl,`${API}/vmodel/v1/free/qimage/task?${new URLSearchParams(signedParams())}`,
  {method:'POST',headers:{...HEADERS,'Content-Type':'application/json'},
   body:JSON.stringify({image:uploaded,prompt,user_id:userId,aspect_ratio:aspect})},'create task',sleep);
 const created=await readBoundedJson(createRes,256*1024).catch(()=>({}));
 const taskId=created.data?.task_id||created.data?.taskId||created.data?.id;
 if(!taskId)throw new Error(`generator refused (${typeof created.msg==='string'?created.msg:created.msg?.en||createRes.status})`);
 onStage('poll');
 for(let i=0;i<60;i++){await sleep(1500);
  const qs=new URLSearchParams({task_id:String(taskId),user_id:userId,...signedParams()});
  let data;try{const r=await fetchRetry(fetchImpl,`${API}/vmodel/v1/free/qimage/task?${qs}`,
   {headers:HEADERS},'poll',sleep);data=await readBoundedJson(r,256*1024);}catch{continue;}
  const d=data.data||{};const url=d.generate_url||d.result_url||d.face_swap_url||d.image_url||
   (Array.isArray(d.output)?d.output[0]:d.output)||(Array.isArray(d.url)?d.url[0]:d.url);
  if(url)return{resultUrl:url,elapsedMs:Date.now()-t0};
  if(![200,20000,20011].includes(data.code))
   throw new Error(`generation failed (${typeof data.msg==='string'?data.msg:data.msg?.en||data.code})`);}
 throw new Error('generation timed out after 90s — tap Retry');}
export async function downloadOutfitResult(url,fetchImpl=fetch){
 if(!/^https:\/\//i.test(url))throw new Error('result URL not https');
 const res=await fetchImpl(url,{headers:{'User-Agent':HEADERS['User-Agent']},signal:AbortSignal.timeout(30000)});
 if(!res.ok)throw new Error(`result download ${res.status}`);
 const buffer=await readBoundedBody(res,8*1024*1024).catch(e=>
  {throw new Error(e.message==='too-large'?'result image too large':'result download failed');});
 const mimetype=sniff(buffer);if(!mimetype||buffer.length<1000)throw new Error('result was not an image');
 return{buffer,mimetype};}
export const OUTFIT_COMMANDS=[{name:'outfit',category:'ai',
 desc:'AI clothes changer — reply to a photo: .outfit red hoodie | 9:16',
 usage:'.outfit <clothes> [| aspect] (reply to photo)',aliases:['clothes','changeoutfit'],
 run:ctx=>{const{prompt,aspect}=parseOutfit(ctx.arg);
  if((ctx.args[0]||'').toLowerCase()==='cancel')
   return{text:'👕 Outfit session cancelled.',buttons:[{label:'🥷 Menu',id:'.menu'}],exactButtons:true,
    action:{type:'outfitCancel'}};
  return{text:'',buttons:[],action:{type:'outfit',prompt,aspect}};}}];
