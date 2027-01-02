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
import { treasuryIn } from './groupfocus.js';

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
// Store junk (next60): db.orisha persisted as a bare string
// internal'd .orisha/.ase forever ("Cannot create property
// patrons on string"; ??= never resets a string), and patrons/
// ase/bond sub-stores as strings internal'd their write doors.
// One plain reader: junk root/sub-stores reset, real kept.
const plain = v => !!v && typeof v === 'object' && !Array.isArray(v);
const store = db => {
  const root = plain(db) ? db : {};
  if (!plain(root.orisha)) root.orisha = { patrons: {}, ase: {} };
  const o = root.orisha;
  // Batch 5 (41-45): bond/audio/egun/ifa-journal/tutor live beside
  // patrons+ase in the same store — one tradition, one home.
  for (const k of ['patrons', 'ase', 'bond', 'audio', 'egun',
    'ifaJournal', 'tutor']) if (!plain(o[k])) o[k] = {};
  // Record internals (next76): a junk patron value rendered
  // "Your patron: *undefined*"; only generated ids survive.
  for (const [id, v] of Object.entries(o.patrons))
    if (!ORISHA.some(x => x.id === v)) delete o.patrons[id];
  return o;
};
const lagosDay = (now = Date.now()) =>
  new Date(now).toLocaleDateString('en-CA', { timeZone: 'Africa/Lagos' });
const fmtN = n => '₦' + Math.round(Number(n) || 0).toLocaleString('en-NG');
const cleanText = (v, cap) => String(v || '').replace(/[\u0000-\u001f\u007f]/g, ' ')
  .replace(/\s+/g, ' ').trim().slice(0, cap);
const pick = (ctx, arr) => {
  const r = ctx.peace?.rng?.() ?? Math.random();
  const i = Math.floor((Number.isFinite(r) ? r : 0) * arr.length);
  return arr[((i % arr.length) + arr.length) % arr.length];
};
const btns = list => list.map(([label, id]) => ({ label, id }));

const PANTHEON_PAGE = 4;
function pantheonCard(ctx, page = 1) {
  const patron = ctx.peace?.db ? store(ctx.peace.db).patrons[ctx.from] : null;
  const pages = Math.max(1, Math.ceil(ORISHA.length / PANTHEON_PAGE));
  const p = Math.min(pages, Math.max(1, Math.floor(page) || 1));
  const slice = ORISHA.slice((p - 1) * PANTHEON_PAGE, p * PANTHEON_PAGE);
  const lines = slice.map(o => `${o.emoji} *${o.plain}* — ${o.domain.split(',')[0]}`);
  // Every Orisha listed on this page is tappable (exact doors, so
  // decoration cannot eat the page door — live tap defect), plus
  // the page door. All 12 named below so none is buried.
  const doors = slice.map(o => [`${o.emoji} ${o.plain}`, `.orisha ${o.id}`]);
  if (p < pages) doors.push([`➡️ More Orisha ${p + 1}/${pages}`, `.orisha page ${p + 1}`]);
  else doors.push(['🔮 Cast Ifa', '.ifa'],
    [`⬅️ Orisha page ${p - 1}`, `.orisha page ${p - 1}`]);
  return R(`🪘 *ÀWỌN ÒRÌṢÀ — The Orisha* (${p}/${pages})\n` +
    `Yoruba tradition stands in this house beside every other faith.\n\n${lines.join('\n')}\n\n` +
    `All twelve: ${ORISHA.map(o => o.plain).join(' · ')}\n\n` +
    (patron ? `🛡️ Your patron: *${orishaByName(patron)?.plain}* — ${orishaByName(patron)?.buff}\n\n` : '') +
    `Tap one, or: \`.orisha shango\` · \`.orisha patron ogun\` · \`.orisha page ${p < pages ? p + 1 : 1}\``,
    { buttons: btns(doors), exactButtons: true });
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

// ── Batch 5 item 41: patron relationship ───────────────────────────
// A patron is a relationship, not a sticker: strengths AND
// weaknesses, a daily Ase obligation, a house festival day, clan
// alignment, and a buff that is BOUNDED by design. Counter-design:
// buff stacking (switch patrons, farm offerings, max every bond) —
// only the ACTIVE patron's bond counts, points cap at 50, buff caps
// at +5%, duty/offering each count once per Lagos day, and offering
// money is a treasury SINK (ledgered, never returned, never minted).
// Festival days are the house calendar (labelled as such — real
// festival dates vary by town/family and are not claimed here).
export const PATRON_TRAITS = {
  shango: { strength: 'justice and thunderous courage in clash', weakness: 'impatience — fire judges too fast', obligation: 'speak one true word where silence was easier', festival: '08-20' },
  ogun: { strength: 'iron roads: tools, craft and clearing obstacles', weakness: 'relentlessness — rest feels like surrender', obligation: 'finish one piece of work with your hands', festival: '08-14' },
  oshun: { strength: 'sweet water: favour, trade and love flow', weakness: 'sweetness can be taken for granted', obligation: 'give one sweet thing freely — praise, help or honey', festival: '08-22' },
  yemoja: { strength: 'deep shelter: protection of your people', weakness: 'carrying everyone leaves no arms for yourself', obligation: 'check on one person who depends on you', festival: '09-07' },
  obatala: { strength: 'white cloth: clear head, clean judgment', weakness: 'calm can drift into delay', obligation: 'cool your head before one hard decision', festival: '01-15' },
  orunmila: { strength: 'wisdom: seeing the road before walking it', weakness: 'knowing can replace doing', obligation: 'reflect before acting — journal one choice', festival: '06-03' },
  eshu: { strength: 'crossroads: every door shows both sides', weakness: 'chance cuts both ways', obligation: 'honour one consequence of a past choice', festival: '01-06' },
  oya: { strength: 'storm wind: change arrives on your side', weakness: 'the whirlwind scatters what it carries', obligation: 'let go of one thing whose season ended', festival: '02-02' },
  osanyin: { strength: 'leaves: healing finds you where you stand', weakness: 'secrets of the forest take patience', obligation: 'tend your body — rest, water, or herbs', festival: '04-18' },
  olokun: { strength: 'deep wealth rises from hidden places', weakness: 'depth hides as much as it holds', obligation: 'save one small amount toward the deep', festival: '10-01' },
  babaluaye: { strength: 'earth healer: what falls rises again', weakness: 'the earth also demands humility', obligation: 'clean one corner of your space or body', festival: '12-17' },
  aja: { strength: 'the forest provides for its own', weakness: 'the wild does not answer to schedules', obligation: 'step outside and learn one living thing', festival: '05-11' },
};
export const BOND_CAP = 50, BUFF_CAP_PCT = 5;
export function patronProfile(o) {
  return o ? { ...o, ...(PATRON_TRAITS[o.id] || {}) } : null;
}
const bondRec = (db, from, id) => {
  const bond = store(db).bond;
  if (!plain(bond[from])) bond[from] = {};
  const all = bond[from];
  if (!plain(all[id]))
    all[id] = { points: 0, lastDuty: '', lastOffer: '', offers: 0 };
  const r = all[id];
  r.points = Math.min(BOND_CAP, Math.max(0, Math.floor(Number(r.points) || 0)));
  r.offers = Math.min(36500, Math.max(0, Math.floor(Number(r.offers) || 0)));
  if (typeof r.lastDuty !== 'string') r.lastDuty = '';
  if (typeof r.lastOffer !== 'string') r.lastOffer = '';
  return r;
};
// Only the active patron counts — bonds never stack across patrons.
export function patronBuffPct(db, from) {
  const id = store(db).patrons[from];
  if (!id) return 0;
  return Math.min(BUFF_CAP_PCT, Math.floor(bondRec(db, from, id).points / 10));
}
export function festivalState(o, now = Date.now()) {
  const t = PATRON_TRAITS[o?.id]; if (!t) return null;
  const today = lagosDay(now);
  const year = today.slice(0, 4);
  let date = `${year}-${t.festival}`;
  if (date < today) date = `${+year + 1}-${t.festival}`;
  const days = Math.round((Date.parse(date) - Date.parse(today)) / 86400e3);
  return { date, days, live: days <= 6 && date >= today,
    label: days === 0 ? 'TODAY' : days <= 6 ? `in ${days} day(s) — festival week`
      : `in ${days} days` };
}
function clanAlignment(ctx, patronId) {
  const gangs = ctx.peace?.db?.gangs || {};
  const mine = Object.values(gangs).find(g =>
    Array.isArray(g?.members) && g.members.includes(ctx.from));
  if (!mine) return 'no clan yet — alignment begins when you join one (.clan)';
  const patrons = store(ctx.peace.db).patrons;
  const aligned = mine.members.filter(m => patrons[m] === patronId).length;
  return `${aligned}/${mine.members.length} of ${cleanText(mine.name, 40) || 'your clan'} walk with the same patron`;
}
function bondCard(ctx) {
  const db = store(ctx.peace.db);
  const o = orishaByName(db.patrons[ctx.from] || '');
  if (!o) return R('🪘 No patron yet — the relationship starts with a choice:\n' +
    ORISHA.slice(0, 6).map(x => `${x.emoji} \`.orisha patron ${x.id}\``).join('  ') +
    '\nBond, daily duty, festival and offering follow from there.',
    { buttons: btns([['⚡ Shango patron', '.orisha patron shango'],
      ['⚔️ Ogun patron', '.orisha patron ogun'], ['🪘 All Orisha', '.orisha']]) });
  const t = PATRON_TRAITS[o.id], rec = bondRec(ctx.peace.db, ctx.from, o.id);
  const fest = festivalState(o), pct = patronBuffPct(ctx.peace.db, ctx.from);
  const today = lagosDay();
  return R(`${o.emoji} *Bond with ${o.plain}* — ${rec.points}/${BOND_CAP} bond · buff *+${pct}%* (cap +${BUFF_CAP_PCT}%, active patron only, never stacks)\n` +
    `💪 Strength: ${t.strength}\n🌑 Weakness: ${t.weakness}\n` +
    `🕯️ Daily obligation: ${t.obligation} ${rec.lastDuty === today ? '✅ done today' : '— `.orisha duty done`'}\n` +
    `🎉 Festival (house calendar): ${fest.date} (${fest.label})${fest.live ? ' — offerings count double bond this week, still a sink' : ''}\n` +
    `🏴 Clan alignment: ${clanAlignment(ctx, o.id)}\n` +
    `✨ ${o.buff} · offerings given: ${rec.offers} (treasury sink, ledgered)`,
    { buttons: btns([['🕯️ Today\'s duty', '.orisha duty'],
      ['🎉 Festival', '.orisha festival'], ['✨ Daily ase', '.ase']]) });
}

// ── Batch 5 item 42: oriki audio queue ─────────────────────────────
// Voice is a bounded queue, not a flood door: 3 notes/user/hour and
// 20/hour house-wide, pruned on read (no timer, no memory growth).
export const ORIKI_AUDIO_PER_USER = 3, ORIKI_AUDIO_GLOBAL = 20;
export function orikiAudioGate(db, from, now = Date.now()) {
  const audio = store(db).audio;
  const hourAgo = now - 3600e3;
  for (const k of Object.keys(audio)) {
    audio[k] = (Array.isArray(audio[k]) ? audio[k] : [])
      .filter(t => Number.isFinite(t) && t > hourAgo && t <= now + 60000);
    if (!audio[k].length) delete audio[k];
  }
  const mine = audio[from] || [];
  const total = Object.values(audio).reduce((n, v) => n + v.length, 0);
  if (mine.length >= ORIKI_AUDIO_PER_USER)
    return { ok: false, why: `your oriki voice queue is full (${ORIKI_AUDIO_PER_USER}/hour) — wait a little, the praise keeps` };
  if (total >= ORIKI_AUDIO_GLOBAL)
    return { ok: false, why: `the house oriki voice queue is full (${ORIKI_AUDIO_GLOBAL}/hour, bounded for the 256MB host) — try again shortly` };
  (audio[from] ??= []).push(now);
  return { ok: true, position: total + 1 };
}
const PRONOUNCE = {
  shango: 'shahn-GOH — Káwó Kàbíyèsí: kah-WOH kah-BEE-yeh-see',
  ogun: 'oh-GOON — Ògún yè: oh-GOON yeh',
  oshun: 'oh-SHOON — Órè yèyé: OH-reh yeh-YEH',
  yemoja: 'yeh-MOH-jah', obatala: 'oh-bah-TAH-lah',
  orunmila: 'oh-roon-MEE-lah — Àbọrú àbọyè: ah-BOH-roo ah-BOH-yeh',
  eshu: 'EH-shoo — Làróyè: lah-ROH-yeh', oya: 'OH-yah',
  osanyin: 'oh-SAH-nyin', olokun: 'oh-LOH-koon',
  babaluaye: 'bah-bah-LOO-ah-yeh', aja: 'AH-jah',
};

// ── Batch 5 item 43: Yoruba tutor ──────────────────────────────────
// Tonal marks are the lesson (à low, á high, a mid; ẹ/ọ/ṣ dotted).
// Quiz anti-farm: one scored answer per question, max 5 scored per
// Lagos day, score is learning points only — never money.
export const TUTOR_WORDS = [
  { yo: 'Báwo ni?', plain: 'bawo ni', en: 'How are you?', tone: 'Bá-wo: high-low — the marks carry the melody' },
  { yo: 'Ẹ n lẹ', plain: 'e n le', en: 'Hello (respectful greeting)', tone: 'Ẹ is open-e; respect lives in the ẹ form' },
  { yo: 'Ẹ ṣé', plain: 'e se', en: 'Thank you', tone: 'Ṣé: sh sound + high tone — gratitude rises' },
  { yo: 'Orí', plain: 'ori', en: 'Head / inner head, destiny', tone: 'Orí high at the end; òrì would be a different word' },
  { yo: 'Àṣẹ', plain: 'ase', en: 'So be it / power to make things happen', tone: 'À low, ṣẹ open — the word that seals prayer' },
  { yo: 'Ìfẹ́', plain: 'ife', en: 'Love', tone: 'Ì low then fẹ́ high — love climbs' },
  { yo: 'Omi', plain: 'omi', en: 'Water', tone: 'Mid-mid, level as still water' },
  { yo: 'Ilé', plain: 'ile', en: 'House / home', tone: 'Ilé high ending; ilẹ̀ (low) is ground/earth' },
];
export const TUTOR_PROVERBS = [
  { yo: 'Ìròrùn kì í ṣe ìbẹ̀rẹ̀ ìṣòro', en: 'Ease is not the beginning of trouble — patience outlasts haste' },
  { yo: 'Odò tí ó gbàgbé orísun rẹ̀ yóò gbẹ', en: 'A river that forgets its source will dry up' },
  { yo: 'Ọgbọ́n ju agbára lọ', en: 'Wisdom is greater than strength' },
  { yo: 'Bí a bá ń lọ, bí a bá ń bọ̀, a ó dé', en: 'Going and coming, we shall arrive — persistence lands' },
];
export const TUTOR_QUIZ = [
  { q: '“Ẹ ṣé” means…', options: ['Goodbye', 'Thank you', 'Come here', 'How much?'], answer: 1 },
  { q: 'Which carries a HIGH tone mark?', options: ['à', 'á', 'a', 'ẹ'], answer: 1 },
  { q: '“Ilé” (high ending) means…', options: ['Ground', 'Water', 'House/home', 'Love'], answer: 2 },
  { q: '“Àṣẹ” is spoken to…', options: ['Greet elders', 'Seal a prayer — so be it', 'Ask price', 'Say goodbye'], answer: 1 },
  { q: '“Báwo ni?” asks…', options: ['Where is it?', 'How are you?', 'Who is that?', 'When?'], answer: 1 },
  { q: 'The dotted letter ṣ sounds like…', options: ['s', 'sh', 'ch', 'z'], answer: 1 },
];
const tutorRec = (db, from) => {
  const tutor = store(db).tutor;
  if (!plain(tutor[from])) tutor[from] = { streak: 0, last: '', score: 0,
    scoredDay: '', scoredToday: 0, quiz: null };
  const r = tutor[from];
  // Daily counters (next76): streak +1/day, score ≤5/day,
  // scoredToday ≤5 — 1e12 rendered at face, junk quiz idx crashed
  // the answer door. Exact generated envelopes.
  r.streak = Math.min(3650, Math.max(0, Math.floor(Number(r.streak) || 0)));
  r.score = Math.min(18250, Math.max(0, Math.floor(Number(r.score) || 0)));
  r.scoredToday = Math.min(5, Math.max(0, Math.floor(Number(r.scoredToday) || 0)));
  if (!plain(r.quiz) || !Number.isInteger(r.quiz.idx)
      || r.quiz.idx < 0 || r.quiz.idx >= TUTOR_QUIZ.length)
    r.quiz = null;
  else r.quiz.answered = r.quiz.answered === true;
  if (typeof r.last !== 'string') r.last = '';
  if (typeof r.scoredDay !== 'string') r.scoredDay = '';
  return r;
};
function tutorTouch(ctx) {
  const r = tutorRec(ctx.peace.db, ctx.from), today = lagosDay();
  if (r.last !== today) {
    const gap = r.last ? Math.round((Date.parse(today) - Date.parse(r.last)) / 86400e3) : 0;
    r.streak = gap === 1 ? r.streak + 1 : 1; r.last = today;
  }
  if (r.scoredDay !== today) { r.scoredDay = today; r.scoredToday = 0; }
  return r;
}

// ── Batch 5 item 44: egun archive (private by architecture) ────────
// Family memory is the owner's alone: stored per-person, shown ONLY
// in that person's DM, never in a group, never to a mention. Group
// and other-family reads get the libation words, not the archive.
const egunRec = (db, from) => {
  const egun = store(db).egun;
  if (!plain(egun[from]))
    egun[from] = { kin: [], memorials: [], journal: [] };
  const r = egun[from];
  // Entry junk (next76): null kin internal'd the tree, object
  // names rendered [object Object], junk dates rendered Invalid
  // Date/undefined. Exact generated shapes; real kept.
  const stamp = v => Number.isFinite(v) && v > 0 && v <= Date.now() + 60000;
  r.kin = (Array.isArray(r.kin) ? r.kin : []).filter(k => plain(k)
    && typeof k.name === 'string' && k.name.trim()
    && typeof k.relation === 'string' && k.relation.trim())
    .map(k => ({ name: cleanText(k.name, 60),
      relation: cleanText(k.relation, 30),
      ...(stamp(k.at) ? { at: k.at } : {}) })).slice(0, 30);
  r.memorials = (Array.isArray(r.memorials) ? r.memorials : [])
    .filter(m => plain(m) && typeof m.name === 'string' && m.name.trim()
      && /^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(m.date || ''))
    .map(m => ({ name: cleanText(m.name, 60), date: m.date })).slice(0, 30);
  r.journal = (Array.isArray(r.journal) ? r.journal : [])
    .filter(j => plain(j) && typeof j.text === 'string' && j.text.trim()
      && stamp(j.at))
    .map(j => ({ at: j.at, kind: j.kind === 'story' ? 'story' : 'journal',
      text: cleanText(j.text, 300) })).slice(-50);
  return r;
};
const egunPrivateGate = ctx => ctx.isGroup
  ? R('🕯️ *Ègún archive is private* — family names, memorials and journal never show in a group, even to their owner. Open it in my DM: `.egun tree` there. Here, only the libation words:\n_Àwọn baba wa, àwọn ìyá wa — ẹ má ṣe gbàgbé wa._',
      { buttons: btns([['✨ Ase', '.ase'], ['🪘 The Orisha', '.orisha']]) })
  : null;

// ── Batch 5 item 45: Ifa journal ───────────────────────────────────
// Counsel is reflection, never fixed fate: every cast journals
// (bounded 30), the person records choice + outcome, review counts
// streaks. Language law: no deterministic fate claims, ever.
const ifaJournalOf = (db, from) => {
  const root = store(db).ifaJournal;
  // Entry junk (next76): null entries internal'd journal/review,
  // object odu/choice rendered [object Object]. Exact shapes.
  const list = (Array.isArray(root[from]) ? root[from] : [])
    .filter(e => plain(e) && typeof e.odu === 'string' && e.odu.trim()
      && Number.isFinite(e.at) && e.at > 0 && e.at <= Date.now() + 60000)
    .map(e => ({ at: e.at, odu: cleanText(e.odu, 60),
      question: typeof e.question === 'string' ? cleanText(e.question, 160) : '',
      counsel: typeof e.counsel === 'string' ? cleanText(e.counsel, 300) : '',
      ...(typeof e.choice === 'string' && e.choice
        ? { choice: cleanText(e.choice, 200) } : {}),
      ...(typeof e.outcome === 'string' && e.outcome
        ? { outcome: cleanText(e.outcome, 200) } : {}) }))
    .slice(-30);
  root[from] = list;
  return list;
};
export const IFA_NOT_FATE = 'Reflection, not fixed fate — the cast offers counsel, the choice is yours.';

export const ORISHA_COMMANDS = [
  { name: 'orisha', category: 'yoruba', aliases: ['orisa', 'yoruba'],
    desc: 'The Orisha — pantheon, patron bond/duty/festival/offering, aura (.orisha bond)',
    usage: '.orisha [name] · .orisha patron <name> · .orisha bond|duty|festival|offer <amt> · .orisha aura <name>',
    run: ctx => {
      const [mode, rest] = [ctx.args[0]?.toLowerCase(), ctx.args.slice(1).join(' ')];
      if (mode === 'bond' || mode === 'clan') return bondCard(ctx);
      if (mode === 'duty' || mode === 'festival' || mode === 'offer' || mode === 'offering') {
        const db = store(ctx.peace.db);
        const o = orishaByName(db.patrons[ctx.from] || '');
        if (!o) return bondCard(ctx);
        const t = PATRON_TRAITS[o.id], rec = bondRec(ctx.peace.db, ctx.from, o.id);
        const today = lagosDay(), fest = festivalState(o);
        if (mode === 'festival')
          return R(`🎉 *Festival of ${o.plain}* ${o.emoji} — ${fest.date} (${fest.label}, house calendar; town/family dates vary)\n` +
            `${o.greeting} Colours ${o.colours}; symbol: ${o.symbol}.\n` +
            (fest.live ? 'Festival week: offerings count double bond (cap holds, money still sinks to treasury).'
              : 'Prepare: daily duty + ase keep the bond warm until then.'),
            { buttons: btns([['🕯️ Today\'s duty', '.orisha duty'], ['🪘 Bond', '.orisha bond']]) });
        if (mode === 'duty') {
          if ((ctx.args[1] || '').toLowerCase() !== 'done')
            return R(`🕯️ *Today's Ase obligation — ${o.plain}* ${o.emoji}\n${t.obligation}.\n` +
              (rec.lastDuty === today ? '✅ Already done today — tomorrow brings a new obligation.'
                : 'Do it in the real world, then `.orisha duty done` (+2 bond, once a day).'),
              { buttons: btns([['✅ Duty done', '.orisha duty done'], ['🪘 Bond', '.orisha bond']]) });
          if (rec.lastDuty === today)
            return R(`🕯️ Already done today — the obligation renews tomorrow. Bond ${rec.points}/${BOND_CAP}, buff +${patronBuffPct(ctx.peace.db, ctx.from)}%.`,
              { buttons: btns([['✨ Daily ase', '.ase'], ['🪘 Bond', '.orisha bond']]) });
          rec.lastDuty = today;
          rec.points = Math.min(BOND_CAP, rec.points + 2);
          return R(`🕯️ *Duty done — àṣẹ.* Bond with ${o.plain} ${rec.points}/${BOND_CAP}, buff +${patronBuffPct(ctx.peace.db, ctx.from)}% (cap +${BUFF_CAP_PCT}%).\n_${o.greeting}_`,
            { buttons: btns([['✨ Daily ase', '.ase'], ['🪘 Bond', '.orisha bond']]) });
        }
        // offering: treasury sink, once/day, bounded, never returned
        const amt = Math.floor(Number(String(rest).replace(/[^0-9]/g, '')) || 0);
        if (rec.lastOffer === today)
          return R(`🪙 Already offered today — one offering a day keeps it devotion, not farming. Nothing charged. Bond ${rec.points}/${BOND_CAP}.`,
            { buttons: btns([['🕯️ Today\'s duty', '.orisha duty'], ['🪘 Bond', '.orisha bond']]) });
        if (amt < 100 || amt > 1_000_000)
          return R(`🪙 *Offering to ${o.plain}* — \`.orisha offer <100–1000000>\` from your wallet. It sinks to the treasury (ledgered), builds bond${fest.live ? ' double this festival week' : ''}, and never comes back as money.`,
            { buttons: btns([['🪙 Offer ₦10,000', '.orisha offer 10000'], ['🪘 Bond', '.orisha bond']]) });
        if (!ctx.u || (ctx.u.wallet || 0) < amt)
          return R(`🪙 Offering ${fmtN(amt)} needs that much in your pocket (wallet ${fmtN(ctx.u?.wallet)}). Nothing charged — devotion is never debt.`,
            { buttons: btns([['💰 Wallet', '.wallet'], ['🪘 Bond', '.orisha bond']]) });
        ctx.u.wallet -= amt;
        treasuryIn(ctx.peace.db, amt, { kind: 'offering', from: ctx.from,
          detail: `${o.id} offering (sink)` });
        rec.lastOffer = today; rec.offers = (rec.offers || 0) + 1;
        const gain = (amt >= 100000 ? 3 : amt >= 10000 ? 2 : 1) * (fest.live ? 2 : 1);
        rec.points = Math.min(BOND_CAP, rec.points + gain);
        return R(`🪙 *Offering received* — ${fmtN(amt)} to the treasury sink (ledgered, never minted back). Bond with ${o.plain} +${gain} → ${rec.points}/${BOND_CAP}, buff +${patronBuffPct(ctx.peace.db, ctx.from)}%.\n_${o.greeting}_`,
          { buttons: btns([['🪘 Bond', '.orisha bond'], ['✨ Daily ase', '.ase']]) });
      }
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
      if (mode === 'page') return pantheonCard(ctx, Number(rest) || 1);
      const o = orishaByName(ctx.arg);
      return o ? detailCard(o) : pantheonCard(ctx);
    } },
  { name: 'oriki', category: 'yoruba', aliases: ['praise'],
    desc: 'Oriki praise — text, voice note, call & response (.oriki audio shango)',
    usage: '.oriki [orisha] · .oriki audio <orisha> · .oriki call <orisha>',
    run: ctx => {
      const mode = (ctx.args[0] || '').toLowerCase();
      if (mode === 'audio' || mode === 'voice' || mode === 'call') {
        const o = orishaByName(ctx.args.slice(1).join(' ')) ||
          orishaByName(store(ctx.peace.db).patrons[ctx.from] || '') || ORISHA[0];
        const line = o.oriki[0];
        const [yo, meaning] = line.split(' — ');
        if (mode === 'call')
          return R(`📣 *Call & response — ${o.plain}* ${o.emoji}\n` +
            `🗣️ Call: _${o.greeting}_\n👥 Response: _Àṣẹ! Àṣẹ! Àṣẹ!_\n` +
            `🗣️ Call: _${yo}_\n👥 Response: _${o.greeting}_\n` +
            `Meaning: ${meaning || o.domain}. Pronounce: ${PRONOUNCE[o.id]}.`,
            { buttons: btns([[`🎙️ Hear ${o.plain} oriki`, `.oriki audio ${o.id}`],
              [`${o.emoji} About ${o.plain}`, `.orisha ${o.id}`]]) });
        const gate = orikiAudioGate(ctx.peace.db, ctx.from);
        if (!gate.ok)
          return R(`🎙️ Oriki voice queue limit — ${gate.why}. Text praise meanwhile:\n_${yo}_\n“${meaning || o.domain}”`,
            { buttons: btns([[`📣 Call & response`, `.oriki call ${o.id}`],
              ['📜 Read oriki', `.oriki ${o.id}`]]) });
        return R(`🎙️ *Oríkì ${o.plain}* voice note coming (16kHz opus, ${o.id === 'shango' ? 'Shango lightning' : 'Galaxy'} waveform, queue #${gate.position}).\n` +
          `_${yo}_\nMeaning: ${meaning || o.domain}.\nPronounce: ${PRONOUNCE[o.id]}.\n` +
          `Call: _${o.greeting}_ → Response: _Àṣẹ!_`,
          { buttons: btns([[`📣 Call & response`, `.oriki call ${o.id}`],
              [`${o.emoji} About ${o.plain}`, `.orisha ${o.id}`]]),
            action: { type: 'orikiAudio', orisha: o.id,
              text: `${o.greeting} ${yo}`.slice(0, 200),
              design: o.id === 'shango' ? 'shango' : 'galaxy' } });
      }
      const o = orishaByName(ctx.arg) || pick(ctx, ORISHA);
      return R(`📜 *Oríkì ${o.name}* ${o.emoji}\n_${o.greeting}_\n\n${o.oriki.map(l => `• ${l}`).join('\n')}\n\n` +
        `Praise is how the Orisha are greeted and remembered. Hear it: \`.oriki audio ${o.id}\``,
        { buttons: btns([[`🎙️ Hear ${o.plain}`, `.oriki audio ${o.id}`],
          [`${o.emoji} About ${o.plain}`, `.orisha ${o.id}`], ['📜 Another oriki', '.oriki']]) });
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
    desc: 'Cast Ifa + journal: counsel, your choice, outcome, review (.ifa journal)',
    usage: '.ifa [question] · .ifa journal|choice <text>|outcome <text>|review',
    run: ctx => {
      const mode = (ctx.args[0] || '').toLowerCase();
      const journal = ifaJournalOf(ctx.peace.db, ctx.from);
      if (mode === 'journal' || mode === 'review' || mode === 'choice' || mode === 'outcome') {
        const rest = cleanText(ctx.args.slice(1).join(' '), 200);
        if (mode === 'choice' || mode === 'outcome') {
          const last = journal[journal.length - 1];
          if (!last) return R('🔮 No cast in your journal yet — `.ifa <question>` casts and journals it, then your choice/outcome attach here.',
            { buttons: btns([['🔮 Cast Ifa', '.ifa'], ['🪘 The Orisha', '.orisha']]) });
          if (!rest) return R(`🔮 Usage: .ifa ${mode} <your words> — recorded against *${last.odu}*, reflection only.`,
            { buttons: btns([['📖 Journal', '.ifa journal']]) });
          last[mode] = rest; last[mode + 'At'] = Date.now();
          return R(`🔮 *${mode === 'choice' ? 'Choice' : 'Outcome'} journalled* against ${last.odu}: “${rest}”\n${IFA_NOT_FATE}`,
            { buttons: btns([['📖 Journal', '.ifa journal'], ['🔮 Review', '.ifa review']]) });
        }
        if (!journal.length)
          return R('🔮 *Ifa journal* — empty. `.ifa <question>` casts, journals the counsel, and you record choice + outcome. Reflection, not fixed fate.',
            { buttons: btns([['🔮 Cast Ifa', '.ifa'], ['✨ Ase', '.ase']]) });
        if (mode === 'review') {
          const days = new Set(journal.map(e => lagosDay(e.at)));
          const closed = journal.filter(e => e.outcome).length;
          return R(`🔮 *Ifa review* — ${journal.length} cast(s) journalled over ${days.size} day(s), ${closed} with outcomes recorded, streak of reflection ${days.size} day(s) total.\n` +
            `Latest: *${journal[journal.length - 1].odu}*${journal[journal.length - 1].choice ? ` · choice “${journal[journal.length - 1].choice}”` : ' · no choice recorded yet'}\n${IFA_NOT_FATE}`,
            { buttons: btns([['📖 Journal', '.ifa journal'], ['🔮 Cast again', '.ifa']]) });
        }
        return R(`🔮 *Ifa journal* (latest ${Math.min(5, journal.length)} of ${journal.length})\n` +
          journal.slice(-5).reverse().map(e =>
            `• ${lagosDay(e.at)} *${e.odu}*${e.question ? ` — “${e.question}”` : ''}` +
            `${e.choice ? `\n  choice: ${e.choice}` : ''}${e.outcome ? `\n  outcome: ${e.outcome}` : ''}`).join('\n') +
          `\n${IFA_NOT_FATE}`,
          { buttons: btns([['🔮 Review', '.ifa review'], ['🔮 Cast again', '.ifa']]) });
      }
      const { marks, odu, principal } = castIfa(ctx.peace?.rng || Math.random);
      const leg = m => m.map(x => (x === 1 ? '│' : '││')).join('  ');
      journal.push({ at: Date.now(), odu: odu.name,
        question: cleanText(ctx.arg, 160), counsel: odu.counsel });
      while (journal.length > 30) journal.shift();
      return R(`🔮 *Ìfá — the cast*${ctx.arg ? `\n❓ ${cleanText(ctx.arg, 160)}` : ''}\n\n` +
        `${leg(marks.slice(0, 4))}\n${leg(marks.slice(4))}\n\n` +
        `📖 Odu: *${odu.name}*${principal ? ' (principal odu)' : ''}\n${odu.meaning}.\n` +
        `🧭 Counsel: ${odu.counsel}\n📖 Journalled — record yours: \`.ifa choice <words>\`, later \`.ifa outcome <words>\`.\n` +
        `_Àbọrú, àbọyè — ${IFA_NOT_FATE}_`,
        { buttons: btns([['📖 Journal', '.ifa journal'], ['🔮 Cast again', '.ifa'], ['✨ Ase', '.ase']]) });
    } },
  { name: 'ase', category: 'yoruba', aliases: ['ashe'],
    desc: 'Daily ase — blessing and patron bond streak',
    usage: '.ase',
    run: ctx => {
      const db = store(ctx.peace.db);
      const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Lagos' });
      if (!plain(db.ase[ctx.from]))
        db.ase[ctx.from] = { streak: 0, last: '' };
      const rec = db.ase[ctx.from];
      rec.streak = Math.min(3650, Math.max(0, Math.floor(Number(rec.streak) || 0)));
      if (typeof rec.last !== 'string') rec.last = '';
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
    desc: 'Egun — private family archive, memorials, libation journal (.egun tree in DM)',
    usage: '.egun [name] · DM: .egun kin add <name> <relation> · .egun tree|memorial <name> <MM-DD>|memorials|journal <text>|story <text>',
    run: ctx => {
      const mode = (ctx.args[0] || '').toLowerCase();
      const archiveModes = ['kin', 'tree', 'memorial', 'memorials', 'journal', 'story', 'privacy'];
      if (!archiveModes.includes(mode))
        return R(`🕯️ *Ègún — the ancestors*\n\n` +
          (ctx.arg ? `We remember *${cleanText(ctx.arg, 60)}* today. ` : 'We remember those who walked before us. ') +
          `Pour a little water, speak their names aloud, and let memory be the libation.\n\n` +
          `_Àwọn baba wa, àwọn ìyá wa — ẹ má ṣe gbàgbé wa._\n“Our fathers, our mothers — do not forget us, as we do not forget you.”\n\n` +
          `Your private family archive (kin, memorial dates, libation journal) lives in my DM — never shown in a group: \`.egun tree\` there.`,
          { buttons: btns([['✨ Ase', '.ase'], ['🪘 The Orisha', '.orisha'], ['📜 Oriki', '.oriki']]) });
      const gate = egunPrivateGate(ctx);
      if (gate) return gate;
      // DM only from here, and only ever ctx.from's own archive —
      // mentions are ignored by design (other-family leak closed).
      const rec = egunRec(ctx.peace.db, ctx.from);
      const rest = ctx.args.slice(1);
      if (mode === 'privacy')
        return R('🕯️ *Egun privacy* — private, owner-controlled, always: your archive shows only in your DM with me, never in a group, never to anyone who mentions you. There is no group-share switch to leak through.',
          { buttons: btns([['🌳 Family tree', '.egun tree'], ['✨ Ase', '.ase']]) });
      if (mode === 'kin') {
        if ((rest[0] || '').toLowerCase() !== 'add' || rest.length < 2)
          return R(`🕯️ *Kin* (${rec.kin.length}/30, private)${rec.kin.length ? '\n' + rec.kin.map(k => `• ${k.name} — ${k.relation}`).join('\n') : ' — none yet.'}\nAdd: \`.egun kin add <name> <relation>\``,
            { buttons: btns([['🌳 Family tree', '.egun tree']]) });
        if (rec.kin.length >= 30)
          return R('🕯️ Kin archive full (30, bounded) — the tree holds what memory can tend.', { buttons: btns([['🌳 Family tree', '.egun tree']]) });
        const relation = cleanText(rest[rest.length - 1], 30);
        const name = cleanText(rest.slice(1, -1).join(' ') || rest[1], 60);
        rec.kin.push({ name, relation, at: Date.now() });
        return R(`🕯️ *${name}* (${relation}) added to your private family archive. Honoured here, shown nowhere else.`,
          { buttons: btns([['🌳 Family tree', '.egun tree'], ['🕯️ Memorials', '.egun memorials']]) });
      }
      if (mode === 'memorial') {
        const date = rest[rest.length - 1] || '';
        const name = cleanText(rest.slice(0, -1).join(' '), 60);
        if (!/^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(date) || !name)
          return R('🕯️ Usage: `.egun memorial <name> <MM-DD>` — the day you pour libation and speak their name.',
            { buttons: btns([['🕯️ Memorials', '.egun memorials']]) });
        if (rec.memorials.length >= 30)
          return R('🕯️ Memorial archive full (30, bounded).', { buttons: btns([['🕯️ Memorials', '.egun memorials']]) });
        rec.memorials.push({ name, date });
        return R(`🕯️ Memorial set — *${name}*, every ${date}. Private to you; I will name it here in DM as it nears.`,
          { buttons: btns([['🕯️ Memorials', '.egun memorials'], ['🌳 Family tree', '.egun tree']]) });
      }
      if (mode === 'memorials') {
        const today = lagosDay().slice(5);
        const rows = [...rec.memorials].sort((a, b) => a.date.localeCompare(b.date))
          .map(m => `• ${m.date} — ${m.name}${m.date === today ? ' 🕯️ TODAY — pour libation, speak the name' : ''}`);
        return R(`🕯️ *Memorial dates* (private)\n${rows.join('\n') || 'None yet — `.egun memorial <name> <MM-DD>`'}`,
          { buttons: btns([['🌳 Family tree', '.egun tree'], ['✨ Ase', '.ase']]) });
      }
      if (mode === 'journal' || mode === 'story') {
        const text = cleanText(rest.join(' '), 300);
        if (!text)
          return R(`🕯️ *Libation journal* (${rec.journal.length}/50, private)${rec.journal.length ? '\n' + rec.journal.slice(-5).map(j => `• ${lagosDay(j.at)} ${j.text}`).join('\n') : ' — empty.'}\nWrite: \`.egun journal <words>\` · ancestor story: \`.egun story <words>\``,
            { buttons: btns([['🌳 Family tree', '.egun tree']]) });
        rec.journal.push({ at: Date.now(), kind: mode, text });
        while (rec.journal.length > 50) rec.journal.shift();
        return R(`🕯️ ${mode === 'story' ? 'Ancestor story' : 'Libation journal'} kept — private, yours alone. Memory is the road kept open.`,
          { buttons: btns([['🌳 Family tree', '.egun tree'], ['🕯️ Memorials', '.egun memorials']]) });
      }
      // tree
      return R(`🌳 *Your family tree* (private archive — DM only)\n` +
        (rec.kin.length ? rec.kin.map(k => `• ${k.name} — ${k.relation}`).join('\n') : 'No kin yet — `.egun kin add <name> <relation>`') +
        `\n🕯️ Memorials: ${rec.memorials.length} · 📖 Journal entries: ${rec.journal.length}\n` +
        `_Àwọn baba wa, àwọn ìyá wa — ẹ má ṣe gbàgbé wa._`,
        { buttons: btns([['🕯️ Memorials', '.egun memorials'], ['📖 Journal', '.egun journal'], ['✨ Ase', '.ase']]) });
    } },
  { name: 'koyoruba', category: 'yoruba', aliases: ['koyo'],
    desc: 'Kọ́ Yorùbá tutor — tonal marks, proverbs, conversation, quiz, streak',
    usage: '.koyoruba [lesson|proverb|talk|quiz|answer <A-D>|correct <words>|streak]',
    run: ctx => {
      const r = tutorTouch(ctx);
      const mode = (ctx.args[0] || 'lesson').toLowerCase();
      const dayIdx = Math.floor(Date.parse(lagosDay()) / 86400e3);
      if (mode === 'proverb') {
        const pr = TUTOR_PROVERBS[Math.abs(dayIdx) % TUTOR_PROVERBS.length];
        return R(`📜 *Òwe — Yoruba proverb*\n_${pr.yo}_\n“${pr.en}”\nStreak day ${r.streak} · score ${r.score} (learning points, never money).`,
          { buttons: btns([['🎓 Today\'s lesson', '.koyoruba'], ['❓ Quiz', '.koyoruba quiz']]) });
      }
      if (mode === 'talk')
        return R(`🗣️ *Conversation — greeting an elder*\n` +
          `• Ẹ n lẹ — Hello (respectful)\n• Báwo ni? — How are you?\n• Mo wà dáadáa, ẹ ṣé — I am well, thank you\n` +
          `• Orúkọ mi ni… — My name is…\n• Ó dára, a ó rí ara wa — Good, we shall see each other\n` +
          `Tone tip: á rises, à falls, plain a stays level — the marks ARE the melody. Say it aloud, then check marks: \`.koyoruba correct bawo ni\``,
          { buttons: btns([['🎓 Lesson', '.koyoruba'], ['❓ Quiz', '.koyoruba quiz']]) });
      if (mode === 'quiz') {
        if (r.scoredToday >= 5)
          return R(`❓ Quiz rest — 5 scored questions today is the anti-farm cap. Score ${r.score}, streak day ${r.streak}. Tomorrow, fresh questions.`,
            { buttons: btns([['🎓 Lesson', '.koyoruba'], ['📜 Proverb', '.koyoruba proverb']]) });
        const idx = Math.abs(dayIdx + r.scoredToday) % TUTOR_QUIZ.length;
        const q = TUTOR_QUIZ[idx];
        r.quiz = { idx, answered: false };
        return R(`❓ *Yoruba quiz* (scored ${r.scoredToday}/5 today)\n${q.q}\n` +
          q.options.map((o, i) => `${'ABCD'[i]}) ${o}`).join('\n') +
          `\nAnswer: \`.koyoruba answer A\` — one scored try per question.`,
          { buttons: btns([['🅰️ Answer A', '.koyoruba answer A'],
            ['🅱️ Answer B', '.koyoruba answer B'], ['🎓 Lesson', '.koyoruba']]) });
      }
      if (mode === 'answer') {
        const letter = (ctx.args[1] || '').toUpperCase();
        if (!r.quiz || r.quiz.answered)
          return R('❓ No open quiz — already answered or none started. `.koyoruba quiz` opens one (one scored try each, anti-farm).',
            { buttons: btns([['❓ Quiz', '.koyoruba quiz'], ['🎓 Lesson', '.koyoruba']]) });
        if (!'ABCD'.includes(letter) || letter.length !== 1)
          return R('❓ Answer with one letter: `.koyoruba answer A`', { buttons: btns([['❓ Quiz', '.koyoruba quiz']]) });
        const q = TUTOR_QUIZ[r.quiz.idx];
        r.quiz.answered = true; r.scoredToday++;
        const right = 'ABCD'.indexOf(letter) === q.answer;
        if (right) r.score++;
        return R(right
          ? `✅ Correct! +1 score (now ${r.score}) · streak day ${r.streak}. Àṣẹ — the tones are landing.`
          : `🌱 Not quite — answer was ${'ABCD'[q.answer]}) ${q.options[q.answer]}. Score ${r.score}, streak day ${r.streak}. The marks teach by trying.`,
          { buttons: btns([['❓ Next quiz', '.koyoruba quiz'], ['🎓 Lesson', '.koyoruba']]) });
      }
      if (mode === 'correct') {
        const said = cleanText(ctx.args.slice(1).join(' '), 80).toLowerCase();
        const hit = TUTOR_WORDS.find(w => w.plain === said) ||
          TUTOR_WORDS.find(w => said && w.plain.startsWith(said.split(' ')[0]));
        if (!hit)
          return R(`🎓 Tonal correction knows: ${TUTOR_WORDS.map(w => w.plain).join(' · ')}\nTry \`.koyoruba correct bawo ni\` — text-based correction, voice practice via \`.oriki audio\` listening.`,
            { buttons: btns([['🎓 Lesson', '.koyoruba'], ['🗣️ Conversation', '.koyoruba talk']]) });
        return R(`🎓 *${hit.yo}* — ${hit.en}\nTone marks: ${hit.tone}.\nYou wrote “${said}” — with marks it sings: *${hit.yo}*.`,
          { buttons: btns([['❓ Quiz', '.koyoruba quiz'], ['🗣️ Conversation', '.koyoruba talk']]) });
      }
      if (mode === 'streak')
        return R(`🔥 *Yoruba streak* — day ${r.streak} · score ${r.score} · scored today ${r.scoredToday}/5 (anti-farm cap).\nSmall daily tones beat one big cram.`,
          { buttons: btns([['🎓 Lesson', '.koyoruba'], ['❓ Quiz', '.koyoruba quiz']]) });
      const w = TUTOR_WORDS[Math.abs(dayIdx) % TUTOR_WORDS.length];
      return R(`🎓 *Kọ́ Yorùbá — today's lesson* (streak day ${r.streak})\n` +
        `*${w.yo}* — ${w.en}\nTone: ${w.tone}.\n` +
        `Marks: á high · à low · a mid · ẹ/ọ open vowels · ṣ = sh.\n` +
        `More: \`.koyoruba talk\` conversation · \`.koyoruba proverb\` òwe · \`.koyoruba quiz\` · \`.koyoruba correct bawo ni\``,
        { buttons: btns([['❓ Quiz', '.koyoruba quiz'], ['🗣️ Conversation', '.koyoruba talk'],
          ['📜 Proverb', '.koyoruba proverb']]) });
    } },

];

// Sticker-pack art: own galaxy assets, Orisha-labelled (see
// stickerpacks.js PACKS 'orisha') — thunder/iron/river/ocean symbols
// over the house galaxy art, peacethefirst standing as Shango.
export const ORISHA_PACK_ART = 'assets/cards/breakthrough-lotus.jpg';
export const orishaArtExists = () => fs.existsSync(new URL('../' + ORISHA_PACK_ART, import.meta.url));
