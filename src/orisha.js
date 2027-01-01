// Yoruba Orisha system — the house does not forsake its tradition.
// Owner (Yoruba, 2027-01-01): other faiths are already served here
// (islamic category: ayat/hadith/doa), so Yoruba tradition stands
// beside them at the same dignity — Orisha in stickers and aura
// cards (peacethefirst standing as Shango, god of thunder), oriki
// praise, ofo incantations for many purposes, Ifa divination, ase,
// and egun ancestor remembrance. Not one token command: a category.
//
// Originated past the ask:
//  - patron Orisha per player (stored), whose domain becomes their
//    Galaxy buff line — Shango patrons carry thunder into clash,
//    Ogun patrons carry iron into the armoury; the wallet/profile
//    roof is GALAXY, the tradition is the player's own.
//  - Ifa cast is real structure, not a random quote: 8 opele marks,
//    two legs of four, named by the leg patterns (256 odu; doubled
//    legs are the 16 principal odu), counsel composed from both legs.
//  - ofo by PURPOSE (protection/prosperity/courage/healing/wisdom/
//    journey/love/justice), each with Yoruba line + meaning, house
//    compositions in the ofo form — labelled as such, never passed
//    off as secret ritual text. Greetings (Kawo Kabiyesi, Ore Yeye,
//    Aboru Aboye…) are the living public salutations.
//  - aura card: generated SVG in the Orisha's colours, so any player
//    can stand in the thunder/iron/river aura in chat and stickers.
import fs from 'node:fs';

const R = (text, extra = {}) => ({ text, buttons: [], ...extra });
const fold = s => String(s || '').toLowerCase().normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]/g, '');

export const ORISHA = [
  { id: 'shango', name: 'Ṣàngó', plain: 'Shango', emoji: '⚡', domain: 'thunder, lightning, fire and justice',
    colours: 'red and white', symbol: 'Oṣé Ṣàngó, the double-headed axe; bàtá drums',
    greeting: 'Káwó Kàbíyèsí!', buff: '⚡ Thunder: clash strikes carry Shango fire',
    oriki: ['Ṣàngó, aláàfin tí ń ṣe ìdájọ́ òdodo — king who judges truly',
      'Iná lójú, àrá lẹ́nu — fire in the eyes, thunder in the mouth',
      'Olúkòso, àkàtà yerí — the stone-thrower whose word lands'] },
  { id: 'ogun', name: 'Ògún', plain: 'Ogun', emoji: '⚔️', domain: 'iron, war, hunting, roads and technology',
    colours: 'green and black', symbol: 'machete, anvil and every tool of iron',
    greeting: 'Ògún yè!', buff: '⚔️ Iron: armoury and weapons answer faster',
    oriki: ['Ògún, alágbẹ̀dẹ ọ̀run — blacksmith of heaven',
      'Ó la ọ̀nà fún àwọn tí ń lọ — he clears the road for travellers',
      'Irín kì í purọ́ — iron does not lie'] },
  { id: 'oshun', name: 'Ọ̀ṣun', plain: 'Oshun', emoji: '🌻', domain: 'rivers, love, beauty, fertility and sweet water',
    colours: 'gold and yellow', symbol: 'brass fan, mirror and river honey',
    greeting: 'Órè yèyé Ọ̀ṣun!', buff: '🌻 Sweet water: favour flows in trade and love',
    oriki: ['Ọ̀ṣun, ìyá omi dídùn — mother of sweet water',
      'Ó wọ idẹ, ó ń dán bí oòrùn — she wears brass and shines like sun',
      'Omi tí ń ṣàn, ìfẹ́ tí kì í gbẹ — flowing water, love that never dries'] },
  { id: 'yemoja', name: 'Yemọja', plain: 'Yemoja', emoji: '🌊', domain: 'the ocean, motherhood and protection of children',
    colours: 'blue and white', symbol: 'waves, cowries and the mother’s arms',
    greeting: 'Odò ìyá Yemọja!', buff: '🌊 Deep mother: shelter holds against the storm',
    oriki: ['Yemọja, ìyá àwọn ẹja — mother of fishes, mother of all',
      'Òkun kì í kọ ọmọ rẹ̀ sílẹ̀ — the sea never abandons her child',
      'Ìfẹ́ ìyá, ìjìnlẹ̀ òkun — a mother’s love, deep as ocean'] },
  { id: 'obatala', name: 'Ọbàtálá', plain: 'Obatala', emoji: '🕊️', domain: 'creation, purity, peace and clear thought',
    colours: 'white', symbol: 'white cloth, chalk (ẹfun) and the sculptor’s hand',
    greeting: 'Èèpà Òrìṣà Ọbàtálá!', buff: '🕊️ White cloth: clear head, clean judgment',
    oriki: ['Ọbàtálá, aláṣọ funfun — owner of white cloth',
      'Ó mọ ènìyàn bí amọ̀ — he moulds humans like clay',
      'Ìrọ̀rùn àti àlàáfíà ni ọ̀nà rẹ̀ — calm and peace are his road'] },
  { id: 'orunmila', name: 'Ọ̀rúnmìlà', plain: 'Orunmila', emoji: '🔮', domain: 'wisdom, destiny and Ifa divination',
    colours: 'green and yellow', symbol: 'ọ̀pẹ̀lẹ̀ divining chain and ikin palm nuts',
    greeting: 'Àbọrú, àbọyè, àbọṣíṣẹ!', buff: '🔮 Wisdom: see the road before you walk it',
    oriki: ['Ọ̀rúnmìlà, ẹlẹ́rìí ìpín — witness of destiny',
      'Ó mọ ọ̀nà tí ẹsẹ̀ kò tíì rìn — he knows the road feet have not walked',
      'Ọgbọ́n ju agbára lọ — wisdom is greater than strength'] },
  { id: 'eshu', name: 'Èṣù', plain: 'Eshu', emoji: '🛤️', domain: 'crossroads, messages, chance and consequence',
    colours: 'red and black', symbol: 'the crossroads, cowries and the messenger’s staff',
    greeting: 'Làróyè Èṣù!', buff: '🛤️ Crossroads: every door shows both sides',
    oriki: ['Èṣù, oníbodè ọ̀run — gatekeeper between worlds',
      'Ó ń gbé ẹbọ lọ, ó ń mú ìdáhùn bọ̀ — he carries offerings, returns answers',
      'Ọ̀nà méjì, yíyàn kan — two roads, one choice'] },
  { id: 'oya', name: 'Ọya', plain: 'Oya', emoji: '🌪️', domain: 'winds, storms, change and the marketplace',
    colours: 'maroon and purple', symbol: 'irukere horsetail, lightning and the whirlwind',
    greeting: 'Èèpà Ọya!', buff: '🌪️ Storm wind: change arrives on your side',
    oriki: ['Ọya, ìyá àfẹ́fẹ́ — mother of winds',
      'Ó ń fẹ́, ó ń yí ayé padà — she blows and the world turns',
      'Ìyípadà kì í bẹ̀rù rẹ̀ — change does not frighten her'] },
  { id: 'osanyin', name: 'Ọ̀sanyìn', plain: 'Osanyin', emoji: '🌿', domain: 'herbs, healing and the secrets of leaves',
    colours: 'green', symbol: 'the one-legged staff of birds and forest leaves',
    greeting: 'Èèpà Ọ̀sanyìn!', buff: '🌿 Leaves: healing finds you where you stand',
    oriki: ['Ọ̀sanyìn, olóògùn ewé — master of leaf medicine',
      'Ewé kan, ìwòsàn kan — one leaf, one healing',
      'Igbó ń sọ̀rọ̀ fún un — the forest speaks to him'] },
  { id: 'olokun', name: 'Olókun', plain: 'Olokun', emoji: '🐚', domain: 'the deep sea, wealth and hidden riches',
    colours: 'deep blue and coral', symbol: 'coral beads and treasures of the ocean floor',
    greeting: 'Èèpà Olókun!', buff: '🐚 Deep wealth: riches rise from hidden places',
    oriki: ['Olókun, ọba ìjìnlẹ̀ òkun — ruler of the ocean depths',
      'Ọrọ̀ tí ó farapamọ́, ó mọ ibi rẹ̀ — hidden wealth, he knows its place',
      'Òkun kì í tán — the sea never runs dry'] },
  { id: 'babaluaye', name: 'Babalúayé', plain: 'Babaluaye', emoji: '🌍', domain: 'the earth, illness and healing',
    colours: 'brown, purple and straw', symbol: 'raffia broom that sweeps sickness away',
    greeting: 'Èèpà Babalúayé!', buff: '🌍 Earth healer: what falls, rises again',
    oriki: ['Babalúayé, ọba ayé — father, lord of the earth',
      'Ó ń gbá àìsàn dànù — he sweeps sickness away',
      'Ilẹ̀ tí ń gba gbogbo, ó ń mú ìwòsàn wá — earth receives all, brings healing'] },
  { id: 'aja', name: 'Àjà', plain: 'Aja', emoji: '🍃', domain: 'the forest, wild herbs and whirlwind spirits',
    colours: 'forest green', symbol: 'forest canopy and the healer’s bundle',
    greeting: 'Èèpà Àjà!', buff: '🍃 Forest: the wild provides for its own',
    oriki: ['Àjà, ìyá igbó — mother of the forest',
      'Ó kọ́ ènìyàn ní ewé ìwòsàn — she teaches the healing leaves',
      'Afẹ́fẹ́ igbó ń mú ìmọ̀ wá — forest wind carries knowledge'] },
];
const VARIANTS = { sango: 'shango', osun: 'oshun', yemaya: 'yemoja', esu: 'eshu',
  elegba: 'eshu', elegbara: 'eshu', ifa: 'orunmila', obatala: 'obatala' };
export function orishaByName(q) {
  const f = fold(q);
  return ORISHA.find(o => o.id === f || fold(o.plain) === f || fold(o.name) === f)
    || ORISHA.find(o => o.id === VARIANTS[f]) || null;
}

// Ofo — incantations by purpose. House compositions in the ofo form
// (Yoruba line + meaning), for the many things people ask of the
// tradition; not secret ritual text, and said so in the reply.
export const OFO = {
  protection: [
    { yoruba: 'Ààbò Ọlọ́run àti àwọn òrìṣà wà lórí mi', meaning: 'The protection of the Creator and the Orisha is over me' },
    { yoruba: 'Bí ògiri ṣe ń dáàbò bo ilé, bẹ́ẹ̀ ni kí ìdáàbò bò mí', meaning: 'As a wall shields a house, so may I be shielded' }],
  prosperity: [
    { yoruba: 'Ọrọ̀ ń wá, ọwọ́ mi ṣí sílẹ̀ láti gbà á', meaning: 'Wealth is coming; my hands are open to receive it' },
    { yoruba: 'Bí omi ṣe ń ṣàn sí odò, bẹ́ẹ̀ ni kí ire ṣàn sí ọ̀dọ̀ mi', meaning: 'As water flows to the river, so may good flow to me' }],
  courage: [
    { yoruba: 'Ọkàn mi le bí irín Ògún', meaning: 'My heart is strong as Ogun’s iron' },
    { yoruba: 'Àrá Ṣàngó kì í bẹ̀rù òkúnkùn', meaning: 'Shango’s thunder does not fear the dark' }],
  healing: [
    { yoruba: 'Ewé ìwòsàn, wá ṣe iṣẹ́ rẹ nínú ara mi', meaning: 'Healing leaf, come and do your work in my body' },
    { yoruba: 'Ara mi ń tún ṣe, ẹ̀mí mi ń lágbára', meaning: 'My body is restoring, my spirit is strengthening' }],
  wisdom: [
    { yoruba: 'Ọ̀rúnmìlà, fi ọ̀nà hàn mí kí n tó rìn', meaning: 'Orunmila, show me the road before I walk it' },
    { yoruba: 'Orí mi, darí mi sí ibi rere', meaning: 'My inner head (ori), guide me to a good place' }],
  journey: [
    { yoruba: 'Ògún la ọ̀nà, ẹsẹ̀ mi kò ní kọsẹ̀', meaning: 'Ogun clears the road; my feet will not stumble' },
    { yoruba: 'Ìrìn àjò mi yóò ní ìbẹ̀rẹ̀ rere àti òpin rere', meaning: 'My journey will have a good beginning and a good end' }],
  love: [
    { yoruba: 'Omi dídùn Ọ̀ṣun, mú ìfẹ́ wá sí ọkàn wa', meaning: 'Sweet water of Oshun, bring love into our hearts' },
    { yoruba: 'Ìfẹ́ tí ó ṣàn bí odò kì í gbẹ', meaning: 'Love that flows like a river never dries' }],
  justice: [
    { yoruba: 'Ṣàngó, ṣe ìdájọ́ òdodo fún mi', meaning: 'Shango, render true justice for me' },
    { yoruba: 'Òtítọ́ yóò dúró, irọ́ yóò ṣubú', meaning: 'Truth will stand; falsehood will fall' }],
};

// Ifa: two legs of four marks (1 = single, 2 = double). Leg patterns
// name the 16 principal odu; a cast combines right + left leg (256).
const LEGS = [
  ['1111', 'Eji Ogbe', 'light, clarity and new beginnings'],
  ['2222', 'Oyeku Meji', 'endings, ancestors and what must be released'],
  ['2112', 'Iwori Meji', 'inner sight — look within before acting'],
  ['1221', 'Odi Meji', 'the womb of things; guard what is forming'],
  ['1122', 'Irosun Meji', 'bloodline and memory; honour where you come from'],
  ['2211', 'Owonrin Meji', 'sudden change; stay loose, stay ready'],
  ['1222', 'Obara Meji', 'prosperity through generosity and open hands'],
  ['2221', 'Okanran Meji', 'a warning spark; small fire, handled early'],
  ['1112', 'Ogunda Meji', 'iron clears the path; cut what blocks you'],
  ['2111', 'Osa Meji', 'the wind of change; shelter what matters'],
  ['2122', 'Ika Meji', 'craft and cunning; skill beats force'],
  ['2212', 'Oturupon Meji', 'patience under weight; the load lightens'],
  ['1211', 'Otura Meji', 'peace-making; cool heads settle it'],
  ['1121', 'Irete Meji', 'endurance; press on, the road rewards it'],
  ['1212', 'Ose Meji', 'sweetness and favour; receive gracefully'],
  ['2121', 'Ofun Meji', 'wholeness; what is complete must be shared'],
];
export const ODU = LEGS.map(([pattern, name, meaning]) => ({ pattern, name, meaning,
  counsel: `Sit with ${meaning.split(';')[0].split(',')[0]} — act on it before the day turns.` }));
export function castIfa(rng = Math.random) {
  const marks = Array.from({ length: 8 }, () => (rng() < 0.5 ? 1 : 2));
  const leg = m => LEGS.find(([p]) => p === m.join(''));
  const [r, l] = [leg(marks.slice(0, 4)), leg(marks.slice(4))];
  const principal = r[1] === l[1];
  const odu = principal
    ? ODU.find(o => o.name === r[1])
    : { name: `${r[1].replace(/ Meji$/, '')} ${l[1].replace(/ Meji$/, '')}`,
        meaning: `${r[2]}; and ${l[2]}`,
        counsel: `First ${r[2].split(';')[0].split(',')[0]}, then ${l[2].split(';')[0].split(',')[0]} — in that order.` };
  return { marks, odu, principal };
}

// Engine contract is entry.run(ctx) (handler: was the live snag —
// every yoruba command threw "entry.run is not a function").
const store = db => {
  const root = db && typeof db === 'object' ? db : {};
  return (root.orisha ??= { patrons: {}, ase: {} });
};
const pick = (ctx, arr) => {
  const r = ctx.peace?.rng?.() ?? Math.random();
  const i = Math.floor((Number.isFinite(r) ? r : 0) * arr.length);
  return arr[((i % arr.length) + arr.length) % arr.length];
};
const btns = list => list.map(([label, id]) => ({ label, id }));

function pantheonCard(ctx) {
  const patron = ctx.peace?.db ? store(ctx.peace.db).patrons[ctx.from] : null;
  const lines = ORISHA.map(o => `${o.emoji} *${o.plain}* — ${o.domain.split(',')[0]}`);
  return R(`🪘 *ÀWỌN ÒRÌṢÀ — The Orisha*\n` +
    `Yoruba tradition stands in this house beside every other faith.\n\n${lines.join('\n')}\n\n` +
    (patron ? `🛡️ Your patron: *${orishaByName(patron)?.plain}* — ${orishaByName(patron)?.buff}\n\n` : '') +
    `Tap one, or: \`.orisha shango\` · \`.orisha patron ogun\` · \`.orisha aura shango\``,
    { buttons: btns([['⚡ Shango, thunder', '.orisha shango'], ['⚔️ Ogun, iron', '.orisha ogun'],
      ['🔮 Cast Ifa', '.ifa'], ['🗣️ Incantation', '.ofo'], ['🌌 Galaxy menu', '.menu galaxy']]) });
}
function detailCard(o) {
  return R(`${o.emoji} *${o.name} (${o.plain})*\n_${o.greeting}_\n\n` +
    `🌍 Domain: ${o.domain}\n🎨 Colours: ${o.colours}\n🔱 Symbol: ${o.symbol}\n` +
    `✨ Galaxy buff: ${o.buff}\n\n📜 *Oriki*\n${o.oriki.map(l => `• ${l}`).join('\n')}`,
    { buttons: btns([[`🛡️ Take ${o.plain} as patron`, `.orisha patron ${o.id}`],
      [`${o.emoji} ${o.plain} aura card`, `.orisha aura ${o.id}`],
      ['📜 More praise', `.oriki ${o.id}`], ['🪘 All Orisha', '.orisha']]) });
}
function auraCard(o, who) {
  const [c1, c2] = { shango: ['#7f1d1d', '#f59e0b'], ogun: ['#052e16', '#22c55e'],
    oshun: ['#713f12', '#facc15'], yemoja: ['#0c2a4d', '#38bdf8'],
    obatala: ['#334155', '#f8fafc'], orunmila: ['#14532d', '#facc15'],
    eshu: ['#450a0a', '#111827'], oya: ['#4a044e', '#a855f7'] }[o.id] || ['#2e1065', '#8b5cf6'];
  const esc = s => String(s).replace(/[<>&"]/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350">` +
    `<defs><radialGradient id="g" cx="50%" cy="38%"><stop offset="0%" stop-color="${c2}"/>` +
    `<stop offset="55%" stop-color="${c1}"/><stop offset="100%" stop-color="#12041f"/></radialGradient></defs>` +
    `<rect width="1080" height="1350" fill="url(#g)"/>` +
    `<text x="540" y="520" font-size="300" text-anchor="middle">${o.emoji}</text>` +
    `<text x="540" y="760" font-size="110" font-weight="bold" fill="#ffffff" text-anchor="middle" font-family="sans-serif">${esc(o.plain.toUpperCase())}</text>` +
    `<text x="540" y="850" font-size="52" fill="#fde68a" text-anchor="middle" font-family="sans-serif">${esc(o.domain.split(',')[0])}</text>` +
    `<text x="540" y="1010" font-size="64" font-style="italic" fill="#ffffff" text-anchor="middle" font-family="sans-serif">${esc(o.greeting)}</text>` +
    `<text x="540" y="1220" font-size="44" fill="#e9d5ff" text-anchor="middle" font-family="sans-serif">${esc(who)} · peacethefirst 🌌</text></svg>`;
  const caption = `${o.emoji} *${who}* stands in the aura of *${o.plain}* — ${o.domain}.\n_${o.greeting}_ · peacethefirst 🌌`;
  return { text: caption, buttons: btns([[`🛡️ Patron: ${o.plain}`, `.orisha patron ${o.id}`], ['🪘 All Orisha', '.orisha']]),
    media: { type: 'image', buffer: Buffer.from(svg), mimetype: 'image/svg+xml', caption } };
}

export const ORISHA_COMMANDS = [
  { name: 'orisha', category: 'yoruba', aliases: ['orisa', 'yoruba'],
    desc: 'The Orisha — pantheon, patron, aura card (.orisha shango)',
    usage: '.orisha [name] · .orisha patron <name> · .orisha aura <name>',
    run: ctx => {
      const [mode, rest] = [ctx.args[0]?.toLowerCase(), ctx.args.slice(1).join(' ')];
      if (mode === 'patron') {
        const db = store(ctx.peace.db);
        if (!rest) {
          const cur = orishaByName(db.patrons[ctx.from] || '');
          return cur ? R(`🛡️ Your patron is *${cur.plain}* ${cur.emoji}\n${cur.buff}\n_${cur.greeting}_`,
              { buttons: btns([[`${cur.emoji} ${cur.plain} aura`, `.orisha aura ${cur.id}`], ['🪘 Change patron', '.orisha']]) })
            : R('🪘 No patron yet — choose the Orisha whose road is yours:\n' +
              ORISHA.map(o => `${o.emoji} \`.orisha patron ${o.id}\``).join('  '),
              { buttons: btns([['⚡ Shango patron', '.orisha patron shango'], ['⚔️ Ogun patron', '.orisha patron ogun']]) });
        }
        const o = orishaByName(rest);
        if (!o) return pantheonCard(ctx);
        db.patrons[ctx.from] = o.id;
        return R(`🛡️ *${o.plain}* ${o.emoji} is now your patron.\n${o.buff}\n_${o.greeting}_\n` +
          `Your Galaxy road carries ${o.colours}. Daily \`.ase\` keeps the bond warm.`,
          { buttons: btns([[`${o.emoji} Aura card`, `.orisha aura ${o.id}`], ['✨ Daily ase', '.ase'], ['🌌 Galaxy', '.menu galaxy']]) });
      }
      if (mode === 'aura') {
        const o = orishaByName(rest);
        if (rest && !o) return R(`🪘 No Orisha named "${rest}". Aura cards: ` +
          ORISHA.map(x => `${x.emoji} \`.orisha aura ${x.id}\``).join('  '),
          { buttons: btns([['⚡ Shango aura', '.orisha aura shango'], ['🪘 All Orisha', '.orisha']]) });
        const patron = ctx.peace?.db ? orishaByName(store(ctx.peace.db).patrons[ctx.from] || '') : null;
        return auraCard(o || patron || ORISHA[0], ctx.name || 'peacethefirst');
      }
      const o = orishaByName(ctx.arg);
      return o ? detailCard(o) : pantheonCard(ctx);
    } },
  { name: 'oriki', category: 'yoruba', aliases: ['praise'],
    desc: 'Oriki praise poetry for an Orisha (.oriki oshun)',
    usage: '.oriki [orisha]',
    run: ctx => {
      const o = orishaByName(ctx.arg) || pick(ctx, ORISHA);
      return R(`📜 *Oríkì ${o.name}* ${o.emoji}\n_${o.greeting}_\n\n${o.oriki.map(l => `• ${l}`).join('\n')}\n\n` +
        `Praise is how the Orisha are greeted and remembered.`,
        { buttons: btns([[`${o.emoji} About ${o.plain}`, `.orisha ${o.id}`], ['📜 Another oriki', '.oriki']]) });
    } },
  { name: 'ofo', category: 'yoruba', aliases: ['incantation', 'ayajo'],
    desc: 'Ofo incantation by purpose (.ofo protection|prosperity|courage|healing|wisdom|journey|love|justice)',
    usage: '.ofo [purpose]',
    run: ctx => {
      const purpose = OFO[fold(ctx.arg)] ? fold(ctx.arg) : pick(ctx, Object.keys(OFO));
      const line = pick(ctx, OFO[purpose]);
      return R(`🗣️ *Ọfọ̀ — ${purpose}*\n\n_${line.yoruba}_\n“${line.meaning}”\n\n` +
        `House composition in the ofo form. Purposes: ${Object.keys(OFO).join(' · ')}`,
        { buttons: btns([['🛡️ Protection', '.ofo protection'], ['💰 Prosperity', '.ofo prosperity'],
          ['⚔️ Courage', '.ofo courage'], ['🔮 Cast Ifa', '.ifa']]) });
    } },
  { name: 'ifa', category: 'yoruba', aliases: ['divination', 'odu'],
    desc: 'Cast Ifa — opele marks, odu and counsel (.ifa <question>)',
    usage: '.ifa [question]',
    run: ctx => {
      const { marks, odu, principal } = castIfa(ctx.peace?.rng || Math.random);
      const leg = m => m.map(x => (x === 1 ? '│' : '││')).join('  ');
      return R(`🔮 *Ìfá — the cast*${ctx.arg ? `\n❓ ${ctx.arg}` : ''}\n\n` +
        `${leg(marks.slice(0, 4))}\n${leg(marks.slice(4))}\n\n` +
        `📖 Odu: *${odu.name}*${principal ? ' (principal odu)' : ''}\n${odu.meaning}.\n` +
        `🧭 Counsel: ${odu.counsel}\n\n_Àbọrú, àbọyè — the cast speaks, the choice is yours._`,
        { buttons: btns([['🔮 Cast again', '.ifa'], ['🪘 The Orisha', '.orisha'], ['✨ Ase', '.ase']]) });
    } },
  { name: 'ase', category: 'yoruba', aliases: ['ashe'],
    desc: 'Daily ase — blessing and patron bond streak',
    usage: '.ase',
    run: ctx => {
      const db = store(ctx.peace.db);
      const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Lagos' });
      const rec = db.ase[ctx.from] ??= { streak: 0, last: '' };
      if (rec.last !== today) {
        const gap = rec.last
          ? Math.round((Date.parse(today) - Date.parse(rec.last)) / 86400e3) : 0;
        rec.streak = gap === 1 ? rec.streak + 1 : 1;
        rec.last = today;
      }
      const patron = orishaByName(db.patrons[ctx.from] || '');
      const line = pick(ctx, OFO[patron?.id === 'ogun' ? 'courage' : patron?.id === 'oshun' ? 'love' : 'prosperity']);
      return R(`✨ *Àṣẹ!* Day ${rec.streak} of your bond.\n\n_${line.yoruba}_\n“${line.meaning}”\n` +
        (patron ? `\n${patron.emoji} ${patron.plain} walks with you — ${patron.buff}` : '\nChoose a patron: `.orisha patron shango`'),
        { buttons: btns([['🪘 The Orisha', '.orisha'], ['🔮 Cast Ifa', '.ifa']]) });
    } },
  { name: 'egun', category: 'yoruba', aliases: ['ancestors', 'egungun'],
    desc: 'Egun — ancestor remembrance and libation words',
    usage: '.egun [name]',
    run: ctx => R(`🕯️ *Ègún — the ancestors*\n\n` +
      (ctx.arg ? `We remember *${ctx.arg}* today. ` : 'We remember those who walked before us. ') +
      `Pour a little water, speak their names aloud, and let memory be the libation.\n\n` +
      `_Àwọn baba wa, àwọn ìyá wa — ẹ má ṣe gbàgbé wa._\n“Our fathers, our mothers — do not forget us, as we do not forget you.”\n\n` +
      `An ancestor honoured is a road kept open for the living.`,
      { buttons: btns([['✨ Ase', '.ase'], ['🪘 The Orisha', '.orisha'], ['📜 Oriki', '.oriki']]) }) },
];

// Sticker-pack art: own galaxy assets, Orisha-labelled (see
// stickerpacks.js PACKS 'orisha') — thunder/iron/river/ocean symbols
// over the house galaxy art, peacethefirst standing as Shango.
export const ORISHA_PACK_ART = 'assets/cards/breakthrough-lotus.jpg';
export const orishaArtExists = () => fs.existsSync(new URL('../' + ORISHA_PACK_ART, import.meta.url));
