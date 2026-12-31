// Buttons EVERYWHERE needed (owner law, live .help had none):
// one egress decorator for every command reply. Explicit buttons /
// choices are preserved and merged; concrete next commands mentioned
// in the reply text, game moves, toggles, pagination, confirm pairs
// and category doors are inferred centrally so no command module can
// forget buttons again. Placeholders (<id>, @user, [bet]) never
// become buttons. Moderation/AI/action-only replies stay clean.
const B=(label,id)=>({label,id});
const LABEL={menu:'🥷 Menu',house:'🏠 House',channel:'📡 Channel',daily:'🎁 Daily',
 shop:'🛒 Shop',wallet:'💰 Wallet',profile:'👤 Profile',nextmove:'🧭 Next move',
 today:'📅 Today',world:'🌍 World',raid:'⚔️ Raid',topgames:'🏆 Top games',
 wordle:'🟩 Wordle',trivia:'❓ Trivia',careers:'💼 Careers',clockin:'▶ Clock in',
 paycheck:'💸 Paycheck',myaccounts:'🛂 My accounts',realm:'🌐 Realm',
 worldpulse:'💓 World pulse',pulse:'💓 Pulse',schedule:'📅 Schedule',
 airing:'📺 Airing',groupinfo:'👥 Group info',settings:'⚙️ Settings',
 gcsettings:'⚙️ Group settings',inventory:'🎒 Inventory',leaderboard:'🏆 Richest',
 help:'🥷 Help',ping:'🏓 Ping',register:'✅ Register'};
const lab=id=>{const c=id.slice(1).split(/\s+/)[0];
 return LABEL[c]&&!id.includes(' ')?LABEL[c]:id.slice(0,40)};
// Category doors: where a user naturally goes next from this reply.
const DOORS={
 economy:['.daily','.shop','.wallet','.profile'],
 jianghu:['.nextmove','.today','.world','.raid'],
 games:['.topgames','.wordle','.trivia','.menu games'],
 arcade:['.slots 10000','.daily','.wallet','.leaderboard'],
 fun:['.truth','.dare','.wyr','.joke'],
 anime:['.airing','.schedule','.topanime','.menu anime'],
 reactions:['.hug','.kiss','.pat','.menu reactions'],
 downloaders:['.menu downloaders','.house','.menu'],
 makers:['.menu makers','.house','.menu'],
 search:['.menu search','.house','.menu'],
 tools:['.menu tools','.house','.menu'],
 group:['.groupinfo','.gcsettings','.worldpulse status','.menu group'],
 owner:['.pulse','.menu','.house','.channel'],
 ai:['.menu ai','.house','.menu'],
 coding:['.menu coding','.house','.menu'],
 islamic:['.ayat','.hadith','.menu islamic'],
};
// Per-command move/choice sets (concrete, tappable, no placeholders).
const MOVES={
 rps:['.rps rock','.rps paper','.rps scissors'],
 ttt:[1,2,3,4,5,6,7,8,9].map(n=>`.ttt ${n}`),
 connect4:[1,2,3,4,5,6,7].map(n=>`.connect4 ${n}`),
 guess:['.guess 25','.guess 50','.guess 75','.guess 10','.guess 90'],
 wyr:['.wyrvote 1','.wyrvote 2','.wyr'],
 truth:['.truth','.dare','.wyr'], dare:['.dare','.truth','.wyr'],
 dice:['.dice','.coinflip','.slots 10000'], coinflip:['.coinflip','.dice'],
 shop:['.shop weapons','.shop defence','.shop tools','.shop land','.inventory','.wallet'],
 careers:['.careers 1','.careers 3','.careers 6','.clockin','.paycheck'],
 career:['.clockin','.paycheck','.careers','.activeworks'],
 clockin:['.paycheck','.careers','.activeworks','.club'],
 paycheck:['.deposit all','.club','.shop','.clockin'],
 realm:['.realm info','.myaccounts','.bring','.menu jianghu'],
 myaccounts:['.realm info','.bring','.importaccount','.menu'],
 importaccount:['.myaccounts','.realm info','.bring'],
 bring:['.myaccounts','.realm info','.importaccount'],
 importpolicy:['.realm info','.myaccounts','.importaccount'],
 worldpulse:['.worldpulse on','.worldpulse off','.worldpulse quiet 23-6','.worldpulse status'],
 pulse:['.worldpulse status','.menu','.house'],
 airing:['.schedule','.topanime','.menu anime'],
 schedule:['.airing','.topanime','.menu anime'],
 squidgame:['.squidjoin','.menu games','.topgames'],
 squidjoin:['.squidgame','.menu games'],
 chanauto:['.chanstats','.chansched','.channel'],
 chanstats:['.chanauto','.chanpost','.channel'],
 wallet:['.daily','.deposit all','.withdraw all','.shop'],
 daily:['.wallet','.shop','.weekly','.work'],
 register:['.daily','.shop','.help','.profile'],
 ping:['.menu','.house','.channel'],
 house:['.menu','.channel'],
 channel:['.house','.menu','.channel'],
 nextmove:['.today','.world','.raid','.menu jianghu'],
 today:['.nextmove','.world','.raid'],
 world:['.nextmove','.raid','.today'],
 raid:['.raid attack','.world','.nextmove'],
 topgames:['.wordle','.trivia','.scramble','.maths'],
 wordle:['.riddle','.trivia','.topgames'],
 riddle:['.wordle','.trivia','.topgames'],
 emojiguess:['.wordle','.riddle','.topgames'],
 hotpotato:['.topgames','.scramble','.trivia'],
 scramble:['.maths','.trivia','.topgames'],
 maths:['.scramble','.trivia','.topgames'],
 trivia:['.scramble','.maths','.topgames'],
 hangman:['.scramble','.wordle','.topgames'],
};
const TOGGLE=/^(anti\w+|welcome|goodbye|chatbotpm|autoai|autosticker|autoreply|onlyadmin|bangroup|deletelinks|antilinkkick|grouplock|groupunlock|groupunmute|autoview|autolike|autoread|stealth|alwaysonline|autotyping|autorecording|autoseen|autoreact|multiprefix|autobio|gcpresence|gcevents|startmessage|antigm|antifake|amute|chatbot|autostatus|antivv|antionce|antibad|worldpulse|mode|anticall)$/;
// Concrete commands mentioned in text: ".cmd arg arg" where args are
// plain tokens; stop before placeholders/punctuation. Alternatives
// ".cmd on|off|status" expand to one button each.
function mentioned(text,known){
 const out=[];
 for(const m of String(text).matchAll(/\.([a-z][a-z0-9_]*)\b([^\n]*)/gi)){
  const name=m[1].toLowerCase(); if(!known.has(name))continue;
  const rest=m[2]||'';
  const alt=rest.match(/^\s+([a-z0-9_-]+(?:\|[a-z0-9_-]+)+)/i);
  if(alt){for(const a of alt[1].split('|').slice(0,6))out.push(`.${name} ${a}`);continue}
  const args=[];
  for(const tok of rest.trim().split(/\s+/).slice(0,3)){
   if(!/^[a-z0-9][a-z0-9_-]*$/i.test(tok))break;
   if(['the','a','an','to','for','in','on','is','or','and'].includes(tok.toLowerCase())&&args.length===0)break;
   args.push(tok);
   if(/^\d+$/.test(tok))break; // page/amount ends the command
  }
  // A following placeholder means the bare command is incomplete.
  const after=rest.trim().split(/\s+/)[args.length]||'';
  if(!args.length&&/^[<[@]/.test(after))continue;
  out.push('.'+name+(args.length?' '+args.join(' '):''));
 }
 return out;
}
export function decorateReply(reply,{cmd='',category='',known=new Set(),arg=''}={}){
 if(!reply||typeof reply!=='object'||!reply.text)return reply;
 const acts=[reply.action,...(reply.actions||[])].filter(Boolean);
 if(acts.some(a=>['deleteCurrent','participants'].includes(a.type)))return reply;
 if(reply.noButtons)return reply;
 const text=String(reply.text);
 if(/^(🤖|🛟)/.test(text))return reply; // AI/support
 const seen=new Set(),btns=[];
 const name0=String(cmd).toLowerCase();
 const add=b=>{const id=typeof b==='string'?b:b?.id;
  if(!id||seen.has(id)||btns.length>=10)return;
  if(id==='.'+name0&&!['fun','games','reactions','arcade'].includes(category))return; // no self button
  if(/[<>[\]@|]/.test(id))return;
  seen.add(id);btns.push(b)}; // preserve explicit shape (string|{label,id})
 (reply.buttons||[]).forEach(add);
 (reply.choices||[]).forEach(c=>add(B(c.label,c.cmd)));
 const name=String(cmd).toLowerCase();
 // Game moves / per-command sets first (the actual next action).
 (MOVES[name]||[]).forEach(add);
 // Pagination: "page 2/5" or a paged command invoked with a number.
 const page=text.match(/page\s+(\d+)\s*(?:\/|of)\s*(\d+)/i);
 if(page&&name){const cur=+page[1],tot=+page[2];
  if(cur<tot)add(B(`➡ Page ${cur+1}`,`.${name} ${cur+1}`));
  if(cur>1)add(B(`⬅ Page ${cur-1}`,`.${name} ${cur-1}`));}
 else if(name&&/^\d+$/.test(String(arg).trim())&&['airing','seasonal','careers','topanime','menu'].includes(name)){
  const cur=+arg;add(B(`➡ Page ${cur+1}`,`.${name} ${cur+1}`));
  if(cur>1)add(B(`⬅ Page ${cur-1}`,`.${name} ${cur-1}`));}
 // Confirm / accept-decline pairs mentioned in text.
 if(new RegExp(`\\.${name} accept\\b`).test(text))add(B('✅ Accept',`.${name} accept`));
 if(new RegExp(`\\.${name} decline\\b`).test(text))add(B('❌ Decline',`.${name} decline`));
 if(new RegExp(`\\.${name} confirm\\b`).test(text))add(B('✅ Confirm',`.${name} confirm`));
 // Toggles get on/off/status.
 if(TOGGLE.test(name)){add(B('✅ On',`.${name} on`));add(B('🔇 Off',`.${name} off`));
  add(B('📊 Status',`.${name} status`));}
 // Concrete next commands the reply itself suggests.
 if(text.length<4000)mentioned(text,known).filter(id=>id!=='.'+name||MOVES[name]).forEach(add);
 // Repeat-this-command for fun/game/reaction one-shots.
 if(['fun','games','reactions','arcade'].includes(category)&&known.has(name)
    &&!/usage:/i.test(text))add(B(`🔁 .${name}`,`.${name}`));
 // Category doors fill remaining slots (max ~6 total inferred feel).
 for(const d of DOORS[category]||['.menu','.house'])add(d);
 if(!btns.length)return reply;
 // Interactive footer already carries the signature; don't duplicate.
 reply.text=text.replace(/\n*✦ Think Creativity · Think Peace ✦\s*$/,'');
 if(reply.media?.caption)reply.media.caption=reply.text;
 reply.buttons=btns.slice(0,10);
 if(!reply.choices?.length)
  reply.choices=reply.buttons.slice(0,4).map(b=>typeof b==='string'?{label:lab(b),cmd:b}:{label:b.label,cmd:b.id});
 return reply;
}
