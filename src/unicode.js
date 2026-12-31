// peacethefirst Unicode kit — Peace src/unicode.js (Devon port: same maps).
// Rules: body/footer/links/code never styled. Headline+labels+numbers only.
const BOLD_SANS = {A:'𝗔',B:'𝗕',C:'𝗖',D:'𝗗',E:'𝗘',F:'𝗙',G:'𝗚',H:'𝗛',I:'𝗜',J:'𝗝',K:'𝗞',L:'𝗟',M:'𝗠',N:'𝗡',O:'𝗢',P:'𝗣',Q:'𝗤',R:'𝗥',S:'𝗦',T:'𝗧',U:'𝗨',V:'𝗩',W:'𝗪',X:'𝗫',Y:'𝗬',Z:'𝗭',a:'𝗮',b:'𝗯',c:'𝗰',d:'𝗱',e:'𝗲',f:'𝗳',g:'𝗴',h:'𝗵',i:'𝗶',j:'𝗷',k:'𝗸',l:'𝗹',m:'𝗺',n:'𝗻',o:'𝗼',p:'𝗽',q:'𝗾',r:'𝗿',s:'𝘀',t:'𝘁',u:'𝘂',v:'𝘃',w:'𝘄',x:'𝘅',y:'𝘆',z:'𝘇',0:'𝟬',1:'𝟭',2:'𝟮',3:'𝟯',4:'𝟰',5:'𝟱',6:'𝟲',7:'𝟳',8:'𝟴',9:'𝟵'};
const SMALL_CAPS = {a:'ᴀ',b:'ʙ',c:'ᴄ',d:'ᴅ',e:'ᴇ',f:'ꜰ',g:'ɢ',h:'ʜ',i:'ɪ',j:'ᴊ',k:'ᴋ',l:'ʟ',m:'ᴍ',n:'ɴ',o:'ᴏ',p:'ᴘ',q:'ǫ',r:'ʀ',s:'ꜱ',t:'ᴛ',u:'ᴜ',v:'ᴠ',w:'ᴡ',x:'x',y:'ʏ',z:'ᴢ'};
const MONO = {0:'𝟶',1:'𝟷',2:'𝟸',3:'𝟹',4:'𝟺',5:'𝟻',6:'𝟼',7:'𝟽',8:'𝟾',9:'𝟿'};
const map = (m) => (s) => [...String(s)].map(c => m[c] || m[c.toLowerCase()] || c).join('');
const boldSans = map(BOLD_SANS), smallCaps = (s) => map(SMALL_CAPS)(String(s).toLowerCase()), monoNum = map(MONO);
const frame = (title) => { const t = `◆ ${boldSans(title)}`; const bar = '═'.repeat(Math.min(28, [...t].length + 2)); return `╔${bar}╗\n║ ${t}\n╚${bar}╝`; };
const bar = (pct, w = 10) => { const f = Math.round(Math.max(0, Math.min(100, pct)) / 100 * w); return '█'.repeat(f) + '░'.repeat(w - f) + ` ${pct}%`; };
export { boldSans, smallCaps, monoNum, frame, bar };
