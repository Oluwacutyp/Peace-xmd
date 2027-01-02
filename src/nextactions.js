// Buttons EVERYWHERE needed (owner law, live .help had none):
// one egress decorator for every command reply. Explicit buttons /
// choices are preserved and merged; concrete next commands mentioned
// in the reply text, game moves, toggles, pagination, confirm pairs
// and category doors are inferred centrally so no command module can
// forget buttons again. Placeholders (<id>, @user, [bet]) never
// become buttons. Moderation/AI/action-only replies stay clean.
const B=(label,id)=>({label,id});
// Button label law (owner 2026-12-31): a button shows its MEANING,
// never the raw command. Payload id stays the command; label is
// human. Exact-id map first, then arg-aware patterns, then a
// title-cased command name — a leading '.' label is a bug.
const LABEL={menu:'🥷 Menu',house:'🏠 House',channel:'📡 Channel',daily:'🎁 Daily reward',
 shop:'🛒 Shop',wallet:'💰 Wallet',profile:'👤 Profile',nextmove:'🧭 Best next move',
 today:"📅 Today's moves",world:'🌍 Living world',raid:'⚔️ Raid boss',topgames:'🏆 Top games',
 wordle:'🟩 Wordle',trivia:'❓ Trivia',careers:'💼 Careers',clockin:'▶ Clock in',
 paycheck:'💸 Paycheck',myaccounts:'🛂 My accounts',realm:'🌐 Realm',
 worldpulse:'💓 World pulse',pulse:'💓 Pulse',schedule:'📅 Schedule',
 airing:'📺 Airing now',groupinfo:'👥 Group info',settings:'⚙️ Settings',
 gcsettings:'⚙️ Group settings',inventory:'🎒 Inventory',leaderboard:'🏆 Richest',
 help:'🥷 Help',ping:'🏓 Ping',register:'✅ Register',work:'💼 Work now',
 galaxy:'🌌 Galaxy',cultivate:'🧘 Cultivate',breakthrough:'⚡ Breakthrough',
 explore:'🌿 Explore',contracts:'📋 Contracts',story:'📖 Story',sect:'🏯 Sect',
 skills:'📜 Skills',market:'📈 Market',faction:'🚩 Faction',gm:'🎲 Game master',
 weekly:'🎁 Weekly reward',club:'🍾 Club',activeworks:'💼 Active jobs',
 bring:'🎒 Bring account',importaccount:'📥 Import account',deposit:'🏦 Deposit',
 withdraw:'💸 Withdraw',hire:'🪖 Hire units',trainall:'🎖️ Train all',hq:'🏰 HQ',
 forbes:'👑 Forbes list',quicktrade:'⚡ Quick trade',land:'🏝️ Land market',
 cars:'🏎️ Luxury cars',garage:'🚗 My garage',season:'🗺️ Season map',lore:'📜 Story lore',
 heist:'💥 Heist',shards:'💎 My shards',pass:'🎟️ Galaxy Pass',shoot:'🔫 Shoot',
 truth:'🤫 Truth',dare:'🔥 Dare',wyr:'🤔 Would you rather',joke:'😂 Joke',
 hug:'🤗 Hug',kiss:'💋 Kiss',pat:'🖐️ Pat',ayat:'📿 Ayat',hadith:'📿 Hadith',
 topanime:'🏆 Top anime',scramble:'🔤 Scramble',maths:'🧮 Maths',
 hangman:'🪢 Hangman',riddle:'🧩 Riddle',emojiguess:'😀 Emoji guess',
 hotpotato:'🥔 Hot potato',dice:'🎲 Dice',coinflip:'🪙 Coin flip',
 squidgame:'🦑 Squid game',squidjoin:'🦑 Join squid',chanstats:'📊 Channel stats',
 chansched:'🗓️ Channel schedule',chanauto:'📡 Channel auto',chanpost:'📣 Post to channel',
 territory:'🏯 Territory',trial:'⚖️ Trial',auction:'🔨 Auction',arcade:'🎰 Arcade',poll:'📊 Poll',clan:'🏴‍☠️ Syndicate',gang:'⚔️ Gang',tickets:'🛟 Tickets',support:'🛟 Support',guess:'🔢 Guess',
 armoury:'🛡️ Armoury',sf:'🚀 Sci-fi arsenal',clash:'⚔️ Clash',joint:'🤝 Joint clash',
 rob:'🥷 Rob',buy:'🛒 Buy',sellall:'💰 Sell all',adminpanel:'🛠️ Admin panel',
 nuke:'☢️ Tactical nuke',nukeshield:'🛡️ Anti-nuke dome',icu:'🏥 ICU',
 federation:'🤝 Federation',community:'🌌 Community',next:'➡ Next',
 fav:'⭐ Favourites',home:'🏠 Home',undo:'↩️ Undo',access:'♿ Accessibility',
 start:'🌱 Start tour',census:'📊 Census'};
const EXACT={'.bunker':'🚪 Bunker status','.exit bunker':'🚪 Exit bunker','.bunker repair':'🛡️ Repair blast doors','.bunker extend':'⏳ Extend shelter','.deposit all':'🏦 Deposit all','.withdraw all':'💸 Withdraw all',
 '.nuke shelter':'🚪 Run to bunker','.nuke status':'☢️ Strike status',
 '.nuke salvage':'☢️ Salvage fallout','.nuke abort':'🕊️ Abort strike',
 '.nukeshield buy':'🛡️ Buy dome','.icu discharge':'🏥 Pay discharge',
 '.buy insurance':'📑 Buy insurance','.buy bunker':'🏰 Buy bunker',
 '.raid attack':'⚔️ Attack raid','.territory claim':'🏯 Claim treasury',
 '.pass claim':'🎟️ Claim pass reward','.menu galaxy':'🌌 Galaxy menu',
 '.menu economy':'💰 Economy menu','.menu games':'🎮 Games menu',
 '.menu anime':'📺 Anime menu','.menu reactions':'💞 Reactions menu',
 '.menu downloaders':'⬇️ Downloaders','.menu makers':'🎨 Makers',
 '.menu search':'🔎 Search menu','.menu tools':'🧰 Tools menu',
 '.menu group':'👥 Group menu','.menu ai':'🤖 AI menu','.menu coding':'💻 Coding menu',
 '.menu islamic':'📿 Islamic menu','.menu all':'📋 All commands','.menu me':'🥷 My menu',
 '.delivery census':'📊 Honest census','.delivery contract':'📜 Contract',
 '.shop weapons':'🔫 Weapons','.shop defence':'🛡️ Defence','.shop tools':'🧰 Tools',
 '.shop land':'🏝️ Land','.buy ammo':'🔫 Buy ammo','.buy all':'🛒 Buy all',
 '.hire all':'🪖 Hire all','.realm info':'🌐 Realm info',
 '.worldpulse status':'💓 Pulse status','.worldpulse on':'💓 Pulse on',
 '.worldpulse off':'🔇 Pulse off','.worldpulse quiet 23-6':'🌙 Quiet 23–6',
 '.worldpulse quiet off':'🌙 Clear quiet hours',
 '.mode public':'⚙️ Mode: Public','.mode self':'⚙️ Mode: Self',
 '.mode status':'⚙️ Mode status','.anticall on':'📵 Anti-call on',
 '.anticall off':'📞 Anti-call off','.anticall status':'📵 Anti-call status',
 '.presence online':'👁️ Presence: Online','.presence typing':'⌨️ Presence: Typing',
 '.presence recording':'🎙️ Presence: Recording',
 '.presence unavailable':'👁️ Presence: Unavailable',
 '.presence status':'👁️ Presence status','.pills':'📇 Business card','.sect errand':'🏯 Sect errand',
 '.charsave export':'🎒 Export character','.skills learn voidstep':'📜 Learn Void Step',
 '.slots 10000':'🎰 Slots ₦10k','.adminbadge off':'🏷️ Badge off',
 '.adminbadge on':'🏷️ Badge on','.adminbadge gold':'👑 Gold badge',
 '.adminbadge crown':'👑 Crown badge','.adminbadge royal':'⚜️ Royal badge',
 '.adminbadge status':'🏷️ Badge status','.adminbadge clear':'🧹 Clear badge',
 '.rps rock':'🪨 Rock','.rps paper':'📄 Paper','.rps scissors':'✂️ Scissors',
 '.wyrvote 1':'1️⃣ First option','.wyrvote 2':'2️⃣ Second option'};
const title=s=>s.replace(/[_-]+/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
// Compound command names segment into words (dailyquest -> Daily
// Quest, clearsession -> Clear Session): a title-cased raw name is
// still a raw label. Full-coverage DP over a command-word vocab;
// unsegmentable names keep the title form.
const WORDS=new Set(('anti auto bad word sticker pack quote maker admin badge post status react clear session daily weekly hidden system crystal shop mission hall auction house merit vault chess grade body break through absorb core higher lower faction sect beast spirit world realm guild board settlement build pill poison war native warlord quest rank tier level skill forge smith clan gang war raid boss king queen lord god demon angel dragon phoenix tiger wolf lion snake sword blade shield armour armor weapon market trade coin gold silver diamond stone herb elixir pill furnace cauldron array formation talisman rune scroll book tome manual technique art path dao heaven earth mortal immortal divine sacred secret ancient prime origin chaos void star moon sun sky sea river mountain forest desert island city town village camp tower castle palace temple shrine altar tomb grave crypt dungeon cave mine field garden farm ranch stable arena colosseum trial test exam challenge duel battle fight clash hunt gather collect craft refine upgrade evolve awaken ascend descend reincarnate cultivate meditation qi mana soul mind heart blood bone flesh skin eye hand fist palm finger claw fang wing horn tail scale feather fur hide leather silk cloth robe crown ring amulet necklace bracelet belt boot glove helm chest leg arm back front side top bottom inner outer upper under over super mega ultra hyper grand great small big tiny huge mega micro mini multi omni all every each first second third last final true false dark light shadow flame fire water wind thunder lightning ice frost snow rain storm cloud mist fog smoke ash dust sand rock metal wood leaf flower tree root vine seed fruit berry mushroom crystal gem jewel pearl ruby emerald sapphire jade amber opal quartz topaz garnet onyx agate coral ivory horn shell feather scale bone tooth claw eye heart soul spirit ghost phantom shade wraith specter zombie skeleton vampire werewolf goblin orc troll ogre giant dwarf elf fairy pixie nymph dryad satyr centaur minotaur hydra chimera griffin pegasus unicorn kirin qilin pixiu taotie hundun yaoguai mo gui shen xian fo dao ru mo jing ling hun po qi shen yi zhi xin gan pi fei shen wei chang dan tian hai quan yuan yin yang tai chi ba gua wu xing si xiang liu he qi xing ba men jiu gong shi er chen zi chou yin mao chen si wu wei shen you xu hai jia yi bing ding wu ji geng xin ren gui').split(' '));
const EXTRA_WORDS=('buy sell give take send receive open close lock unlock start stop pause resume play pause watch listen read write speak talk chat call message mail letter note list view show hide search find seek hunt track trace follow lead guide help support assist rescue save heal cure revive resurrect summon dismiss banish exile pardon forgive punish reward claim collect deposit withdraw transfer exchange convert trade buy sell rent lease hire fire train teach learn study practice master improve enhance strengthen weaken buff debuff poison burn freeze stun slow haste shield guard defend attack strike slash stab pierce crush smash blast burst explode implode collapse rise fall fly swim dive dig climb jump run walk sneak hide steal rob loot plunder pillage raid invade conquer defend occupy liberate free capture release bind seal unseal break mend repair build destroy create summon conjure cast channel focus charge unleash release absorb devour consume refine forge craft brew cook bake mix blend fuse split merge evolve mutate transform shapeshift disguise illusion clone mirror reflect deflect absorb resist immune vulnerable weak strong tough fragile swift slow heavy light sharp blunt hard soft hot cold warm cool wet dry bright dim loud quiet rough smooth sticky slippery').split(' ');
EXTRA_WORDS.forEach(w=>WORDS.add(w));
('resonance yield compound precedent precedents ordinance mandate decree edict writ charter ledger barrow tumulus megalith orthostat capstone henge dissent forgery provenance relic synergy dividend session breakthrough back hard native immortal settlement guild mission crystal system hidden call react status maker pack gold quest shop hall vault house world faction sect beast spirit higher lower daily weekly monthly yearly annual season festival event tournament contest league ladder ranking score point coin token ticket pass key chest box bag pack bundle crate barrel sack pouch purse wallet bank safe store depot warehouse treasury coffers vault crypt tomb shrine altar temple palace castle tower keep fortress citadel bastion stronghold outpost camp base headquarters office bureau agency guild clan sect faction house family tribe nation empire kingdom realm domain territory region zone area district province county city town village hamlet port harbor dock market bazaar plaza square street road bridge gate wall door window roof floor stair hall chamber room cellar attic garden orchard grove forest jungle desert tundra glacier volcano island peninsula continent ocean sea lake river stream waterfall spring well cave cavern tunnel mine quarry pit crater canyon cliff valley plain plateau mesa dune oasis reef atoll lagoon bay gulf strait channel delta marsh swamp bog fen moor heath steppe prairie savanna pampas veld outback bush scrub chaparral taiga tundra permafrost icecap iceberg floe drift pack sheet shelf berg').split(' ').forEach(w=>WORDS.add(w));
function segment(name){
 if(!/^[a-z]{7,}$/.test(name))return null;
 const dp=Array(name.length+1).fill(null);dp[0]=[];
 for(let i=0;i<name.length;i++){if(!dp[i])continue;
  for(let j=i+3;j<=name.length;j++){const w=name.slice(i,j);
   if(WORDS.has(w)&&(!dp[j]||dp[i].length+1<dp[j].length))dp[j]=[...dp[i],w];}}
 const parts=dp[name.length];
 return parts&&parts.length>=2?parts.map(title).join(' '):null;}
const cmdTitle=cmd=>segment(cmd)||title(cmd);
export const buttonLabel=id=>{
 const key=String(id).trim().toLowerCase();
 if(EXACT[key])return EXACT[key];
 const [cmd,...args]=key.slice(1).split(/\s+/);
 if(!args.length)return (LABEL[cmd]||cmdTitle(cmd)).slice(0,40);
 if(cmd==='story'&&/^\d+$/.test(args[0]))return `📖 Choice ${args[0]}`;
 if(cmd==='ttt')return `❌ Cell ${args[0]}`;
 if(cmd==='connect4')return `🔴 Column ${args[0]}`;
 if(cmd==='guess')return args[0]==='quit'?'🚪 Exit game':`🎯 Guess ${args[0]}`;
 if(cmd==='poll')return '📊 Sample poll';
 if(cmd==='clan')return `🏴‍☠️ Syndicate · ${title(args.join(' '))}`.slice(0,40);
 if(cmd==='careers')return `💼 Careers page ${args[0]}`;
 if(args[0]==='all')return `${LABEL[cmd]||cmdTitle(cmd)} — all`.slice(0,40);
 if(['on','off','status','accept','decline','confirm'].includes(args[0]))
  return `${LABEL[cmd]||cmdTitle(cmd)}: ${title(args[0])}`.slice(0,40);
 return `${LABEL[cmd]||cmdTitle(cmd)} · ${title(args.join(' '))}`.slice(0,40)};
const lab=buttonLabel;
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
 guess:['.guess 25','.guess 50','.guess 75','.guess 10','.guess 90','.guess quit'],
 wyr:['.wyrvote 1','.wyrvote 2','.wyr'],
 truth:['.truth','.dare','.wyr'], dare:['.dare','.truth','.wyr'],
 dice:['.dice','.coinflip','.slots 10000'], coinflip:['.coinflip','.dice'],
 shop:['.shop weapons','.shop defence','.shop tools','.shop land','.inventory','.wallet'],
 careers:['.careers 1','.careers 3','.careers 6','.clockin','.paycheck'],
 career:['.clockin','.paycheck','.careers','.activeworks'],
 clockin:['.paycheck','.careers','.activeworks','.club'],
 paycheck:['.deposit all','.club','.shop','.clockin'],
 realm:['.realm info','.myaccounts','.bring','.menu galaxy'],
 myaccounts:['.realm info','.bring','.importaccount','.menu'],
 importaccount:['.myaccounts','.realm info','.bring'],
 bring:['.myaccounts','.realm info','.importaccount'],
 importpolicy:['.realm info','.myaccounts','.importaccount'],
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
 nextmove:['.today','.world','.raid','.menu galaxy'],
 today:['.world','.raid','.nextmove'],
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
const TOGGLE=/^(anti(?!call$)\w+|welcome|goodbye|chatbotpm|autoai|autosticker|autoreply|onlyadmin|bangroup|deletelinks|antilinkkick|autoview|autolike|autoread|stealth|alwaysonline|autotyping|autorecording|autoseen|autoreact|multiprefix|autobio|gcpresence|gcevents|startmessage|antigm|antifake|amute|chatbot|autostatus|selfreply|antivv|antionce|antibad)$/;
// Concrete commands mentioned in text: ".cmd arg arg" where args are
// plain tokens; stop before placeholders/punctuation. Alternatives
// ".cmd on|off|status" expand to one button each.
function mentioned(text,known){
 const out=[];
 for(const m of String(text).matchAll(/\.([a-z][a-z0-9_]*)\b([^\n]*)/gi)){
  const name=m[1].toLowerCase(); if(!known.has(name))continue;
  const rest=m[2]||'';
  const alt=rest.match(/^\s+([a-z0-9_-]+(?:\|[a-z0-9_-]+)+)/i);
  if(alt){const opts=alt[1].split('|').slice(0,6);
   // ".worldpulse on|off|quiet 23-6": trailing arg belongs to last option.
   const tail=(rest.slice(alt[0].length).trim().split(/\s+/)[0]||'');
   opts.forEach((a,i)=>out.push(`.${name} ${a}`+
     (i===opts.length-1&&/^[a-z0-9][a-z0-9_-]*$/i.test(tail)?' '+tail:'')));
   continue}
  const args=[];
  // Cap 6, not 3: ".orders post buy ore 4 20000" truncated to
  // ".orders post buy ore" tapped back into Usage. A number ends
  // the command only when no plain arg follows it.
  const toks=rest.trim().split(/\s+/);
  for(let i=0;i<Math.min(toks.length,6);i++){
   const tok=toks[i];
   if(!/^[a-z0-9][a-z0-9_-]*$/i.test(tok))break;
   if(['the','a','an','to','for','in','is','or','and','with','your','you'].includes(tok.toLowerCase()))break;
   args.push(tok);
   if(/^\d+$/.test(tok)&&!/^[a-z0-9][a-z0-9_-]*$/i.test(toks[i+1]||''))break;
  }
  // A following placeholder means the command is incomplete
  // (.importaccount from <realm>, .worldpulse quiet <a>-<b>) — never a button.
  const after=rest.trim().split(/\s+/)[args.length]||'';
  if(/^[<[@]/.test(after))continue;
  out.push('.'+name+(args.length?' '+args.join(' '):''));
 }
 return out;
}
// "locked" alone is not a refusal: .lock/.grouplock success claims
// "🔒 Group locked." and used to lose their exact opposite doors
// to the gate branch. Only 🔒 refusal shapes gate.
const GATE=/^(group only|admins only|owner only|true owner only|make peace-xmd an admin|🔒 (?!Group locked\b)[^\n]*\b(locked|lock|needs|only|closed)\b|🐢 heavy-command limit)/i;
const GRID=new Set(['ttt','connect4']);

// Box law (tapfix3): stray ム glyph, header with no right border,
// long headers wrapping mid-box. Every reply egresses here, so
// normalise once: ╭─ TITLE ─╮ closed header, overflow detail
// drops to its own │ line instead of wrapping the border.
export function normalizeBox(text){
  const lines=String(text).split('\n').map(line=>{
    let l=line.replace(/^┌─ム\s*/,'╭─ ').replace(/^├─ム\s*/,'├─ ');
    if(l.startsWith('╭─ ')&&!l.endsWith('╮')){
      if(l.length<=40)l=l+' ─╮';
      else{
        let cut=-1; for(let i=l.indexOf(' · ');i>8&&i<=40;i=l.indexOf(' · ',i+1))cut=i;
        if(cut>8&&cut<=40)l=l.slice(0,cut)+' ─╮\n│ '+l.slice(cut+3);
        else l=l.slice(0,38).trimEnd()+' ─╮';
      }
    }
    return l;
  }).join('\n').split('\n');
  // Right border (retap: desk rows opened │ and never closed,
  // footer a stub under long rows). Every body row closes;
  // header/footer dashes stretch to the widest row (capped —
  // WhatsApp is proportional, character width is the best box).
  if(!lines.some(l=>l.startsWith('│')))return lines.join('\n');
  const closed=lines.map(l=>l.startsWith('│')&&!l.endsWith('│')
    ?l+' │':l);
  const width=Math.min(48,Math.max(20,
    ...closed.map(l=>l.length)));
  return closed.map(l=>{
    if(/^╰─+╯$/.test(l))return '╰'+'─'.repeat(width-2)+'╯';
    if(l.startsWith('╭─ ')&&l.endsWith('─╮')&&l.length<width)
      return l.slice(0,-2)+'─'.repeat(width-l.length)+'─╮';
    return l;
  }).join('\n');
}

export function decorateReply(reply,{cmd='',category='',known=new Set(),arg='',
  isGroup=false,isAdmin=false,isOwner=false,isTrueOwner=false,meta=new Map()}={}){
 if(!reply||typeof reply!=='object'||!reply.text)return reply;
 const acts=[reply.action,...(reply.actions||[])].filter(Boolean);
 if(acts.some(a=>['deleteCurrent','participants'].includes(a.type)))return reply;
 if(reply.noButtons){reply.buttons=[];reply.choices=[];
   reply.text=normalizeBox(String(reply.text));return reply;}
 // Action/Sending bubbles (tapfix3): the card IS the next step;
 // decorator filler buttons were unrelated doors on a Sending
 // bubble, and when the card rendered without CTA (Web) they
 // were all the user saw. Explicit fallback buttons only.
 if(acts.length){reply.text=normalizeBox(String(reply.text));
   reply.buttons=(reply.buttons||[]).map(b=>typeof b==='string'
     ?{label:lab(b),id:b}
     :{label:(b.label||b.text)&&!String(b.label||b.text).startsWith('.')
       ?(b.label||b.text):lab(b.id),id:b.id});
   reply.choices=reply.buttons.slice(0,4)
     .map(b=>({label:b.label,cmd:b.id}));return reply;}
 const text=normalizeBox(String(reply.text));
 reply.text=text;
 const name=String(cmd).toLowerCase();
 // Button discipline (Batch 1 item 8): next-actions cap 3 by
 // default, consistent order (choices/explicit → moves →
 // pagination → confirm → toggles → mentioned → doors). Designed
 // exact sets (menu doors, toggle pages, mode pickers) and game
 // grids keep their shape; listings keep pagination+doors.
 // Errors carry no upsell: explicit retry/menu only, no doors,
 // moves or mentioned-command filler.
 // Browse law (audit): a native single-select list sent ALONE
 // (exact, zero buttons) stays alone — decorator filler would mix
 // list+quick-reply and break WhatsApp Web rendering.
 if(reply.list&&reply.exactButtons&&!(reply.buttons||[]).length)return reply;
 const isError=/^(⚠️|⏳)/.test(text.trim())&&!/usage:/i.test(text)
   &&!text.includes('╭─')&&text.length<300;
 const listing=/page\s+\d+\s*\/\s*\d+/i.test(text)&&text.includes('│');
 // Choice sets (story branches, poll options) are the action
 // itself, not next-action filler — cap accommodates them.
 // Only same-command choices are an action set (story branches);
 // menu/door choices are navigation and stay under cap 3.
 const choiceCount=Array.isArray(reply.choices)&&reply.choices.length
   &&reply.choices.every(c=>new RegExp('^\\.'+name+' (\\d+|[a-d])$')
     .test(String(c?.cmd||'')))?reply.choices.length:0;
 const cap=GRID.has(name)?(MOVES[name]||[]).length
   +((reply.buttons||[]).some(b=>b&&typeof b==='object'
     &&b.label==='🎨 Photoreal art')?1:0)
   :reply.exactButtons?10:listing?6
   :choiceCount?Math.min(10,Math.max(3,choiceCount)):3;
 const usable=id=>{const m=meta.get(id.slice(1).split(/\s+/)[0].toLowerCase());
  if(!m)return true;
  if(m.groupOnly&&!isGroup)return false;
  if(m.adminOnly&&!isAdmin&&!isOwner)return false;
  if(m.ownerOnly&&!isOwner)return false;
  if(m.trueOwnerOnly&&!isTrueOwner)return false;
  return true};
 // Semantic dedupe: exact id, label core (Page 2/44 == Page 2),
 // and pagination target (.menu 3 == .menu galaxy 3).
 const keysOf=b=>{const id=(typeof b==='string'?b:b.id).toLowerCase();
  const label=(typeof b==='string'?lab(b):(b.label||b.text||'')).toLowerCase()
    .replace(/[^\p{L}\p{N} ]/gu,' ').replace(/\s+/g,' ').trim()
    .replace(/^(page \d+) \d+$/,'$1');
  const ks=['id:'+id]; if(label)ks.push('label:'+label);
  const pg=id.match(/^\.(\w+)(?: \w+)? (\d+)$/);
  if(pg&&/page|last/.test(label))ks.push(`page:${pg[1]}:${pg[2]}`);
  return ks};
 const seen=new Set(),btns=[];
 const current='.'+name+(arg?' '+String(arg).trim().toLowerCase():'');
 const add=(b,allowSelf=true)=>{const id=typeof b==='string'?b:b?.id;
  if(!id||btns.length>=cap||/[<>[\]@]/.test(id)||(id.includes('|')&&!reply.exactButtons&&!/^\.(poll|exif|readmore|enccomment|nativeform)\b/.test(id)))return; // exact payloads carry state (.nativeform fill feedback|Great) — rejecting them replaced step options with nav doors (retap)
  if(!allowSelf&&id==='.'+name)return;
  if(id.toLowerCase()===current&&!GRID.has(name)&&!reply.exactButtons)return; // already here (exact = retry intended)
  // Bare self WITH an arg is the parent door (.menu galaxy -> .menu).
  if(id==='.'+name&&!arg&&!reply.exactButtons&&!['fun','games','reactions','arcade'].includes(category))return;
  if(!usable(id))return; // DM never gets group/admin/owner buttons
  const ks=keysOf(b); if(ks.some(k=>seen.has(k)))return;
  ks.forEach(k=>seen.add(k));btns.push(b)};
 // Gate refusal: only valid next steps, never buttons that fail the
 // same gate (worldpulse DM offered on/off/status that all refuse).
 if(isError){(reply.choices||[]).forEach(c=>add(B(c.label,c.cmd)));
  (reply.buttons||[]).forEach(b=>add(b));
  if(!btns.length)add(B('🥷 Menu','.menu'));}
 else  if(GATE.test(text.trim())){ // handler-chosen exact doors survive the gate
  // (non-admin .worldpulse on offers readable status); inferred
  // doors still never fail the same gate. Fill to three only.
  if(reply.exactButtons)(reply.buttons||[]).forEach(b=>add(b));
  for(const d of [B('🥷 Menu','.menu'),B('🏠 House','.house'),...(DOORS[category]||[])])
   if(btns.length<3)add(d,false);}
 else if(reply.exactButtons&&(reply.buttons||[]).length){(reply.buttons||[]).forEach(b=>add(b));
  if(!reply.exactOnly&&btns.length<3)for(const d of [...(DOORS[category]||[]),'.menu','.house']){if(btns.length>=3)break;add(d,false);}}
 else{
  // Choices first: they carry the meaning label for the same payload
  // (story choice text beats the raw '.story 1' string button).
  (reply.choices||[]).forEach(c=>add(B(c.label,c.cmd)));
  (reply.buttons||[]).forEach(b=>add(b));
  (MOVES[name]||[]).forEach(b=>add(b));
  // Pagination, preserving the category arg (.menu galaxy 3).
  const words=String(arg).trim().toLowerCase().split(/\s+/).filter(Boolean);
  const base='.'+name+(words[0]&&!/^\d+$/.test(words[0])?' '+words[0]:'');
  const page=text.match(/page\s+(\d+)\s*(?:\/|of)\s*(\d+)/i);
  if(page&&name){const cur=+page[1],tot=+page[2];
   if(cur<tot)add(B(`➡ Page ${cur+1}/${tot}`,`${base} ${cur+1}`));
   if(cur>1)add(B(`⬅ Page ${cur-1}`,`${base} ${cur-1}`));}
  else if(name&&/^\d+$/.test(words.at(-1)||'')&&['airing','seasonal','careers','topanime','menu'].includes(name)){
   const cur=+words.at(-1);add(B(`➡ Page ${cur+1}`,`${base} ${cur+1}`));
   if(cur>1)add(B(`⬅ Page ${cur-1}`,`${base} ${cur-1}`));}
  if(new RegExp(`\\.${name} accept\\b`).test(text))add(B('✅ Accept',`.${name} accept`));
  if(new RegExp(`\\.${name} decline\\b`).test(text))add(B('❌ Decline',`.${name} decline`));
  if(new RegExp(`\\.${name} confirm\\b`).test(text))add(B('✅ Confirm',`.${name} confirm`));
  if(TOGGLE.test(name)){add(B('✅ On',`.${name} on`));add(B('🔇 Off',`.${name} off`));
   add(B('📊 Status',`.${name} status`));}
  // Menu listings mention hundreds of commands as rows, not next
  // actions — pagination + doors only there.
  if(!listing&&text.length<4000)mentioned(text,known).filter(id=>id!=='.'+name||MOVES[name]).forEach(b=>add(b));
  if(!GRID.has(name)&&['fun','games','reactions','arcade'].includes(category)&&known.has(name)
     &&!/usage:/i.test(text))add(B(`🔁 ${lab('.'+name).replace(/^\S+ /,'')} again`,`.${name}`));
  if(!listing)for(const d of DOORS[category]||['.menu','.house'])add(d);
 }
 // Cap-3 door reserve: explicit/mentioned actions must not crowd
 // out every category door (.today lost world/raid/galaxy) — the
 // last slot goes to the first usable door. Confirm pairs pure.
 if(cap===3&&!choiceCount&&!MOVES[name]&&(reply.buttons||[]).length<3
   &&btns.length>=3&&!isError&&!GATE.test(text.trim())
   &&!btns.some(b=>/accept|decline|confirm/i.test(typeof b==='string'?b:(b.label||b.text||'')))){
  const doorIds=(DOORS[category]||['.menu','.house']);
  const hasDoor=btns.some(b=>doorIds.includes(typeof b==='string'?b:b.id));
  if(!hasDoor){const door=doorIds.find(d=>d!=='.'+name&&usable(d)
      &&!btns.some(b=>(typeof b==='string'?b:b.id)===d));
   if(door){btns.pop();btns.push(door);}}}
 // Floor of three doors on every surface (census: 120 one-button
 // replies) — confirm pairs stay pure, gates already capped at 3.
 if(btns.length<3&&!reply.exactOnly&&!isError&&!GATE.test(text.trim())
   &&!btns.some(b=>/accept|decline|confirm/i.test(typeof b==='string'?b:(b.label||b.text||''))))
  for(const d of [...(DOORS[category]||[]),'.menu','.house']){if(btns.length>=3)break;add(d,false);}
 if(!btns.length){reply.buttons=[];reply.choices=[];return reply;}
 reply.text=text.replace(/\n*✦ Think Creativity · Think Peace ✦\s*$/,'');
 if(reply.media?.caption)reply.media.caption=reply.text;
 // Mention law: an @tag in text must carry its JID, or WhatsApp
 // renders dead text instead of a real mention.
 const tagged=[...text.matchAll(/@(\d{7,15})\b/g)].map(m=>m[1]+'@s.whatsapp.net');
 if(tagged.length)reply.mentions=[...new Set([...(reply.mentions||[]),...tagged])];
 // Normalize: every button leaves as {label,id} with a meaning label.
 reply.buttons=btns.map(b=>typeof b==='string'?B(lab(b),b)
   :{label:(b.label||b.text)&&!String(b.label||b.text).startsWith('.')?(b.label||b.text):lab(b.id),id:b.id});
 reply.choices=reply.buttons.slice(0,4).map(b=>({label:b.label,cmd:b.id}));
 if(choiceCount||GRID.has(name))reply.exactButtons=true;
 return reply;
}
