// Shared rotating content banks, game helpers, and tiered math generator.
// Uses a per-scope shuffled bag stored on db.poolBags so consecutive rounds
// rotate cleanly without back-to-back repeats across all chat games & fun.

export function drawFromPool(peace, key, pool) {
  if (!Array.isArray(pool) || !pool.length) return undefined;
  if (pool.length === 1) return pool[0];
  const rng = peace?.rng || Math.random;
  let bags = null;
  if (peace?.db) {
    if (!peace.db.poolBags || typeof peace.db.poolBags !== 'object'
        || Array.isArray(peace.db.poolBags)) peace.db.poolBags = {};
    bags = peace.db.poolBags;
  }
  let state = bags ? bags[key] : null;
  if (!state || typeof state !== 'object' || Array.isArray(state)
      || !Array.isArray(state.order)) {
    state = { order: [], last: -1 };
    if (bags) bags[key] = state;
  }
  state.order = [...new Set(state.order.filter(i =>
    Number.isInteger(i) && i >= 0 && i < pool.length))];
  if (!Number.isInteger(state.last) || state.last < -1
      || state.last >= pool.length) state.last = -1;
  if (!state.order.length || state.order.some(i => i >= pool.length)) {
    const order = pool.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    if (order[0] === state.last && order.length > 1) {
      const swap = 1 + Math.floor(rng() * (order.length - 1));
      [order[0], order[swap]] = [order[swap], order[0]];
    }
    state.order = order;
  }
  const idx = state.order.shift();
  state.last = idx;
  return pool[idx];
}

export const HANG_WORDS = [
  // Original words preserved
  { word: 'elephant', cat: 'Animal' }, { word: 'computer', cat: 'Tech' },
  { word: 'football', cat: 'Sport' }, { word: 'chocolate', cat: 'Food' },
  { word: 'universe', cat: 'Space' }, { word: 'mountain', cat: 'Nature' },
  // Expanded bank
  { word: 'panther', cat: 'Animal' }, { word: 'dolphin', cat: 'Animal' },
  { word: 'crocodile', cat: 'Animal' }, { word: 'scorpion', cat: 'Animal' },
  { word: 'falcon', cat: 'Animal' }, { word: 'butterfly', cat: 'Animal' },
  { word: 'algorithm', cat: 'Tech' }, { word: 'keyboard', cat: 'Tech' },
  { word: 'database', cat: 'Tech' }, { word: 'satellite', cat: 'Tech' },
  { word: 'firewall', cat: 'Tech' }, { word: 'bluetooth', cat: 'Tech' },
  { word: 'processor', cat: 'Tech' }, { word: 'terminal', cat: 'Tech' },
  { word: 'volcano', cat: 'Nature' }, { word: 'lightning', cat: 'Nature' },
  { word: 'tsunami', cat: 'Nature' }, { word: 'hurricane', cat: 'Nature' },
  { word: 'glacier', cat: 'Nature' }, { word: 'waterfall', cat: 'Nature' },
  { word: 'jollof', cat: 'Food' }, { word: 'shawarma', cat: 'Food' },
  { word: 'avocado', cat: 'Food' }, { word: 'pineapple', cat: 'Food' },
  { word: 'spaghetti', cat: 'Food' }, { word: 'cinnamon', cat: 'Food' },
  { word: 'shinobi', cat: 'Anime' }, { word: 'samurai', cat: 'Anime' },
  { word: 'alchemist', cat: 'Anime' }, { word: 'grimoire', cat: 'Anime' },
  { word: 'katana', cat: 'Anime' }, { word: 'tournament', cat: 'Gaming' },
  { word: 'dungeon', cat: 'Gaming' }, { word: 'champion', cat: 'Gaming' },
  { word: 'labyrinth', cat: 'Gaming' }, { word: 'treasure', cat: 'Gaming' },
  { word: 'phoenix', cat: 'Myth' }, { word: 'griffin', cat: 'Myth' },
  { word: 'valkyrie', cat: 'Myth' }, { word: 'obsidian', cat: 'Science' },
  { word: 'molecule', cat: 'Science' }, { word: 'nebula', cat: 'Space' },
];

export const GALLOWS = [
  '```\n +---+\n |   |\n     |\n     |\n     |\n     |\n=======\n```',
  '```\n +---+\n |   |\n O   |\n     |\n     |\n     |\n=======\n```',
  '```\n +---+\n |   |\n O   |\n |   |\n     |\n     |\n=======\n```',
  '```\n +---+\n |   |\n O   |\n/|   |\n     |\n     |\n=======\n```',
  '```\n +---+\n |   |\n O   |\n/|\\  |\n     |\n     |\n=======\n```',
  '```\n +---+\n |   |\n O   |\n/|\\  |\n/    |\n     |\n=======\n```',
  '```\n +---+\n |   |\n X   |\n/|\\  |\n/ \\  |\n     |\n=======\n```',
];

export const renderGallows = wrong => GALLOWS[Math.min(GALLOWS.length - 1, Math.max(0, wrong))];

export const SCRAMBLE_CONFIG = {
  easy:   { label: 'Easy',   durationMs: 60_000, minPrize: 5_000,  maxPrize: 15_000,
    words: ['peace', 'lagos', 'tiger', 'flame', 'blade', 'cloud', 'music', 'storm', 'crown', 'stone',
      'pearl', 'frost', 'spark', 'river', 'dream', 'magic', 'heart', 'smile', 'bread', 'eagle'] },
  medium: { label: 'Medium', durationMs: 75_000, minPrize: 8_000,  maxPrize: 25_000,
    words: ['diamond', 'victory', 'kingdom', 'thunder', 'warrior', 'phoenix', 'phantom', 'crystal',
      'fortune', 'horizon', 'lanthorn', 'lantern', 'compass', 'eclipse', 'emerald', 'journey',
      'mystery', 'captain', 'gravity', 'tornado', 'citadel', 'harvest'].filter(w => w !== 'lanthorn') },
  hard:   { label: 'Hard',   durationMs: 90_000, minPrize: 12_000, maxPrize: 45_000,
    words: ['whatsapp', 'economy', 'labyrinth', 'cultivation', 'breakthrough', 'chronicle',
      'constellation', 'lightning', 'blacksmith', 'alchemist', 'mercenary', 'tournament',
      'adventure', 'revolution', 'architecture', 'obsidian', 'sanctuary', 'sovereign'] },
};

export const ALL_SCRAMBLE_WORDS = [
  ...SCRAMBLE_CONFIG.easy.words,
  ...SCRAMBLE_CONFIG.medium.words,
  ...SCRAMBLE_CONFIG.hard.words,
];

export function scrambleWord(word, rng = Math.random) {
  const chars = [...word];
  if (new Set(chars).size < 2) return word;
  for (let attempt = 0; attempt < 8; attempt++) {
    const arr = [...chars];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    const mixed = arr.join('');
    if (mixed !== word) return mixed;
  }
  return [...chars].reverse().join('');
}

export function computeSpeedPrize(elapsedMs, durationMs, minPrize, maxPrize) {
  const ratio = Math.max(0, Math.min(1, 1 - (elapsedMs / Math.max(1, durationMs))));
  return Math.round(minPrize + (maxPrize - minPrize) * ratio);
}

export const TRIVIA_BANK = [
  { cat: 'Geography', q: 'Capital of Nigeria?', o: ['Lagos', 'Abuja', 'Kano', 'Ibadan'], a: 1 },
  { cat: 'Science', q: 'Chemical symbol for gold?', o: ['Gd', 'Go', 'Au', 'Ag'], a: 2 },
  { cat: 'Sports', q: 'How many players in a football team on the pitch?', o: ['9', '10', '11', '12'], a: 2 },
  { cat: 'Space', q: 'Largest planet in our solar system?', o: ['Saturn', 'Jupiter', 'Neptune', 'Earth'], a: 1 },
  { cat: 'Science', q: 'What gas do plants absorb during photosynthesis?', o: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Helium'], a: 2 },
  { cat: 'Geography', q: 'Which river is the longest in Africa?', o: ['Niger', 'Congo', 'Nile', 'Zambezi'], a: 2 },
  { cat: 'Tech', q: 'What does CPU stand for?', o: ['Central Processing Unit', 'Computer Power Unit', 'Core Program Utility', 'Control Panel Unit'], a: 0 },
  { cat: 'Anime', q: 'In Naruto, what is the name of Naruto’s signature cloning jutsu?', o: ['Rasengan', 'Shadow Clone Jutsu', 'Chidori', 'Tsukuyomi'], a: 1 },
  { cat: 'Anime', q: 'Who is the author of One Piece?', o: ['Masashi Kishimoto', 'Tite Kubo', 'Eiichiro Oda', 'Akira Toriyama'], a: 2 },
  { cat: 'Anime', q: 'In Fullmetal Alchemist, what law governs alchemy?', o: ['Conservation of Qi', 'Equivalent Exchange', 'Shadow Balance', 'Iron Pact'], a: 1 },
  { cat: 'Science', q: 'How many bones does an adult human body have?', o: ['186', '206', '226', '246'], a: 1 },
  { cat: 'Space', q: 'Which planet is known as the Red Planet?', o: ['Venus', 'Mars', 'Mercury', 'Jupiter'], a: 1 },
  { cat: 'Geography', q: 'Which country has the most natural lakes?', o: ['Brazil', 'Russia', 'Canada', 'USA'], a: 2 },
  { cat: 'Music', q: 'Who pioneered the Afrobeat genre in Nigeria?', o: ['Fela Kuti', 'Burna Boy', 'Wizkid', 'King Sunny Ade'], a: 0 },
  { cat: 'History', q: 'In what year did Nigeria gain independence?', o: ['1957', '1960', '1963', '1966'], a: 1 },
  { cat: 'Tech', q: 'Which language runs natively in web browsers?', o: ['Python', 'Java', 'JavaScript', 'C++'], a: 2 },
  { cat: 'Science', q: 'What is the hardest naturally occurring mineral?', o: ['Quartz', 'Topaz', 'Diamond', 'Corundum'], a: 2 },
  { cat: 'Sports', q: 'How many rings are on the Olympic flag?', o: ['4', '5', '6', '7'], a: 1 },
  { cat: 'Geography', q: 'What is the capital of Japan?', o: ['Osaka', 'Kyoto', 'Tokyo', 'Nagoya'], a: 2 },
  { cat: 'Science', q: 'Which organ pumps blood through the human body?', o: ['Lungs', 'Liver', 'Heart', 'Kidney'], a: 2 },
  { cat: 'Gaming', q: 'Which game features Creepers and the Ender Dragon?', o: ['Roblox', 'Minecraft', 'Terraria', 'Fortnite'], a: 1 },
  { cat: 'Space', q: 'How long does light take to travel from the Sun to Earth?', o: ['8 seconds', '8 minutes', '80 minutes', '8 hours'], a: 1 },
  { cat: 'Geography', q: 'Which ocean is the largest on Earth?', o: ['Atlantic', 'Indian', 'Arctic', 'Pacific'], a: 3 },
  { cat: 'Science', q: 'What is the boiling point of water at sea level (°C)?', o: ['90°C', '95°C', '100°C', '110°C'], a: 2 },
  { cat: 'Anime', q: 'In Attack on Titan, what is the Survey Corps also called?', o: ['Scout Regiment', 'Shadow Squad', 'Jade Guard', 'Iron Wing'], a: 0 },
  { cat: 'Tech', q: 'How many bits are in a byte?', o: ['4', '8', '16', '32'], a: 1 },
  { cat: 'Math', q: 'What is the only even prime number?', o: ['0', '2', '4', '6'], a: 1 },
  { cat: 'Nature', q: 'Which animal is known as the fastest land mammal?', o: ['Lion', 'Cheetah', 'Antelope', 'Horse'], a: 1 },
];

export const TRUTH_BANK = [
  'What is your most embarrassing moment?',
  'Who was your first crush?',
  'What secret have you never told anyone here?',
  'What is the biggest lie you told your parents?',
  'What is the weirdest dream you still remember?',
  'Who in this group would survive a zombie apocalypse longest?',
  'What is one app on your phone you would panic if someone opened?',
  'What is the pettiest thing you have ever done?',
  'Have you ever pretended to understand something you totally didn’t?',
  'What is the most childish thing you still do?',
  'Who was the last person you stalked on social media?',
  'What is a talent you wish you had?',
  'What is the worst gift you have ever received?',
  'What is one habit you know you should break?',
  'What is the funniest text you accidentally sent to the wrong person?',
  'Have you ever cheated in a game and got away with it?',
  'What song do you secretly love but never admit to playing?',
  'What is the longest you have gone without replying to someone on purpose?',
  'If you had to delete one contact right now, who would it be?',
  'What is your most unpopular opinion?',
];

export const DARE_BANK = [
  'Send a voice note singing your favourite song.',
  'Change your profile picture to a funny face for 1 hour.',
  'Text your crush "I miss you" and screenshot the reply.',
  'Do 20 push-ups and send proof.',
  'Write your next 3 messages using only emojis.',
  'Give a genuine compliment to the last person who spoke in this chat.',
  'Send a voice note saying a tongue twister 3 times fast.',
  'Type a paragraph about your day without using the letter "e".',
  'Let the group pick your WhatsApp About/Bio for the next 2 hours.',
  'Share the 5th photo in your camera roll (keep it safe!).',
  'Speak like a dramatic anime villain for your next 3 messages.',
  'Send a voice note doing your best evil laugh.',
  'Tell a really bad dad joke and stay serious about it.',
  'Write a 2-line poem about the person above you.',
  'Use ALL CAPS for the next 5 minutes in this chat.',
  'Share your screen time from today (or admit your top app!).',
  'Challenge someone in this group to `.rps` right now.',
  'Reveal the last thing you searched on Google.',
  'Send a voice note welcoming everyone like a radio host.',
  'Post a random fun fact you actually know without Googling.',
];

export const WYR_BANK = [
  ['be rich and unknown', 'be famous and broke'],
  ['never use WhatsApp again', 'never watch movies again'],
  ['fly', 'be invisible'],
  ['always be 10 minutes late', 'always be 20 minutes early'],
  ['know when you will die', 'know how you will die'],
  ['have unlimited free food', 'have unlimited free travel'],
  ['speak every language fluently', 'play every instrument perfectly'],
  ['live in the anime world of your choice', 'live in a sci-fi galaxy'],
  ['lose all your photos', 'lose all your contacts'],
  ['never eat rice again', 'never eat bread again'],
  ['be able to teleport', 'be able to stop time for 10 seconds'],
  ['have super strength', 'have super speed'],
  ['always tell the brutal truth', 'never be able to speak again'],
  ['work a job you love for average pay', 'work a boring job for 5× the pay'],
  ['explore the deepest ocean', 'explore deep space'],
  ['live without music', 'live without internet for a year'],
  ['have a photographic memory', 'be able to forget any bad memory'],
  ['be the strongest person in a weak world', 'be average in a world of gods'],
  ['always have perfect Wi-Fi', 'always have 100% phone battery'],
  ['be stranded in a desert', 'be stranded in a snowy forest'],
];

export const FACTS_BANK = [
  'Honey never spoils — 3000-year-old honey is still edible.',
  'Octopuses have three hearts.',
  'Bananas are berries, strawberries are not.',
  'The first computer bug was a real moth.',
  'Sharks existed before trees appeared on Earth.',
  'A day on Venus is longer than a year on Venus.',
  'Wombat poop is cube-shaped so it doesn’t roll away.',
  'Sea otters hold hands while sleeping so they don’t drift apart.',
  'Cleopatra lived closer in time to the iPhone than to the Great Pyramid.',
  'Hot water can sometimes freeze faster than cold water (the Mpemba effect).',
  'The Eiffel Tower grows about 15 cm taller in summer due to heat expansion.',
  'A group of flamingos is called a flamboyance.',
  'There are more stars in the observable universe than grains of sand on Earth.',
  'Crows can recognize human faces and hold grudges for years.',
  'Oxford University is older than the Aztec Empire.',
  'Your stomach gets a brand-new lining every few days to avoid digesting itself.',
  'Scotland’s national animal is the unicorn.',
  'Lightning strikes the Earth roughly 100 times every second.',
  'Dolphins give each other unique signature whistles like names.',
  'The shortest war in history lasted only 38 to 45 minutes.',
  'Butterflies taste with their feet.',
  'Glass is technically an amorphous solid, not a slow-flowing liquid.',
  'Nigeria is home to over 500 spoken languages.',
  'Some bamboo species can grow almost a meter in a single day.',
];

export const JOKES_BANK = [
  ['Why do programmers prefer dark mode?', 'Because light attracts bugs.'],
  ['Why did the scarecrow win an award?', 'Because he was outstanding in his field.'],
  ['Why don’t skeletons fight each other?', 'They don’t have the guts.'],
  ['What do you call fake spaghetti?', 'An impasta.'],
  ['Why did the math book look sad?', 'Because it had too many problems.'],
  ['Why can’t your nose be 12 inches long?', 'Because then it would be a foot.'],
  ['What do you call cheese that isn’t yours?', 'Nacho cheese.'],
  ['Why did the bicycle fall over?', 'Because it was two-tired.'],
  ['Why did the coffee file a police report?', 'It got mugged.'],
  ['What do you call a bear with no teeth?', 'A gummy bear.'],
  ['How does a penguin build its house?', 'Igloos it together.'],
  ['Why did the golfer bring two pairs of pants?', 'In case he got a hole in one.'],
  ['What did the ocean say to the beach?', 'Nothing, it just waved.'],
  ['Why did the computer go to the doctor?', 'It caught a virus.'],
  ['Why don’t eggs tell jokes?', 'They’d crack each other up.'],
  ['What did one wall say to the other wall?', 'I’ll meet you at the corner.'],
  ['Why was 6 afraid of 7?', 'Because 7 8 9!'],
  ['What do you call a sleeping dinosaur?', 'A dino-snore.'],
  ['Why did the tomato turn red?', 'Because it saw the salad dressing.'],
  ['What do you call a fish with no eyes?', 'A fsh.'],
  ['Why do bees have sticky hair?', 'Because they use honeycombs.'],
  ['How do you organize a space party?', 'You planet.'],
  ['Why was the belt arrested?', 'For holding up a pair of pants.'],
  ['What do you call a boomerang that doesn’t come back?', 'A stick.'],
];

export const PICKUP_BANK = [
  'Are you Wi-Fi? Because I feel the connection.',
  'Do you have a map? I keep getting lost in your eyes.',
  'Is your name Google? You have everything I search for.',
  'Are you a magician? Whenever I look at you, everyone else disappears.',
  'Do you have a Band-Aid? I scraped my knee falling for you.',
  'Is your dad a boxer? Because you’re a knockout.',
  'Are you French? Because Eiffel for you.',
  'Do you believe in love at first sight, or should I walk by again?',
  'If beauty were time, you’d be an eternity.',
  'Are you made of copper and tellurium? Because you’re Cu-Te.',
  'Are you my charger? Because I’m dying without you.',
  'Is it hot in here, or is it just you?',
  'You must be tired — you’ve been running through my mind all day.',
  'Are you a camera? Because every time I look at you, I smile.',
  'I’m not a photographer, but I can definitely picture us together.',
  'Do you have a sunburn, or are you always this hot?',
  'If I could rearrange the alphabet, I’d put U and I together.',
  'Are you a loan? Because you have my full interest.',
];

export const ROAST_BANK = [
  'your Wi-Fi signal is stronger than your comebacks.',
  'even autocorrect gave up on you.',
  'you bring everyone joy — when you leave.',
  'you have the confidence of someone who skipped reading the instructions.',
  'if laziness were an Olympic sport, you’d still ask someone to collect your medal.',
  'your phone battery lasts longer than your attention span.',
  'you’re like a software update — nobody wants you right now.',
  'you put the "pro" in procrastinate.',
  'your jokes should come with a warning label.',
  'you’re the reason shampoo bottles have instructions.',
  'you talk like a loading screen that stays at 99%.',
  'even Siri pretends not to hear you.',
  'you’re living proof that Ctrl+Z should exist in real life.',
  'your plot armor is strong — no other way you survived this long.',
  'you have main-character energy… in a filler episode.',
  'you’re not bad at games, you just specialise in creative losing.',
  'your sleep schedule is basically a random number generator.',
  'you’re the human equivalent of leaving the group on read.',
];

export const COMPLIMENT_BANK = [
  'you light up every group you join.',
  'your energy is unmatched.',
  'the world is better with you in it.',
  'your sense of humour makes even bad days bearable.',
  'you have a way of making people feel genuinely heard.',
  'your dedication is quietly inspiring everyone around you.',
  'you handle chaos with way more grace than you give yourself credit for.',
  'you’re sharper than you think — trust your instincts.',
  'having you in the squad is an automatic buff.',
  'your creativity stands out immediately.',
  'you always bring the right vibe at the right time.',
  'you deserve credit for how far you’ve come.',
  'your loyalty is rare — never lose that.',
  'you make hard things look effortless.',
  'you’re the kind of person people are glad they met.',
  'your ideas actually move things forward.',
  'you bring real warmth to this chat.',
  'keep going — you’re closer to a breakthrough than you realize.',
];

export const EIGHTBALL_BANK = [
  'It is certain.', 'It is decidedly so.', 'Without a doubt.', 'Yes — definitely.',
  'You may rely on it.', 'As I see it, yes.', 'Most likely.', 'Outlook good.',
  'Yes.', 'Signs point to yes.', 'Reply hazy, try again.', 'Ask again later.',
  'Better not tell you now.', 'Cannot predict now.', 'Concentrate and ask again.',
  "Don't count on it.", 'My reply is no.', 'My sources say no.',
  'Outlook not so good.', 'Very doubtful.',
];

// ── Tiered Rotating Math Engine (Easy → Impossible) ──────────────────────
export const MATH_TIERS = {
  easy:       { label: 'Easy',       durationMs: 60_000,  prize: 15_000,  speedBonus: 5_000,   xp: 50 },
  medium:     { label: 'Medium',     durationMs: 75_000,  prize: 40_000,  speedBonus: 15_000,  xp: 100 },
  hard:       { label: 'Hard',       durationMs: 90_000,  prize: 90_000,  speedBonus: 30_000,  xp: 180 },
  extreme:    { label: 'Extreme',    durationMs: 120_000, prize: 220_000, speedBonus: 80_000,  xp: 320 },
  impossible: { label: 'Impossible', durationMs: 150_000, prize: 750_000, speedBonus: 250_000, xp: 600 },
};

const ri = (rng, min, max) => min + Math.floor(rng() * (max - min + 1));
const modPow = (base, exp, mod) => {
  let r = 1; base %= mod;
  while (exp > 0) {
    if (exp & 1) r = (r * base) % mod;
    exp >>= 1;
    base = (base * base) % mod;
  }
  return r;
};
const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return Math.abs(a); };
const fact = n => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
const nCr = (n, r) => {
  let num = 1, den = 1;
  for (let i = 1; i <= r; i++) { num *= (n - r + i); den *= i; }
  return Math.round(num / den);
};

const MATH_TEMPLATES = {
  easy: [
    rng => { const a = ri(rng, 5, 45), b = ri(rng, 5, 45); return { prompt: `${a} + ${b}`, ans: a + b }; },
    rng => { const a = ri(rng, 25, 90), b = ri(rng, 5, a); return { prompt: `${a} - ${b}`, ans: a - b }; },
    rng => { const a = ri(rng, 3, 12), b = ri(rng, 3, 12); return { prompt: `${a} × ${b}`, ans: a * b }; },
    rng => { const b = ri(rng, 2, 12), q = ri(rng, 2, 12); return { prompt: `${b * q} ÷ ${b}`, ans: q }; },
  ],
  medium: [
    rng => { const a = ri(rng, 4, 15), b = ri(rng, 3, 12), c = ri(rng, 5, 40); return { prompt: `(${a} × ${b}) + ${c}`, ans: a * b + c }; },
    rng => { const a = ri(rng, 6, 20), b = ri(rng, 3, 15); return { prompt: `${a}² - ${b}`, ans: a * a - b }; },
    rng => { const pct = [10, 20, 25, 50, 75][ri(rng, 0, 4)]; const base = ri(rng, 2, 12) * 20; return { prompt: `${pct}% of ${base}`, ans: Math.round((pct * base) / 100) }; },
    rng => { const a = ri(rng, 3, 14), b = ri(rng, 4, 14), c = ri(rng, 2, 9); return { prompt: `${a * c} ÷ ${c} + ${b} × 3`, ans: a + b * 3 }; },
    rng => { const a = ri(rng, 10, 25), b = ri(rng, 10, 25); return { prompt: `${a} × ${b}`, ans: a * b }; },
  ],
  hard: [
    rng => { const x = ri(rng, 3, 25), a = ri(rng, 2, 9), b = ri(rng, 3, 30); return { prompt: `Solve for x: ${a}x + ${b} = ${a * x + b}`, ans: x }; },
    rng => { const x = ri(rng, 5, 30), a = ri(rng, 3, 8), b = ri(rng, 2, 20); return { prompt: `Solve for x: ${a}x - ${b} = ${a * x - b}`, ans: x }; },
    rng => { const n = ri(rng, 4, 12), s = ri(rng, 3, 11); return { prompt: `√(${s * s}) + ${n}³`, ans: s + n * n * n }; },
    rng => { const a = ri(rng, 2, 12), d = ri(rng, 3, 9), n = ri(rng, 6, 12); return { prompt: `Find the ${n}th term of arithmetic sequence: ${a}, ${a + d}, ${a + 2 * d}, ...`, ans: a + (n - 1) * d }; },
    rng => { const a = ri(rng, 3, 9) * ri(rng, 2, 4), b = ri(rng, 3, 9) * ri(rng, 2, 4); return { prompt: `LCM(${a}, ${b})`, ans: (a * b) / gcd(a, b) }; },
  ],
  extreme: [
    rng => { const x = ri(rng, 2, 15), y = ri(rng, 2, 15); return { prompt: `If x + y = ${x + y} and x - y = ${x - y}, what is x × y?`, ans: x * y }; },
    rng => { const n = ri(rng, 5, 8), k = ri(rng, 2, 5); return { prompt: `${n}! ÷ ${k}!`, ans: Math.round(fact(n) / fact(k)) }; },
    rng => { const a = ri(rng, 17, 65), b = ri(rng, 7, 19), m = ri(rng, 7, 17); return { prompt: `(${a} × ${b}) mod ${m}`, ans: (a * b) % m }; },
    rng => { const a = ri(rng, 2, 5), r = ri(rng, 2, 3), n = ri(rng, 4, 6); const sum = a * (Math.pow(r, n) - 1) / (r - 1); return { prompt: `Sum of first ${n} terms of geometric series: ${a}, ${a * r}, ${a * r * r}, ...`, ans: Math.round(sum) }; },
    rng => { const a = ri(rng, 3, 12), b = ri(rng, 2, 9), c = ri(rng, 2, 5); return { prompt: `If f(x) = x² + ${b}x - ${c}, find f(${a})`, ans: a * a + b * a - c }; },
  ],
  impossible: [
    rng => { const base = ri(rng, 2, 9), exp = ri(rng, 13, 31), mod = [11, 13, 17, 19, 23, 29][ri(rng, 0, 5)]; return { prompt: `${base}^${exp} mod ${mod}`, ans: modPow(base, exp, mod) }; },
    rng => { const n = ri(rng, 9, 13), r = ri(rng, 3, 5); return { prompt: `C(${n}, ${r}) — ways to choose ${r} from ${n}`, ans: nCr(n, r) }; },
    rng => { const n = ri(rng, 6, 11); return { prompt: `1³ + 2³ + 3³ + ... + ${n}³`, ans: Math.pow((n * (n + 1)) / 2, 2) }; },
    rng => { const a = ri(rng, 5, 11), b = ri(rng, 3, 8); const sum = a + b, prod = a * b; return { prompt: `If a + b = ${sum} and ab = ${prod}, what is a³ + b³?`, ans: sum ** 3 - 3 * prod * sum }; },
    rng => { const n = ri(rng, 12, 20); return { prompt: `Sum of first ${n} odd numbers (1 + 3 + 5 + ...)`, ans: n * n }; },
    rng => { const p = [7, 11, 13][ri(rng, 0, 2)], q = [17, 19, 23][ri(rng, 0, 2)]; return { prompt: `Euler’s totient φ(${p * q})`, ans: (p - 1) * (q - 1) }; },
    rng => { const k = ri(rng, 2, 4), n = ri(rng, 7, 10); const fib = [0, 1]; for (let i = 2; i <= n + 2; i++) fib.push(fib[i - 1] + fib[i - 2]); return { prompt: `Fibonacci F(${n}) × ${k} + F(${n + 1}) (where F(0)=0, F(1)=1)`, ans: fib[n] * k + fib[n + 1] }; },
  ],
};

export function generateMathQuestion(tierArg = 'medium', rng = Math.random, peace = null) {
  const tier = MATH_TIERS[String(tierArg).toLowerCase()] ? String(tierArg).toLowerCase() : 'medium';
  const cfg = MATH_TIERS[tier];
  const templates = MATH_TEMPLATES[tier];
  const fn = drawFromPool(peace, `math:${tier}`, templates) || templates[0];
  const { prompt, ans } = fn(rng);
  return { tier, label: cfg.label, durationMs: cfg.durationMs, prize: cfg.prize, speedBonus: cfg.speedBonus, xp: cfg.xp, prompt, ans };
}

// ── Expanded rotating banks (owner: expand, no single-word repeat) ───────
TRIVIA_BANK.push(
  { cat:'Geography', q:'Capital of Ghana?', o:['Kumasi','Accra','Tamale','Takoradi'], a:1 },
  { cat:'Geography', q:'Which desert is the largest hot desert?', o:['Gobi','Sahara','Kalahari','Mojave'], a:1 },
  { cat:'Science', q:'Powerhouse of the cell?', o:['Nucleus','Ribosome','Mitochondria','Golgi'], a:2 },
  { cat:'Science', q:'Speed of light approx?', o:['300,000 km/s','150,000 km/s','30,000 km/s','1,000 km/s'], a:0 },
  { cat:'Sports', q:'How many minutes in a football match (regulation)?', o:['80','90','100','120'], a:1 },
  { cat:'Sports', q:'Which country invented table tennis?', o:['China','Japan','England','USA'], a:2 },
  { cat:'Anime', q:'In Demon Slayer, Tanjiro\u2019s breathing style origin?', o:['Water','Sun','Flame','Thunder'], a:1 },
  { cat:'Anime', q:'Luffy\u2019s dream in One Piece?', o:['Hokage','Pirate King','Wizard King','Hero No.1'], a:1 },
  { cat:'Tech', q:'What does HTTP stand for?', o:['HyperText Transfer Protocol','HighText Transfer Process','Hyperlink Text Protocol','Host Transfer Protocol'], a:0 },
  { cat:'Tech', q:'Which company created Android originally?', o:['Google','Android Inc','Samsung','Nokia'], a:1 },
  { cat:'History', q:'First President of Nigeria?', o:['Nnamdi Azikiwe','Obafemi Awolowo','Tafawa Balewa','Yakubu Gowon'], a:0 },
  { cat:'Music', q:'Which instrument has 88 keys?', o:['Organ','Piano','Accordion','Harpsichord'], a:1 },
  { cat:'Geography', q:'Mount Kilimanjaro is in which country?', o:['Kenya','Ethiopia','Tanzania','Uganda'], a:2 },
  { cat:'Science', q:'Which blood cells carry oxygen?', o:['White','Platelets','Red','Plasma'], a:2 },
  { cat:'Space', q:'Closest star to Earth?', o:['Proxima','Sun','Sirius','Vega'], a:1 },
  { cat:'Gaming', q:'In chess, which piece moves in an L shape?', o:['Bishop','Rook','Knight','Pawn'], a:2 },
  { cat:'Nature', q:'Fastest bird in a dive?', o:['Eagle','Peregrine falcon','Owl','Swift'], a:1 },
  { cat:'Math', q:'Square root of 144?', o:['11','12','13','14'], a:1 },
  { cat:'Geography', q:'Capital of South Korea?', o:['Busan','Seoul','Incheon','Daegu'], a:1 },
  { cat:'Science', q:'H2O is better known as?', o:['Salt','Water','Oxygen','Hydrogen'], a:1 },
  { cat:'Anime', q:'In Jujutsu Kaisen, Gojo\u2019s domain?', o:['Malevolent Shrine','Unlimited Void','Chimera Garden','Coffin of Iron'], a:1 },
  { cat:'Sports', q:'Olympics held every how many years?', o:['2','3','4','5'], a:2 },
);
TRUTH_BANK.push('What is the last thing you Googled?','Who do you text most?','What is your biggest fear?','Have you ever lied in this group?','What is the worst haircut you ever had?','Who is your celebrity crush?','What is one thing you would change about yourself?','What is the longest you stayed awake?','Have you ever broken a bone? How?','What is your guilty-pleasure food?','Who was your childhood hero?','What is the strangest compliment you received?','What app wastes most of your time?','Have you ever fallen asleep in class/work?','What is your dream job honestly?');
DARE_BANK.push('Send a voice note rapping about this group.','Draw something with your eyes closed and send it.','Let someone rename you in chat for an hour.','Do a dramatic reading of the last message.','Send a selfie with your best villain face (safe!).','Type your name with your nose.','Speak in rhymes for 3 messages.','Share your current wallpaper.','Do 15 squats, send proof.','Imitate a news anchor reporting this chat.','Write a haiku about the owner.','Send a voice note laughing for 10 seconds.','Use only questions for 3 messages.','Praise your rival like a hype man.','Balance a book on your head, send proof.');
WYR_BANK.push(['have dragon wings','have a dragon pet'],['read minds','see the future'],['always whisper','always shout'],['live in a treehouse','live in a castle'],['fight one horse-sized duck','fight 100 duck-sized horses'],['never charge your phone again','never need sleep'],['be a famous streamer','be a famous athlete'],['time travel to past','time travel to future'],['have unlimited data','have unlimited money for food'],['speak to animals','speak all human languages'],['always be hot','always be cold'],['win the lottery once','earn double forever'],['live without TV','live without music'],['be invisible for a day','fly for a day'],['know all secrets','keep all secrets']);
FACTS_BANK.push('The human nose can remember 50,000 scents.','A bolt of lightning is five times hotter than the Sun\u2019s surface.','Sea cucumbers breathe through their butts.','The unicorn is Scotland\u2019s national animal.','Bananas share about 60% DNA with humans.','The first oranges were green, not orange.','A jiffy is a real unit of time (1/100 second).','Cows have best friends and get stressed when separated.','The moon has moonquakes.','Your taste buds are replaced every 10-14 days.','Pigeons can tell the difference between Monet and Picasso paintings.','There are more possible chess games than atoms in the observable universe.','A snail can sleep for three years.','Hot water can freeze faster than cold water.','The Eiffel Tower was originally intended for Barcelona.','Octopus blood is blue.');
PICKUP_BANK.push('Are you a loan from the bank? Because you have my interest.','Is your name Wi-Fi? I\u2019m feeling a strong connection.','Do you like raisins? How about a date?','Are you a parking ticket? You have FINE written all over you.','Is it okay if I follow you home? My parents said follow my dreams.','Are you a time traveler? I see you in my future.','Do you have a name, or can I call you mine?','Are you gravity? You keep pulling me in.','Is your aura always this bright?','You must be a star, everyone else fades around you.','Are you a keyboard? You\u2019re just my type.','Can I borrow a kiss? I promise to give it back.');
ROAST_BANK.push('you could trip over a wireless connection.','your brain has too many tabs open.','you\u2019re the before picture.','even your shadow avoids you.','you bring a knife to a spoon fight.','your aura is buffering.','you\u2019re proof evolution can go backwards.','you talk a lot for someone with nothing loading.','your Wi-Fi name is probably "error 404".','you\u2019re not the dumbest person here, but pray they don\u2019t die.','your vibe is a pop-up ad.','you could lose a staring contest with a statue.');
COMPLIMENT_BANK.push('your presence raises the whole room\u2019s level.','you think like a builder, not a consumer.','your consistency is your superpower.','people trust your word — that is rare.','your taste is elite.','you turn small ideas into real things.','your calm under pressure is leadership.','you make winning look like a habit.','your curiosity keeps you dangerous.','you are the friend everyone wishes they had.','your work ethic speaks before you do.','you carry main-character aura with humility.');
HANG_WORDS.push(
  {word:'giraffe',cat:'Animal'},{word:'penguin',cat:'Animal'},{word:'octopus',cat:'Animal'},{word:'jaguar',cat:'Animal'},
  {word:'python',cat:'Tech'},{word:'javascript',cat:'Tech'},{word:'blockchain',cat:'Tech'},{word:'quantum',cat:'Science'},
  {word:'rainbow',cat:'Nature'},{word:'desert',cat:'Nature'},{word:'island',cat:'Nature'},{word:'forest',cat:'Nature'},
  {word:'suya',cat:'Food'},{word:'plantain',cat:'Food'},{word:'pancake',cat:'Food'},{word:'burger',cat:'Food'},
  {word:'hokage',cat:'Anime'},{word:'bankai',cat:'Anime'},{word:'titan',cat:'Anime'},{word:'pirate',cat:'Anime'},
  {word:'victory',cat:'Gaming'},{word:'respawn',cat:'Gaming'},{word:'levelup',cat:'Gaming'},{word:'arcade',cat:'Gaming'},
  {word:'dragon',cat:'Myth'},{word:'wizard',cat:'Myth'},{word:'vampire',cat:'Myth'},{word:'galaxy',cat:'Space'},
);
SCRAMBLE_CONFIG.easy.words.push('ocean','zebra','mango','piano','globe','candy','towel','lemon','grape','honey');
SCRAMBLE_CONFIG.medium.words.push('blanket','pyramid','volcano','sapphire','monsoon','caravan','fortress','wildfire','moonlight','starship');
SCRAMBLE_CONFIG.hard.words.push('metamorphosis','kaleidoscope','thunderstorm','labyrinthine','extraordinary','unbelievable','transformation','civilization');

export const WORDLE_WORDS = ["peace", "tiger", "flame", "blade", "cloud", "music", "storm", "crown", "stone", "pearl", "frost", "spark", "river", "dream", "magic", "heart", "smile", "bread", "eagle", "ocean", "zebra", "mango", "piano", "globe", "candy", "lemon", "grape", "honey", "lagos", "abuja", "ninja", "about", "above", "actor", "acute", "admit", "adopt", "adore", "adorn", "adult", "after", "again", "agent", "agile", "agree", "ahead", "alarm", "album", "alert", "alien", "align", "alive", "alley", "allow", "alloy", "alone", "aloud", "alpha", "altar", "alter", "amber", "amend", "ample", "angel", "angle", "angry", "ankle", "apart", "apple", "apply", "apron", "arena", "argue", "arise", "armor", "aroma", "array", "arrow", "ashen", "aside", "askew", "aspen", "asset", "atlas", "audio", "audit", "augur", "avail", "avert", "avoid", "awake", "award", "aware", "awful", "axiom", "azure", "bacon", "badge", "badly", "bagel", "baker", "balmy", "banal", "banjo", "baron", "basal", "basic", "basil", "basin", "basis", "batch", "baton", "batty", "bawdy", "bayou", "beach", "beady", "begat", "begin", "begun"];

export const RIDDLE_BANK = [
  { q:'I speak without a mouth and hear without ears. What am I?', a:['echo'], hint:'Mountains repeat it.' },
  { q:'The more of me you take, the more you leave behind. What am I?', a:['footsteps','steps'], hint:'Walking.' },
  { q:'I have cities but no houses, forests but no trees, rivers without water. What am I?', a:['map'], hint:'Paper world.' },
  { q:'What gets wetter the more it dries?', a:['towel'], hint:'Bathroom.' },
  { q:'What has keys but cannot open a lock?', a:['piano','keyboard'], hint:'Music or typing.' },
  { q:'What runs but never walks, has a mouth but never talks?', a:['river'], hint:'Flows.' },
  { q:'What belongs to you but others use it more?', a:['name','your name'], hint:'They call it.' },
  { q:'What has a head and a tail but no body?', a:['coin'], hint:'Flip it.' },
  { q:'What can you catch but never throw?', a:['cold','a cold'], hint:'Sneezing.' },
  { q:'What has hands but cannot clap?', a:['clock'], hint:'Tells time.' },
  { q:'What goes up but never comes down?', a:['age','your age'], hint:'Birthdays.' },
  { q:'What has one eye but cannot see?', a:['needle'], hint:'Sewing.' },
  { q:'What is full of holes but still holds water?', a:['sponge'], hint:'Kitchen.' },
  { q:'What word is spelled incorrectly in every dictionary?', a:['incorrectly'], hint:'Literally.' },
  { q:'What has legs but cannot walk?', a:['table','chair'], hint:'Furniture.' },
  { q:'What can fill a room without taking space?', a:['light'], hint:'Switch it on.' },
  { q:'What breaks when you say its name?', a:['silence'], hint:'Shhh.' },
  { q:'What has a neck but no head?', a:['bottle'], hint:'Drink.' },
  { q:'What gets sharper the more you use it?', a:['brain','mind'], hint:'Think.' },
  { q:'What has many teeth but cannot bite?', a:['comb'], hint:'Hair.' },
  { q:'What is always in front of you but cannot be seen?', a:['future','the future'], hint:'Tomorrow.' },
  { q:'What can travel around the world while staying in a corner?', a:['stamp'], hint:'Envelope.' },
  { q:'What has a thumb and four fingers but is not alive?', a:['glove'], hint:'Winter hand.' },
  { q:'What begins with T, ends with T, and has T in it?', a:['teapot'], hint:'Tea time.' },
  { q:'What is black when clean and white when dirty?', a:['chalkboard','blackboard'], hint:'Classroom.' },
  { q:'What has words but never speaks?', a:['book'], hint:'Read it.' },
];

export const EMOJI_BANK = [
  { e:'🦁👑🌅', a:['lion king','the lion king'], hint:'Disney savanna king' },
  { e:'🕷️🧑‍🦱🏙️', a:['spiderman','spider-man','spider man'], hint:'Marvel webslinger' },
  { e:'🧙‍♂️💍🌋', a:['lord of the rings','the lord of the rings'], hint:'One ring' },
  { e:'🚢🧊💔', a:['titanic'], hint:'Ship meets iceberg' },
  { e:'🦇🌃🃏', a:['batman','the dark knight'], hint:'Gotham' },
  { e:'🍥🌀🥷', a:['naruto'], hint:'Hidden Leaf ninja' },
  { e:'🏴‍☠️👒🌊', a:['one piece'], hint:'Straw Hat pirates' },
  { e:'⚔️👹🗡️', a:['demon slayer'], hint:'Tanjiro' },
  { e:'🐉🔮💥', a:['dragon ball','dragonball'], hint:'Saiyans' },
  { e:'🧛🌕🩸', a:['vampire','dracula'], hint:'Blood moon' },
  { e:'🤖🚗💨', a:['transformers'], hint:'Robots in disguise' },
  { e:'🦖🏝️🧬', a:['jurassic park','jurassic world'], hint:'Dino park' },
  { e:'🧙⚡🏰', a:['harry potter'], hint:'Hogwarts' },
  { e:'👸❄️⛄', a:['frozen'], hint:'Let it go' },
  { e:'🐼🥋🍜', a:['kung fu panda'], hint:'Dragon Warrior' },
  { e:'🚀🌕👨‍🚀', a:['moon landing','apollo','space'], hint:'One small step' },
  { e:'🍕🐢🥷', a:['ninja turtles','teenage mutant ninja turtles','tmnt'], hint:'Cowabunga' },
  { e:'👻🏠🔦', a:['haunted house','ghost'], hint:'Spooky home' },
  { e:'🦸‍♂️🦸‍♀️🌍', a:['avengers','the avengers'], hint:'Assemble' },
  { e:'🧟‍♂️🏙️🔫', a:['zombie','the walking dead'], hint:'Undead city' },
  { e:'🎮🍄👨‍🔧', a:['mario','super mario'], hint:'Plumber hero' },
  { e:'⚡🐭🔴', a:['pokemon','pikachu'], hint:'Gotta catch em all' },
  { e:'🦈🌊🏖️', a:['jaws','shark'], hint:'Beach terror' },
  { e:'👑♟️🏰', a:['chess','king'], hint:'Checkmate' },
  { e:'🌌🚀⚔️', a:['star wars'], hint:'Galaxy far away' },
  { e:'🧞‍♂️🪔✨', a:['aladdin','genie'], hint:'Three wishes' },
];

// Per-player game record (wins/losses/streaks/earnings) for .gamestats.
export function recordGame(u, result, earned = 0) {
  const s = (u.gameStats ??= { wins:0, losses:0, draws:0, streak:0, best:0, earned:0, played:0 });
  s.played++;
  if (result === 'win') { s.wins++; s.streak = s.streak > 0 ? s.streak + 1 : 1; }
  else if (result === 'loss') { s.losses++; s.streak = s.streak < 0 ? s.streak - 1 : -1; }
  else { s.draws++; s.streak = 0; }
  s.best = Math.max(s.best, s.streak);
  s.earned += earned;
  return s;
}
// Per-game streaks across scramble/maths/trivia/raid (pack 3): one record
// .gamestats reads, win extends, loss resets, best kept forever.
export function recordStreak(u, game, won) {
  // next77: junk streak container/entry crashed the win door.
  if (!u.streaks || typeof u.streaks !== 'object'
      || Array.isArray(u.streaks)) u.streaks = {};
  if (!u.streaks[game] || typeof u.streaks[game] !== 'object'
      || Array.isArray(u.streaks[game]))
    u.streaks[game] = { cur: 0, best: 0, wins: 0, played: 0 };
  const s = u.streaks[game];
  const cnt = v => Number.isFinite(v) && v > 0
    ? Math.min(100000, Math.floor(v)) : 0;
  s.cur = cnt(s.cur); s.best = cnt(s.best);
  s.wins = cnt(s.wins); s.played = cnt(s.played);
  s.played++;
  if (won) { s.wins++; s.cur++; s.best = Math.max(s.best, s.cur); } else s.cur = 0;
  return s;
}
