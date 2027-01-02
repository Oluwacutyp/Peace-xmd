// Novel card families + lore (split from novelsystems.js, audit
// novel split): pure, zero-dep — family mapping for the 3,049
// novel commands and hash-rotated narration templates. The
// command bodies stay in novelsystems (lazy-loaded whole);
// this slice loads with the registry without the 7MB module.
export const NOVEL_CARD_FAMILIES = ['forgery', 'dissent', 'lock',
  'forfeit', 'reprieve', 'royalty', 'reunion', 'resonance', 'sunset',
  'claim', 'ultimate', 'endowment', 'release', 'graduation',
  'dividend', 'yield', 'panel', 'buyback', 'sect', 'mission',
  'enlighten', 'fame', 'hunger', 'moon', 'vault', 'blood', 'qi',
  'pack', 'pet', 'pill', 'guild', 'heir', 'regent', 'stable',
  'patent', 'hunter', 'treaty', 'regalia', 'jianghu'];
const NOVEL_ROOTS = NOVEL_CARD_FAMILIES.slice(0, 18);
const NOVEL_THEMES = [
  [/pet|beast|companion/, 'pet'],
  [/pill|poison|antidote|recipe/, 'pill'],
  [/stable|mount|league|household/, 'stable'],
  [/patent|vaccine/, 'patent'],
  [/hunter|bounty/, 'hunter'],
  [/treaty/, 'treaty'],
  [/regalia|provenance|relic/, 'regalia'],
  [/heir|reincarnat|pastlife|rival/, 'heir'],
  [/mayor|regent|decree|tax|settlement|citizen/, 'regent'],
  [/guild|raid|faction/, 'guild'],
  [/precedent|dissent/, 'dissent'],
  [/auction|consignment/, 'buyback'],
  [/trait|death/, 'blood'],
  [/sect|disciple|exam|elder|knight/, 'sect'],
  [/mission|quest/, 'mission'],
  [/enlighten|comprehension/, 'enlighten'],
  [/manual|merit|vault|library/, 'vault'],
  [/fame|ladder|rating|title/, 'fame'],
  [/hunger/, 'hunger'], [/moon/, 'moon'],
  [/blood|soul/, 'blood'],
  [/pack|chess/, 'pack'],
  [/qi|core|absorb|stage|evol|ascension|spirittree|tide|mutation|curse|world/, 'qi']];
export const novelCardFile = input => {
  const t = String(input || '').toLowerCase().slice(0, 200);
  const first = t.split(/[^a-z]+/).filter(Boolean)[0] || '';
  let fam = NOVEL_ROOTS.find(r => first === r || first.startsWith(r));
  if (!fam) for (const [re, id] of NOVEL_THEMES)
    if (re.test(first)) { fam = id; break; }
  if (!fam) for (const [re, id] of NOVEL_THEMES)
    if (re.test(t)) { fam = id; break; }
  if (!fam) fam = NOVEL_ROOTS.find(r => t.includes(r)) || 'jianghu';
  return `novelsystems/${fam}.jpg`;
};
// Per-command composed card (own name + seeded scene, family
// palette); the family-hall JPEG is only the fallback now.

export const novelSysLore = o => {
  const name = String(o.cmdName || 'novel').slice(0, 40);
  const title = String(o.title || name).toLowerCase().slice(0, 90);
  let h = 0; for (const c of name) h = (h * 31 + c.codePointAt(0)) >>> 0;
  const tales = [
    `Old clerks still whisper of the ${title} — every stone that moves here leaves a name in the ledger.`,
    `The ${title} began as a dare between rival halls; now the whole jianghu watches its pools.`,
    `Lanterns burn late over the ${title}, where precedents are cited like swords are drawn.`,
    `They say the ${title} remembers every holder — compound wisely, and it remembers you kindly.`,
    `In the ${title}, royalties flow to the patient and precedents crown the bold.`,
    `A single close in the ${title} can echo for a season; the skim always tells the story.`];
  return { story: tales[h % tales.length].slice(0, 180),
    art: `.imagine photorealistic ${title} scene, ancient sect auction hall, glowing spirit stones, cinematic lantern light`.slice(0, 200) };
};
