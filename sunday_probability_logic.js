/**
 * DA Tuition · Year 10 Probability Live Classroom Logic (Local Only)
 * Pure ES module with roster data, lesson blocks, booklet traps, homework tracks, and pure math/classroom helpers.
 */

export const SUNDAY_STUDENTS = Object.freeze([]);

export const LESSON_BLOCKS = Object.freeze([
  Object.freeze({
    id: 'blk1',
    timeRange: '0:00–0:12',
    minutes: 12,
    title: 'Hook & Set A Blitz: "Rigged or Fair?"',
    bookletFocus: 'Set A (pp. 1–3): Q1–12 (focus Q5, Q6, Q12)',
    objective: 'Activate sample space, experimental vs theoretical probability, and catch double-counting early.',
    activity: 'Students predict 3-coin outcomes against Set A Q6 (9, 38, 43, 10), drill EXPERIMENT vowels (Q5), and solve the 52-card Heart or King trap (Q12f).',
    keyTrap: 'P(heart or king) is 16/52 = 4/13, NOT 17/52 — the King of Hearts is counted twice unless you subtract 1/52.',
    jumpTab: 'tab-traps',
    jumpLabel: 'Open Boss Trap #1 →',
    jumpDetail: 'trap-1',
  }),
  Object.freeze({
    id: 'blk2',
    timeRange: '0:12–0:35',
    minutes: 23,
    title: 'Sets B & C: Human Venn → Two-Way Table & Addition Rule',
    bookletFocus: 'Set B (pp. 4–6: Q1–10) & Set C (pp. 7–9: Q1–11)',
    objective: 'Convert a live class poll between a Venn diagram and a two-way table, and apply the Addition Rule cleanly.',
    activity: 'Poll the room on two traits in the Live Venn Lab, toggle shaded regions (A and B, A or B, A only, not A), and flip straight into the Two-Way Table.',
    keyTrap: 'In Set B Q8–9 and Set C Q10–11, students add A + B and forget to subtract the overlap (A and B).',
    jumpTab: 'tab-venn',
    jumpLabel: 'Open Live Venn Lab →',
    jumpDetail: 'region-or',
  }),
  Object.freeze({
    id: 'blk3',
    timeRange: '0:35–0:55',
    minutes: 20,
    title: 'Set D: Conditional Probability ("Shrink the Universe")',
    bookletFocus: 'Set D (pp. 10–11): Q1–11 (spotlight Q9 Sofia’s 2-Coin Paradox)',
    objective: 'Understand why "given B" replaces the whole sample space with just B.',
    activity: 'Use the "Given B" toggle in the Venn Lab so not-B dims visually. Then vote 1/2 vs 2/3 on Sofia’s 2-Coin Paradox and test it live.',
    keyTrap: 'For P(A | B), the denominator is n(B), NOT the grand total. For Sofia’s 2 coins, {HH, HT, TH} leaves 2/3, not 1/2.',
    jumpTab: 'tab-simulators',
    jumpLabel: 'Open Sofia 2-Coin Sim →',
    jumpDetail: 'sim-sofia',
  }),
  Object.freeze({
    id: 'blk4',
    timeRange: '0:55–1:05',
    minutes: 10,
    title: 'Break + 90-Second Tutor Check-In',
    bookletFocus: 'Mid-lesson observation check',
    objective: 'Give students a brain break while quickly tagging Needs a first step / On track / Ready for depth.',
    activity: 'Lock the Tutor tab on the projector if presenting, walk the room for 90s, or unlock privately on your laptop to log early signals.',
    keyTrap: 'Only flag students who genuinely need a scaffold or extension step right now so pacing stays crisp in Hour 2.',
    jumpTab: 'tab-tutor',
    jumpLabel: 'Open Tutor Check-In →',
    jumpDetail: 'tutor',
  }),
  Object.freeze({
    id: 'blk5',
    timeRange: '1:05–1:28',
    minutes: 23,
    title: 'Set E: Two-Step Tables & The Repeated-Letter Trap',
    bookletFocus: 'Set E (pp. 12–13): Q1–7 (DOG, LEVEL, Two-Dice Sum)',
    objective: 'Distinguish with vs without replacement in outcome grids and handle repeated letters accurately.',
    activity: 'Show why diagonal X’s disappear without replacement (DOG Q1), expose why LEVEL (Q6) has two L’s and two E’s, then bet Higher/Lower on Min’s 10% two-dice guess (Q7).',
    keyTrap: 'Treating repeated letters in LEVEL as identical single letters breaks counts; Min’s 10% guess for sum >= 10 underestimates 6/36 = 1/6 (16.7%).',
    jumpTab: 'tab-simulators',
    jumpLabel: 'Open Two-Dice Grid →',
    jumpDetail: 'sim-dice',
  }),
  Object.freeze({
    id: 'blk6',
    timeRange: '1:28–1:50',
    minutes: 22,
    title: 'Sets F & G: Tree Diagrams & Independence',
    bookletFocus: 'Set F (pp. 14–17: Q1–10) & Set G (p. 18: Q1–6)',
    objective: 'Multiply along branches, adjust denominators without replacement, and test independence via P(A) = P(A | B).',
    activity: 'Toggle With vs Without Replacement on the 4R/2W Marble Tree (Set F Q5), discuss Box A/B & Weather (Q4, Q10), and bust the 6-Heads Gambler’s Fallacy (Set G Q4).',
    keyTrap: 'Forgetting to add BOTH paths for "exactly 1 red" (RW + WR = 8/15), and thinking a coin is "due" for Tails after 6 Heads.',
    jumpTab: 'tab-simulators',
    jumpLabel: 'Open Marble Tree →',
    jumpDetail: 'sim-marbles',
  }),
  Object.freeze({
    id: 'blk7',
    timeRange: '1:50–2:00',
    minutes: 10,
    title: 'Pen & Paper Exit Check + Tiered Homework Launch',
    bookletFocus: 'Exit ticket + CB Year 10 Probability 1 homework tracks',
    objective: 'Verify one independent conditional problem and one without-replacement tree before setting tailored homework.',
    activity: 'Run a 4-minute silent pen-and-paper exit check (1 two-way conditional + 1 marble tree), verify work, and assign Consolidation / Core / Extension questions.',
    keyTrap: 'Do not assign all 65+ questions blindly; match track volume to what each student demonstrated today.',
    jumpTab: 'tab-tutor',
    jumpLabel: 'Open Homework Tracks →',
    jumpDetail: 'tutor',
  }),
]);

export const BOSS_TRAPS = Object.freeze([
  Object.freeze({
    id: 'trap-1',
    ref: 'Set A · Q12f (p. 3)',
    title: 'The Double-Counted King',
    prompt: 'A single card is drawn from a standard 52-card deck. What is P(heart or king)?',
    options: Object.freeze([
      { key: 'A', label: '17/52' },
      { key: 'B', label: '4/13 (16/52)' },
      { key: 'C', label: '1/52' },
      { key: 'D', label: '15/52' },
    ]),
    correctOption: 'B',
    trapOption: 'A',
    explanation: 'There are 13 hearts and 4 kings, which adds to 17 — EXCEPT the King of Hearts is in both groups! Subtract 1 overlap: (13 + 4 − 1)/52 = 16/52 = 4/13.',
  }),
  Object.freeze({
    id: 'trap-2',
    ref: 'Set B · Q8 (p. 6)',
    title: 'The Pastry Chefs Overlap',
    prompt: 'In a group of 12 chefs, all enjoy baking cakes and/or tarts. 7 enjoy cakes and 8 enjoy tarts. How many enjoy BOTH?',
    options: Object.freeze([
      { key: 'A', label: '1' },
      { key: 'B', label: '5' },
      { key: 'C', label: '3' },
      { key: 'D', label: '15' },
    ]),
    correctOption: 'C',
    trapOption: 'D',
    explanation: 'All 12 chefs are inside the two circles (0 outside). Adding 7 + 8 = 15 counts the middle overlap twice, so Both = 15 − 12 = 3.',
  }),
  Object.freeze({
    id: 'trap-3',
    ref: 'Set D · Q9 (p. 11)',
    title: 'Sofia’s Two-Coin Paradox',
    prompt: 'Two coins are tossed (HH, TH, HT, TT). Sofia peeks at only ONE coin and sees Heads. What is P(the other coin is NOT Heads)?',
    options: Object.freeze([
      { key: 'A', label: '1/2' },
      { key: 'B', label: '1/4' },
      { key: 'C', label: '2/3' },
      { key: 'D', label: '3/4' },
    ]),
    correctOption: 'C',
    trapOption: 'A',
    explanation: 'Knowing at least one coin is Heads rules out TT, shrinking the universe to 3 equally likely outcomes: {HH, HT, TH}. Two of those three have a Tail (HT, TH) → 2/3!',
  }),
  Object.freeze({
    id: 'trap-4',
    ref: 'Set E · Q6e (p. 13)',
    title: 'The Repeated-Letter LEVEL Trap',
    prompt: 'Two letters are chosen from the word LEVEL without replacement. What is P(both letters are the same)?',
    options: Object.freeze([
      { key: 'A', label: '0' },
      { key: 'B', label: '1/5 (4/20)' },
      { key: 'C', label: '2/25' },
      { key: 'D', label: '1/10' },
    ]),
    correctOption: 'B',
    trapOption: 'A',
    explanation: 'Without replacement gives 5 × 4 = 20 ordered pairs. Because L and E each appear twice, you CAN draw (L1, L2), (L2, L1), (E1, E2), or (E2, E1) — 4/20 = 1/5!',
  }),
  Object.freeze({
    id: 'trap-5',
    ref: 'Set F · Q5b(iii) (p. 15)',
    title: 'Two-Path Marble Mystery',
    prompt: 'A bag has 4 Red and 2 White marbles. Two are drawn WITHOUT replacement. What is P(exactly 1 Red marble)?',
    options: Object.freeze([
      { key: 'A', label: '4/15' },
      { key: 'B', label: '4/9' },
      { key: 'C', label: '8/15' },
      { key: 'D', label: '2/5' },
    ]),
    correctOption: 'C',
    trapOption: 'A',
    explanation: 'Order isn’t fixed! Both (R, W) and (W, R) give one red: P(R,W) = (4/6)(2/5) = 4/15, and P(W,R) = (2/6)(4/5) = 4/15. Total = 8/15.',
  }),
  Object.freeze({
    id: 'trap-6',
    ref: 'Set G · Q4b (p. 18)',
    title: 'Felix’s Six-Heads Streak',
    prompt: 'Felix tossed a fair coin and got Heads SIX times in a row. What is the probability the 7th toss is Heads?',
    options: Object.freeze([
      { key: 'A', label: '1/128' },
      { key: 'B', label: 'Less than 1/2 because Tails is due' },
      { key: 'C', label: '1/2' },
      { key: 'D', label: '6/7' },
    ]),
    correctOption: 'C',
    trapOption: 'B',
    explanation: 'Coins have no memory! Each toss is independent, so regardless of the past 6 heads, the next toss still has probability 1/2.',
  }),
]);

export const HOMEWORK_TRACKS = Object.freeze({
  support: Object.freeze({
    key: 'support',
    label: 'Consolidation',
    summary: 'Build fluency on core concepts & denominators first',
    questions: 'Set A: Q2, Q6, Q8, Q12 · Set B: Q1, Q3, Q6 · Set C: Q2, Q3, Q6 · Set D: Q1–3, Q6 · Set E: Q1, Q3, Q4 · Set F: Q2, Q3, Q5a–b · Set G: Q1–4',
    nextMove: 'Circle the "given" group first before writing your denominator, and double-check whether replacement happens.',
  }),
  ontrack: Object.freeze({
    key: 'ontrack',
    label: 'Core',
    summary: 'Full syllabus balance across Venns, tables, trees & traps',
    questions: 'Odds in Sets A–C · Set C: Q10 · Set D: Q4–9 · Set E: Q1, Q5–7 · Set F: Q3–6, Q8 · Set G: Q1–6',
    nextMove: 'Check for double-counted overlaps (Addition Rule) and repeated paths like (R,W) + (W,R) on tree diagrams.',
  }),
  depth: Object.freeze({
    key: 'depth',
    label: 'Extension',
    summary: 'Skip basic drills; master algebraic overlap, 3-stage trees & independence',
    questions: 'Set B: Q8–10 · Set C: Q8–11 · Set D: Q8–11 · Set E: Q6–7 · Set F: Q4, Q8–10 · Set G: Q5–6',
    nextMove: 'Prove independence mathematically using P(A) = P(A | B) and tackle multi-stage conditional weather/3-ball trees.',
  }),
});

export const TRAP_FOCUS_TAGS = Object.freeze([
  'None needed',
  'Addition Rule overlap (Set C Q10)',
  'Shrinking denominator P(A|B) (Set D)',
  'Repeated letters in table (Set E Q6)',
  'Without replacement tree (Set F Q5)',
  'Independence test P(A)=P(A|B) (Set G)',
]);

export const ANSWER_KEY_SNIPPETS = Object.freeze([
  Object.freeze({
    set: 'Set A · Review (p. 19)',
    items: [
      'Q1: C, A, B, D',
      'Q5 (EXPERIMENT, 10 letters): a) 3/10  b) 2/5  c) 3/5  d) 1/2',
      'Q6 (3 coins × 100): a) 43  b) 47  c) i 0.09, ii 0.43, iii 0.47, iv 0.91',
      'Q12 (52 cards): a) 1/4  b) 1/13  c) 1/52  d) 1/2  e) 2/13  f) 4/13  g) 12/13  h) 9/13',
    ],
  }),
  Object.freeze({
    set: 'Set B · Venn Diagrams (p. 19–20)',
    items: [
      'Q1: a D, b C, c E, d A, e B · Q2: a no, b yes, c no (2 is both)',
      'Q6 (50 adults): F only 25, Both 10, N only 10, Neither 5; c) i 2/5, ii 1/5, iii 1/5',
      'Q7 (45 children): F only 25, Neither 5; c) i 7/9, ii 2/9, iii 8/9, iv 2/9, v 1/9',
      'Q8 (12 chefs): 3 · Q9 (32 car fans): 5 · Q10 (6 colours): b) i 1/3, ii 2/3, iii 1/6, iv 2/3, v 1/3',
    ],
  }),
  Object.freeze({
    set: 'Set C · Two-Way Tables (p. 20)',
    items: [
      'Q1: a B, b A, c D, d C · Q2b: 13 · Q3c: i 1/8, ii 9/16, iii 5/16',
      'Q4d: i 3/5, ii 2/5, iii 1/10, iv 2/5, v 7/10 · Q5c: i 11/12, ii 1/3',
      'Q7 (24 students): a) 1/8  b) 5/24 · Q9 (32 cars): a) 3/8  b) 5/32',
      'Q10 (52 cards): a) 4/13  b) 4/13  c) 7/13  d) 7/13 · Q11: a) 18  b) 75',
    ],
  }),
  Object.freeze({
    set: 'Set D · Conditional Statements (p. 20–21)',
    items: [
      'Q1: a) 1/2, b) 1/3 · Q2: a) 7/10, b) 7/12 · Q3: a) 1/3, b) 1/2',
      'Q6 (20 cricket fans): pie & beer = 9, pie only = 4, beer only = 6, neither = 1; b) 1/5, c) 3/5, d) 9/13',
      'Q7 (15 musicians): b) 4, c) 2/5, d) 1/4 · Q8 (die < 5): 1/4 · Q9 (Sofia 2 coins): 2/3',
      'Q10 (cards): a) 1/13, b) 1/13 · Q11: P(A|B) = P(B|A) = 0 (mutually exclusive)',
    ],
  }),
  Object.freeze({
    set: 'Set E · Two-Step Experiments (p. 21–22)',
    items: [
      'Q1 (DOG): b) i 9, ii 6; c) i 1/3, ii 5/9, iii 4/9, iv 8/9, v 2/9; d) i 0, ii 2/3, iii 1/3, iv 1, v 1/3',
      'Q3 (4-sided die × 2): b) 16, c) 1/16, d) i 1/4, ii 5/8, iii 13/16',
      'Q6 (LEVEL, no repl.): b) 20; d) i 2/5, ii 3/5, iii 3/5; e) 1/5',
      'Q7 (Two 6-sided dice): b) 36; d) i 1/6, ii 1/6, iii 35/36, iv 1/12; e) 6/36 = 1/6 (Min is wrong)',
    ],
  }),
  Object.freeze({
    set: 'Set F · Tree Diagrams (p. 22–23)',
    items: [
      'Q1 (3 coins): a) 8, b) 1/8, c) i 3, ii 4, d) 7/8',
      'Q4 (Boxes A/B): a) 1/4, b) 3/4, d) 3/8, e) 1/2',
      'Q5 (4R, 2W marbles): b) no repl: i 4/15, ii 2/5, iii 8/15; c) with repl: i 2/9, ii 4/9, iii 4/9',
      'Q8 (Cars): b) i 3/8, ii 1/6, iii 17/24, iv 7/24, v 5/6, vi 1/3',
      'Q9 (3R, 3W × 3 no repl.): a) 1/20, b) 9/20, c) 19/20 · Q10 (Weather): a) 0.17, 0.11, 0.83; b) 0.1445, 0.0965, 0.8555',
    ],
  }),
  Object.freeze({
    set: 'Set G · Dependent & Independent Events (p. 23–24)',
    items: [
      'Q1: a) yes, b) no, c) no, d) yes, e) yes · Q2: a) with, b) without · Q3: yes · Q4: a) 1/2, b) 1/2',
      'Q5: a) P(A)=3/5, P(A|B)=2/5 (not ind.); b) 1/3, 1/3 (ind.); c) 1/2, 1/2 (ind.)',
      'Q6: a) 1/8, b) 1/64, c) 1/216 · Q9: a) 1/6, b) 5/36, c) 671/1296 ≈ 0.52',
    ],
  }),
]);

export const TRAIT_PRESETS = Object.freeze([
  Object.freeze({ id: 'sport-music', label: 'Plays Sport vs Plays Instrument', traitA: 'Plays Sport', traitB: 'Plays Instrument' }),
  Object.freeze({ id: 'tea-coffee', label: 'Bubble Tea vs Iced Coffee', traitA: 'Likes Bubble Tea', traitB: 'Likes Iced Coffee' }),
  Object.freeze({ id: 'dog-cat', label: 'Has a Dog vs Has a Cat', traitA: 'Has a Dog', traitB: 'Has a Cat' }),
  Object.freeze({ id: 'bus-early', label: 'Takes Bus/Train vs Wakes Before 7am', traitA: 'Public Transport', traitB: 'Early Riser' }),
]);

/**
 * Greatest common divisor for simplifying fractions cleanly.
 */
export function gcd(a, b) {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

/**
 * Format numerator/denominator as raw fraction, simplified fraction, and rounded percentage.
 */
export function formatFraction(num, den) {
  if (!Number.isFinite(num) || !Number.isFinite(den) || den <= 0) {
    return { num: 0, den: 0, raw: '0/0', simplified: 'N/A', percent: '—' };
  }
  const cleanNum = Math.max(0, Math.trunc(num));
  const cleanDen = Math.trunc(den);
  const raw = `${cleanNum}/${cleanDen}`;
  if (cleanNum === 0) {
    return { num: 0, den: cleanDen, raw, simplified: '0', percent: '0%' };
  }
  if (cleanNum === cleanDen) {
    return { num: cleanNum, den: cleanDen, raw, simplified: '1', percent: '100%' };
  }
  const d = gcd(cleanNum, cleanDen);
  const sNum = cleanNum / d;
  const sDen = cleanDen / d;
  const pct = (cleanNum / cleanDen) * 100;
  const percent = Number.isInteger(pct) ? `${pct}%` : `${pct.toFixed(1)}%`;
  return {
    num: cleanNum,
    den: cleanDen,
    raw,
    simplified: sDen === 1 ? `${sNum}` : `${sNum}/${sDen}`,
    percent,
  };
}

/**
 * Compute all Venn diagram, two-way table, addition rule, conditional, and independence metrics.
 */
export function computeVennMetrics({ onlyA = 0, both = 0, onlyB = 0, neither = 0 }) {
  const cOnlyA = Math.max(0, Math.trunc(onlyA));
  const cBoth = Math.max(0, Math.trunc(both));
  const cOnlyB = Math.max(0, Math.trunc(onlyB));
  const cNeither = Math.max(0, Math.trunc(neither));

  const nA = cOnlyA + cBoth;
  const nB = cBoth + cOnlyB;
  const notA = cOnlyB + cNeither;
  const notB = cOnlyA + cNeither;
  const union = cOnlyA + cBoth + cOnlyB;
  const total = union + cNeither;

  const pA = formatFraction(nA, total);
  const pB = formatFraction(nB, total);
  const pAnd = formatFraction(cBoth, total);
  const pOr = formatFraction(union, total);
  const pOnlyA = formatFraction(cOnlyA, total);
  const pOnlyB = formatFraction(cOnlyB, total);
  const pNotA = formatFraction(notA, total);
  const pNeither = formatFraction(cNeither, total);
  const pAGivenB = formatFraction(cBoth, nB);
  const pBGivenA = formatFraction(cBoth, nA);

  const independent = total > 0 && nA > 0 && nB > 0 ? cBoth * total === nA * nB : null;

  return {
    onlyA: cOnlyA,
    both: cBoth,
    onlyB: cOnlyB,
    neither: cNeither,
    nA,
    nB,
    notA,
    notB,
    union,
    total,
    additionFormula: nA + nB - cBoth,
    pA,
    pB,
    pAnd,
    pOr,
    pOnlyA,
    pOnlyB,
    pNotA,
    pNeither,
    pAGivenB,
    pBGivenA,
    independent,
  };
}

/**
 * Pick a fair volunteer either with replacement or without replacement (auto-cycling when exhausted).
 */
export function pickFairVolunteer(presentIds, usedIds = [], withoutReplacement = true, rng = Math.random) {
  const cleanPresent = Array.from(new Set(presentIds)).filter(Boolean);
  if (cleanPresent.length === 0) {
    return { pickedId: null, nextUsedIds: [], cycleReset: false };
  }

  if (!withoutReplacement) {
    const idx = Math.floor(rng() * cleanPresent.length);
    return {
      pickedId: cleanPresent[idx],
      nextUsedIds: usedIds.filter(id => cleanPresent.includes(id)),
      cycleReset: false,
    };
  }

  const validUsed = usedIds.filter(id => cleanPresent.includes(id));
  let pool = cleanPresent.filter(id => !validUsed.includes(id));
  let cycleReset = false;

  if (pool.length === 0) {
    pool = [...cleanPresent];
    cycleReset = true;
  }

  const idx = Math.floor(rng() * pool.length);
  const pickedId = pool[idx];
  const nextUsedIds = cycleReset ? [pickedId] : [...validUsed, pickedId];

  return { pickedId, nextUsedIds, cycleReset };
}

/**
 * Shuffle and split present student IDs into balanced groups, avoiding any single-student group when size >= 2.
 */
export function makeBalancedGroups(presentIds, groupSize = 2, rng = Math.random) {
  const clean = Array.from(new Set(presentIds)).filter(Boolean);
  if (clean.length === 0) return [];

  const targetSize = Math.max(2, Math.trunc(groupSize));
  const shuffled = [...clean];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  if (shuffled.length <= targetSize) {
    return [shuffled];
  }

  const groups = [];
  for (let i = 0; i < shuffled.length; i += targetSize) {
    groups.push(shuffled.slice(i, i + targetSize));
  }

  // Avoid leaving a solo student in the final group
  if (groups.length >= 2 && groups[groups.length - 1].length === 1) {
    const last = groups.pop();
    const prev = groups[groups.length - 1];
    if (prev.length >= 3) {
      last.unshift(prev.pop());
      groups.push(last);
    } else {
      prev.push(last[0]);
    }
  }

  return groups;
}

export const MAX_PRACTICE_POINTS = 25;
export const MAX_BONUS_POINTS = 10;

export const PROGRESS_STAGES = Object.freeze([
  Object.freeze({ key: 'base', label: 'Base Camp', min: 0, max: 6, icon: '🏕️' }),
  Object.freeze({ key: 'trail', label: 'Trail Blazer', min: 7, max: 13, icon: '🥾' }),
  Object.freeze({ key: 'spotter', label: 'Trap Spotter', min: 14, max: 19, icon: '🧭' }),
  Object.freeze({ key: 'summit', label: 'Probability Summit', min: 20, max: 35, icon: '🏔️' }),
]);

export const PRACTICE_CHECKPOINTS = Object.freeze([
  Object.freeze({
    id: 'cp1',
    shortLabel: 'CP1 · 6 pts',
    title: 'Basics, Venns, Two-Way Tables & Addition Rule',
    bookletSets: 'Sets A–C (0:00–0:35)',
    maxPoints: 6,
    theory: Object.freeze([
      'P(E) = favourable outcomes / total equally likely outcomes (0 ≤ P(E) ≤ 1); complement P(not E) = 1 − P(E).',
      'Experimental probability: P_exp(E) = frequency of E / total trials; expected count in N trials ≈ P(E) × N.',
      'Mutually exclusive events cannot occur together: P(A and B) = 0.',
      'Venn diagrams and Two-Way tables show the exact same 4 disjoint regions (Both, A only, B only, Neither).',
      'Addition Rule: P(A or B) = P(A) + P(B) − P(A and B) — subtract the overlap so it is never counted twice.',
    ]),
    examples: Object.freeze([
      'Ex 1.1 (Sample Space & Complement): Letter from MATHEMATICS (11 letters, 4 vowels: A, A, E, I; two M’s) → P(vowel) = 4/11, P(not vowel) = 7/11, P(M or vowel) = 2/11 + 4/11 = 6/11.',
      'Ex 1.2 (Expected Frequency): Weighted spinner lands on Blue 28 times in 80 spins → P_exp(Blue) = 28/80 = 7/20 = 0.35 → expected in 200 spins ≈ 0.35 × 200 = 70.',
      'Ex 1.3 (52-Card Overlap Trap): P(diamond or queen) = (13 + 4 − 1)/52 = 16/52 = 4/13 (Queen of Diamonds); P(red or king) = (26 + 4 − 2)/52 = 28/52 = 7/13.',
      'Ex 1.4 (Venn ↔ Two-Way Table): 30 students: 18 soccer (S), 14 swim (W), 6 both → S only = 12, W only = 8, Neither = 4 → P(S or W) = 26/30 = 13/15, P(neither) = 4/30 = 2/15.',
    ]),
    tryChecks: Object.freeze([
      Object.freeze({
        code: 'Try 1A',
        prompt: 'A fair 12-sided die (1–12) is rolled. Find P(prime) and P(at least 10).',
        answer: 'Primes = {2, 3, 5, 7, 11} (1 is NOT prime!) → P(prime) = 5/12.  At least 10 = {10, 11, 12} → 3/12 = 1/4.',
      }),
      Object.freeze({
        code: 'Try 1B',
        prompt: 'Out of 22 students, 15 like ramen, 11 like sushi, and 2 like neither. How many like BOTH?',
        answer: 'Inside circles = 22 − 2 = 20 → Both = 15 + 11 − 20 = 6 students.',
      }),
    ]),
    questions: Object.freeze([
      Object.freeze({
        code: 'Q1.1',
        marks: 2,
        prompt: 'One card is drawn from a 52-card deck. Find (a) P(spade or jack) [1 pt] and (b) P(neither spade nor jack) [1 pt].',
        answer: '(a) 4/13 (16/52)   (b) 9/13 (36/52)',
        working: '(a) 13 spades + 4 jacks − 1 Jack of Spades = 16/52 = 4/13.  (b) Complement: 1 − 4/13 = 9/13.',
      }),
      Object.freeze({
        code: 'Q1.2',
        marks: 2,
        prompt: 'In a club of 25 students, every student plays chess (C) and/or table tennis (T). 16 play chess and 14 play table tennis. Find (a) how many play both [1 pt] and (b) P(chess only) [1 pt].',
        answer: '(a) 5 students   (b) 11/25',
        working: '(a) Both = 16 + 14 − 25 = 5.  (b) Chess only = 16 − 5 = 11 → P(chess only) = 11/25.',
      }),
      Object.freeze({
        code: 'Q1.3',
        marks: 2,
        prompt: 'Survey of 20 teens: 12 drink bubble tea (B), 9 drink matcha (M), 5 drink both. (a) Complete the Two-Way Table [1 pt] and (b) find P(B or M) [1 pt].',
        answer: '(a) M row: [5, 4 | 9], not M row: [7, 4 | 11], Cols: [12, 8 | 20]   (b) 4/5 (16/20)',
        working: '(a) Both=5, M only=9−5=4, B only=12−5=7, Neither=20−16=4.  (b) (12 + 9 − 5)/20 = 16/20 = 4/5.',
      }),
    ]),
    bonusQuestion: Object.freeze({
      code: 'Bonus 1',
      title: 'Set B/C Bridge (Fast Finisher)',
      prompt: 'Of 40 cars at a dealership, 24 are electric (E), 19 are sports models (S), and 7 are neither electric nor sports. Find P(electric only).',
      answer: 'Inside circles = 40 − 7 = 33 → Both = 24 + 19 − 33 = 10 → E only = 24 − 10 = 14 → 14/40 = 7/20.',
    }),
  }),
  Object.freeze({
    id: 'cp2',
    shortLabel: 'CP2 · 6 pts',
    title: 'Conditional Probability ("Shrink the Universe")',
    bookletSets: 'Set D (0:35–0:55)',
    maxPoints: 6,
    theory: Object.freeze([
      'P(A | B) means the probability of A given that B has already occurred.',
      'Shrink the Universe: discard everything outside B so the denominator shrinks to n(B): P(A | B) = n(A and B) / n(B).',
      'Order matters: P(A | B) and P(B | A) usually differ because their denominators differ.',
      'Mutually exclusive events have n(A and B) = 0, so P(A | B) = 0.',
    ]),
    examples: Object.freeze([
      'Ex 2.1 (From Ex 1.4): Both = 6, n(S) = 18, n(W) = 14 → P(S | W) = 6/14 = 3/7, whereas P(W | S) = 6/18 = 1/3.',
      'Ex 2.2 (Shrunk Die Universe): Fair 6-sided die, told "number is even" → universe shrinks to {2, 4, 6} → P(> 3 | even) = 2/3.',
      'Ex 2.3 (Sofia’s Two-Coin Paradox · Set D Q9): {HH, HT, TH, TT} shrinks to {HH, HT, TH} (3 outcomes) → P(other is Tail | ≥ 1 Head) = 2/3 (NOT 1/2!).',
    ]),
    tryChecks: Object.freeze([
      Object.freeze({
        code: 'Try 2A',
        prompt: 'Order Matters on a 52-card deck: find (i) P(Ace | red card) and (ii) P(red card | Ace).',
        answer: '(i) 26 red cards, 2 red Aces → 2/26 = 1/13.  (ii) 4 Aces, 2 red → 2/4 = 1/2.',
      }),
      Object.freeze({
        code: 'Try 2B',
        prompt: 'A 10-sided die (1–10) is rolled and the result is even. Find P(multiple of 4 | even).',
        answer: 'Shrunk universe = {2, 4, 6, 8, 10} (5 outcomes); multiples of 4 = {4, 8} → 2/5.',
      }),
    ]),
    questions: Object.freeze([
      Object.freeze({
        code: 'Q2.1',
        marks: 2,
        prompt: 'Venn diagram of 18 students: Art only = 5, Both = 4, Music only = 6, Neither = 3. Find (a) P(Art | Music) [1 pt] and (b) P(Music | Art) [1 pt].',
        answer: '(a) 2/5 (4/10)   (b) 4/9',
        working: '(a) n(Music) = 4 + 6 = 10 → 4/10 = 2/5.  (b) n(Art) = 5 + 4 = 9 → 4/9.',
      }),
      Object.freeze({
        code: 'Q2.2',
        marks: 2,
        prompt: 'Of 24 café customers, 14 ordered coffee (C), 10 ordered a pastry (P), and 6 ordered both. Find (a) P(C | P) [1 pt] and (b) P(P | not C) [1 pt].',
        answer: '(a) 3/5 (6/10)   (b) 2/5 (4/10)',
        working: 'C only=8, Both=6, P only=4, Neither=6. (a) n(P)=10 → 6/10 = 3/5. (b) n(not C)=4+6=10 → 4/10 = 2/5.',
      }),
      Object.freeze({
        code: 'Q2.3',
        marks: 2,
        prompt: '(a) Fair 8-sided die (1–8) rolled; told number > 3. Find P(even | > 3) [1 pt].  (b) Card from 52-card deck: find P(Queen | black card) [1 pt].',
        answer: '(a) 3/5   (b) 1/13 (2/26)',
        working: '(a) > 3 = {4, 5, 6, 7, 8} (5 outcomes); even = {4, 6, 8} → 3/5.  (b) 26 black cards, 2 black Queens → 2/26 = 1/13.',
      }),
    ]),
    bonusQuestion: Object.freeze({
      code: 'Bonus 2',
      title: 'Set D/E Bridge (Fast Finisher)',
      prompt: 'Two fair 6-sided dice are rolled and you are told the sum is 8. Find P(at least one 6 | sum = 8).',
      answer: 'Sums of 8 = {(2,6), (3,5), (4,4), (5,3), (6,2)} (5 outcomes); 2 contain a 6 → 2/5.',
    }),
  }),
  Object.freeze({
    id: 'cp3',
    shortLabel: 'CP3 · 6 pts',
    title: 'Two-Step Outcome Tables & Repeated Letters',
    bookletSets: 'Set E (1:05–1:28)',
    maxPoints: 6,
    theory: Object.freeze([
      'Draw a 2D outcome table (1st pick across top, 2nd pick down side) to list every ordered pair.',
      'With replacement: n × n = n² outcomes. Without replacement: cross out the main diagonal (×) → n(n − 1) outcomes.',
      'Repeated-letter rule (e.g. NOON / homework LEVEL): give each physical letter tile its own row and column; only the diagonal is crossed out.',
    ]),
    examples: Object.freeze([
      'Ex 3.1 (CAT Comparison): 2 letters with replacement = 9 outcomes (P(same) = 3/9 = 1/3); without replacement = 6 outcomes (P(C and T) = 2/6 = 1/3).',
      'Ex 3.2 (MOON Without Replacement): Tiles M, O1, O2, N → 4 × 3 = 12 outcomes; (O1,O2) & (O2,O1) give P(same letter) = 2/12 = 1/6 (NOT 0!).',
      'Ex 3.3 (Two 6-Sided Dice Quiz · Set E Q7): 36 outcomes; P(sum = 7) = 6/36 = 1/6; P(sum ≥ 10) = 6/36 = 1/6 ≈ 16.7% (Min’s 10% guess is wrong!).',
    ]),
    tryChecks: Object.freeze([
      Object.freeze({
        code: 'Try 3A',
        prompt: 'Two letters are drawn WITHOUT replacement from DAD. Find P(both are D).',
        answer: 'Tiles D1, A, D2 → 3 × 2 = 6 outcomes. Pairs (D1, D2) and (D2, D1) give 2/6 = 1/3.',
      }),
      Object.freeze({
        code: 'Try 3B',
        prompt: 'A coin is tossed and a 4-sided die (1–4) is rolled. State total outcomes and find P(Head and even).',
        answer: '2 × 4 = 8 outcomes; favourable are (H, 2), (H, 4) → 2/8 = 1/4.',
      }),
    ]),
    questions: Object.freeze([
      Object.freeze({
        code: 'Q3.1',
        marks: 2,
        prompt: 'Two digits are chosen from {1, 2, 5} WITHOUT replacement (1st = tens, 2nd = units). (a) List sample space & total [1 pt].  (b) Find P(number > 20) [1 pt].',
        answer: '(a) {12, 15, 21, 25, 51, 52} → 6 outcomes   (b) 2/3 (4/6)',
        working: '(a) 3 × 2 = 6 two-digit numbers.  (b) Numbers > 20 are 21, 25, 51, 52 → 4/6 = 2/3.',
      }),
      Object.freeze({
        code: 'Q3.2',
        marks: 2,
        prompt: 'Two letters are drawn WITHOUT replacement from the word NOON. (a) Total ordered outcomes [1 pt].  (b) Find P(both letters are the same) [1 pt].',
        answer: '(a) 12 outcomes   (b) 1/3 (4/12)',
        working: '(a) Tiles N1, O1, O2, N2 → 4 × 3 = 12.  (b) Same-letter pairs: (N1,N2), (N2,N1), (O1,O2), (O2,O1) → 4/12 = 1/3.',
      }),
      Object.freeze({
        code: 'Q3.3',
        marks: 2,
        prompt: 'A fair 4-sided die (1–4) is rolled twice and the sum is recorded (16 outcomes). Find (a) P(sum = 6) [1 pt] and (b) P(sum ≥ 6) [1 pt].',
        answer: '(a) 3/16   (b) 3/8 (6/16)',
        working: '(a) Sum 6: (2,4), (3,3), (4,2) → 3/16.  (b) Sum 6 (3) + Sum 7 (2) + Sum 8 (1) = 6/16 = 3/8.',
      }),
    ]),
    bonusQuestion: Object.freeze({
      code: 'Bonus 3',
      title: 'Set E Extension (Fast Finisher)',
      prompt: 'Two coins are drawn WITHOUT replacement from {10c, 20c, 50c, $1}. Find P(total value ≥ $1.10).',
      answer: '12 ordered pairs. Any pair with $1 totals ≥ $1.10 (6 pairs); without $1 max is 70c → 6/12 = 1/2.',
    }),
  }),
  Object.freeze({
    id: 'cp4',
    shortLabel: 'CP4 · 7 pts',
    title: 'Tree Diagrams & Dependent vs Independent Events',
    bookletSets: 'Sets F–G (1:28–1:50)',
    maxPoints: 7,
    theory: Object.freeze([
      'Each fork of branches sums to 1. Multiply ALONG branches for an outcome; ADD DOWN matching paths.',
      'With replacement = Independent (constant denominators); Without replacement = Dependent (denominators drop by 1).',
      'Complement shortcut: P(at least one A) = 1 − P(no A).',
      'Independence Test (Set G): Events A and B are independent if and only if P(A) = P(A | B). Coins and dice have no memory.',
    ]),
    examples: Object.freeze([
      'Ex 4.1 (3 Blue, 2 Green without replacement): (B,B)=3/10, (B,G)=3/10, (G,B)=3/10, (G,G)=1/10 → P(exactly 1 Blue) = 3/5; P(at least 1 Blue) = 1 − 1/10 = 9/10.',
      'Ex 4.2 (Two-Box Choice · Set F Q4): Box 1 (1R, 3Y), Box 2 (3R, 1Y) → P(Box 2 & Red) = 1/2 × 3/4 = 3/8; P(Red) = 1/8 + 3/8 = 1/2.',
      'Ex 4.3 (3-Stage Coin Shortcut): P(at least 1 Tail in 3 tosses) = 1 − P(HHH) = 1 − (1/2)³ = 7/8.',
      'Ex 4.4 (Independence Check · Set G Q5): Venn of 12 (A only=4, Both=2, B only=4, Neither=2) → P(A) = 6/12 = 1/2 ≠ P(A | B) = 2/6 = 1/3 → NOT independent.',
    ]),
    tryChecks: Object.freeze([
      Object.freeze({
        code: 'Try 4A',
        prompt: 'Bag has 2 Red & 3 Blue marbles. Two drawn: find P(R, R) (i) with replacement and (ii) without.',
        answer: '(i) With replacement: (2/5)(2/5) = 4/25.  (ii) Without replacement: (2/5)(1/4) = 2/20 = 1/10.',
      }),
      Object.freeze({
        code: 'Try 4B',
        prompt: 'Felix tossed 6 Heads in a row. Find (i) P(7th toss is H) and (ii) P(all 7 tosses are H before starting).',
        answer: '(i) Coins have no memory → 1/2.  (ii) Before tossing all 7: (1/2)^7 = 1/128.',
      }),
    ]),
    questions: Object.freeze([
      Object.freeze({
        code: 'Q4.1',
        marks: 3,
        prompt: 'A pouch has 5 Gold (G) and 3 Silver (S) tokens; 2 are drawn WITHOUT replacement. (a) Draw tree & 4 outcome probs [1 pt]. (b) P(exactly 1 Gold) [1 pt]. (c) P(at least 1 Gold) [1 pt].',
        answer: '(a) GG=5/14, GS=15/56, SG=15/56, SS=3/28   (b) 15/28 (30/56)   (c) 25/28',
        working: '(a) GG=(5/8)(4/7)=5/14; GS=(5/8)(3/7)=15/56; SG=(3/8)(5/7)=15/56; SS=(3/8)(2/7)=3/28. (b) 15/56+15/56=30/56=15/28. (c) 1−3/28=25/28.',
      }),
      Object.freeze({
        code: 'Q4.2',
        marks: 2,
        prompt: 'Chance of rain Saturday is 0.3. After a rainy day, Sunday rain = 0.8; after a dry day, Sunday rain = 0.2. Find (a) P(both rainy) [1 pt] and (b) P(rain on Sunday) [1 pt].',
        answer: '(a) 0.24   (b) 0.38',
        working: '(a) 0.3 × 0.8 = 0.24.  (b) P(R,R) + P(Dry,R) = (0.3 × 0.8) + (0.7 × 0.2) = 0.24 + 0.14 = 0.38.',
      }),
      Object.freeze({
        code: 'Q4.3',
        marks: 2,
        prompt: '(a) Venn of 20 items (A only=6, Both=4, B only=4, Neither=6): find P(A) and P(A | B) and state if independent [1 pt].  (b) Fair 6-sided die rolled 3 times: find P(three 5s in a row) [1 pt].',
        answer: '(a) P(A)=1/2, P(A|B)=1/2 → Yes, independent   (b) 1/216',
        working: '(a) P(A)=10/20=1/2 and P(A|B)=4/8=1/2 (equal → independent).  (b) (1/6)³ = 1/216.',
      }),
    ]),
    bonusQuestion: Object.freeze({
      code: 'Bonus 4',
      title: '3-Stage Tree Shortcut (Fast Finisher)',
      prompt: 'A box holds 4 Red and 2 White balls. Three balls are drawn WITHOUT replacement. Find (i) P(all 3 Red) and (ii) P(at least 1 Red).',
      answer: '(i) (4/6)(3/5)(2/4) = 24/120 = 1/5.  (ii) Only 2 Whites exist so P(WWW)=0 → P(≥ 1 Red) = 1 − 0 = 1 (certain!).',
    }),
  }),
]);

export const SAMPLE_CLASS_SCORES = Object.freeze({});

export const SAMPLE_SIMPLE_POINTS = Object.freeze({});

/**
 * Simple single-score leaderboard ranking for classroom point tracking.
 */
export function computeSimpleLeaderboard({ students = SUNDAY_STUDENTS, points = {}, attendance = {} } = {}) {
  const present = students.filter(s => attendance[s.id] !== false);
  const entries = present.map((student, index) => ({
    student,
    index,
    points: Math.max(0, Math.round(Number(points?.[student.id]) || 0)),
  }));

  entries.sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    return a.index - b.index;
  });

  const maxPoints = entries.reduce((mx, e) => Math.max(mx, e.points), 0);
  const hasStarted = maxPoints > 0;

  const rankCounts = new Map();
  let prevRank = 1;
  const ranked = entries.map((entry, idx) => {
    const rank = idx === 0 ? 1 : entry.points === entries[idx - 1].points ? prevRank : idx + 1;
    prevRank = rank;
    rankCounts.set(rank, (rankCounts.get(rank) || 0) + 1);
    const percent = entry.points > 0 && maxPoints > 0
      ? Math.min(100, Math.round((entry.points / maxPoints) * 100))
      : 0;
    return {
      student: entry.student,
      index: entry.index,
      points: entry.points,
      percent,
      rank,
    };
  });

  const rows = ranked.map(row => ({
    ...row,
    isTied: (rankCounts.get(row.rank) || 0) > 1,
  }));

  return {
    rows,
    podium: hasStarted ? rows.slice(0, 3) : [],
    hasStarted,
    maxPoints,
  };
}

/**
 * Preset scoring blueprints for multi-class / multi-subject tutor classes.
 */
export const CHECKPOINT_PRESETS = Object.freeze({
  prob4: Object.freeze({
    id: 'prob4',
    label: '4 Checkpoints · Prob Set (25 pts)',
    checkpoints: PRACTICE_CHECKPOINTS,
  }),
  quiz3: Object.freeze({
    id: 'quiz3',
    label: '3 Quizzes (30 pts)',
    checkpoints: Object.freeze([
      Object.freeze({ id: 'cp1', shortLabel: 'Quiz 1 · 10 pts', title: 'Quiz 1', bookletSets: 'Quiz 1', maxPoints: 10 }),
      Object.freeze({ id: 'cp2', shortLabel: 'Quiz 2 · 10 pts', title: 'Quiz 2', bookletSets: 'Quiz 2', maxPoints: 10 }),
      Object.freeze({ id: 'cp3', shortLabel: 'Quiz 3 · 10 pts', title: 'Quiz 3', bookletSets: 'Quiz 3', maxPoints: 10 }),
    ]),
  }),
  checks5: Object.freeze({
    id: 'checks5',
    label: '5 Quick Rounds (25 pts)',
    checkpoints: Object.freeze([
      Object.freeze({ id: 'cp1', shortLabel: 'R1 · 5 pts', title: 'Round 1', bookletSets: 'Round 1', maxPoints: 5 }),
      Object.freeze({ id: 'cp2', shortLabel: 'R2 · 5 pts', title: 'Round 2', bookletSets: 'Round 2', maxPoints: 5 }),
      Object.freeze({ id: 'cp3', shortLabel: 'R3 · 5 pts', title: 'Round 3', bookletSets: 'Round 3', maxPoints: 5 }),
      Object.freeze({ id: 'cp4', shortLabel: 'R4 · 5 pts', title: 'Round 4', bookletSets: 'Round 4', maxPoints: 5 }),
      Object.freeze({ id: 'cp5', shortLabel: 'R5 · 5 pts', title: 'Round 5', bookletSets: 'Round 5', maxPoints: 5 }),
    ]),
  }),
  quick20: Object.freeze({
    id: 'quick20',
    label: 'Single Lesson Points (20 pts)',
    checkpoints: Object.freeze([
      Object.freeze({ id: 'cp1', shortLabel: 'Class · 20 pts', title: 'Lesson Points', bookletSets: 'In-Class', maxPoints: 20 }),
    ]),
  }),
});

/**
 * Compute clamped in-class practice totals, milestone stage, and suggested homework signal.
 * Supports both default 4-checkpoint Probability classes and custom tutor checkpoints.
 */
export function computeStudentProgress(scores = {}, checkpoints = PRACTICE_CHECKPOINTS) {
  const cpList = Array.isArray(checkpoints) && checkpoints.length > 0 ? checkpoints : PRACTICE_CHECKPOINTS;
  const clamp = (val, max) => {
    const n = Number(val);
    if (!Number.isFinite(n)) return 0;
    return Math.max(0, Math.min(max, Math.round(n)));
  };

  const byId = {};
  let practiceTotal = 0;
  let maxTotal = 0;
  let completedCheckpoints = 0;

  cpList.forEach(cp => {
    const val = clamp(scores?.[cp.id], cp.maxPoints);
    byId[cp.id] = val;
    practiceTotal += val;
    maxTotal += Number(cp.maxPoints) || 0;
    if (val > 0) completedCheckpoints += 1;
  });

  if (maxTotal <= 0) maxTotal = MAX_PRACTICE_POINTS;
  const bonus = clamp(scores?.bonus, MAX_BONUS_POINTS);
  const total = practiceTotal + bonus;
  const percent = Math.min(100, Math.round((total / maxTotal) * 100));

  const stage =
    percent >= 80 ? PROGRESS_STAGES[3]
      : percent >= 56 ? PROGRESS_STAGES[2]
      : percent >= 28 ? PROGRESS_STAGES[1]
      : PROGRESS_STAGES[0];
  const suggestedSignal = percent >= 80 ? 'depth' : percent >= 48 ? 'ontrack' : 'support';

  return {
    ...byId,
    byId,
    bonus,
    practiceTotal,
    total,
    maxTotal,
    percent,
    completedCheckpoints,
    stage,
    suggestedSignal,
  };
}

/**
 * Extract cumulative scores up to a given lesson checkpoint round.
 */
export function getScoreSubsetForRound(scores = {}, roundKey = 'live', checkpoints = PRACTICE_CHECKPOINTS) {
  const s = scores || {};
  const cpList = Array.isArray(checkpoints) && checkpoints.length > 0 ? checkpoints : PRACTICE_CHECKPOINTS;
  const out = {};

  if (roundKey === 'start') {
    cpList.forEach(cp => { out[cp.id] = 0; });
    out.bonus = 0;
    return out;
  }
  if (roundKey === 'live') {
    cpList.forEach(cp => { out[cp.id] = s[cp.id] || 0; });
    out.bonus = s.bonus || 0;
    return out;
  }

  const targetIdx = cpList.findIndex(cp => cp.id === roundKey);
  const cutoff = targetIdx >= 0 ? targetIdx : cpList.length - 1;
  cpList.forEach((cp, idx) => {
    out[cp.id] = idx <= cutoff ? (s[cp.id] || 0) : 0;
  });
  out.bonus = 0;
  return out;
}

/**
 * Detect which checkpoint round the class has reached based on present students' scores.
 */
export function detectActiveRound(
  students = SUNDAY_STUDENTS,
  practiceScores = {},
  attendance = {},
  checkpoints = PRACTICE_CHECKPOINTS,
) {
  const cpList = Array.isArray(checkpoints) && checkpoints.length > 0 ? checkpoints : PRACTICE_CHECKPOINTS;
  const present = students.filter(s => attendance[s.id] !== false);
  const hasAny = key => present.some(s => (Number(practiceScores[s.id]?.[key]) || 0) > 0);
  const isDefaultProb = cpList === PRACTICE_CHECKPOINTS;

  for (let i = cpList.length - 1; i >= 0; i -= 1) {
    const cp = cpList[i];
    if (hasAny(cp.id) || (i === 0 && hasAny('bonus'))) {
      const prev = i > 0 ? cpList[i - 1] : null;
      if (isDefaultProb) {
        const defaultLabels = {
          cp4: 'After CP4 (Sets F–G)',
          cp3: 'After CP3 (Set E)',
          cp2: 'After CP2 (Set D)',
          cp1: 'After CP1 (Sets A–C)',
        };
        const defaultBaselines = {
          cp4: 'vs After CP3',
          cp3: 'vs After CP2',
          cp2: 'vs After CP1',
          cp1: 'Opening Round',
        };
        return {
          currentRound: cp.id,
          previousRound: prev ? prev.id : 'start',
          label: defaultLabels[cp.id] || cp.title,
          baselineLabel: defaultBaselines[cp.id] || 'Opening Round',
        };
      }
      return {
        currentRound: cp.id,
        previousRound: prev ? prev.id : 'start',
        label: `After ${cp.title || cp.id.toUpperCase()}`,
        baselineLabel: prev ? `vs After ${prev.title || prev.id.toUpperCase()}` : 'Opening Round',
      };
    }
  }
  return { currentRound: 'start', previousRound: 'start', label: 'Ready to Start', baselineLabel: 'Start of Lesson' };
}

/**
 * Rank present students using standard competition ranking (1, 1, 3) by total score.
 */
export function rankStudentsFromScores(presentStudents, scoresMap = {}, checkpoints = PRACTICE_CHECKPOINTS) {
  const decorated = presentStudents.map((student, index) => ({
    student,
    prog: computeStudentProgress(scoresMap[student.id] || {}, checkpoints),
    index,
  }));

  decorated.sort((a, b) => {
    if (b.prog.total !== a.prog.total) return b.prog.total - a.prog.total;
    if (b.prog.practiceTotal !== a.prog.practiceTotal) return b.prog.practiceTotal - a.prog.practiceTotal;
    if (b.prog.completedCheckpoints !== a.prog.completedCheckpoints) return b.prog.completedCheckpoints - a.prog.completedCheckpoints;
    return a.index - b.index;
  });

  const rankCounts = new Map();
  decorated.forEach((row, i) => {
    const rank = i === 0 ? 1 : row.prog.total === decorated[i - 1].prog.total ? decorated[i - 1].rank : i + 1;
    row.rank = rank;
    rankCounts.set(rank, (rankCounts.get(rank) || 0) + 1);
  });

  return decorated.map(row => ({
    ...row,
    isTied: (rankCounts.get(row.rank) || 0) > 1,
  }));
}

function rankBaselineTotals(presentStudents, baselineTotals = {}) {
  const rows = presentStudents.map((student, index) => ({
    id: student.id,
    total: Math.max(0, Math.round(Number(baselineTotals[student.id]) || 0)),
    index,
  }));
  rows.sort((a, b) => (b.total !== a.total ? b.total - a.total : a.index - b.index));
  const map = new Map();
  let prevRank = 1;
  rows.forEach((row, i) => {
    const rank = i === 0 ? 1 : row.total === rows[i - 1].total ? prevRank : i + 1;
    prevRank = rank;
    map.set(row.id, { rank, total: row.total });
  });
  return map;
}

/**
 * Compute full leaderboard standings, podium, rank movement, and biggest climber highlights.
 */
export function computeLeaderboard({
  students = SUNDAY_STUDENTS,
  practiceScores = {},
  attendance = {},
  roundView = 'live',
  customBaseline = null,
  checkpoints = PRACTICE_CHECKPOINTS,
} = {}) {
  const cpList = Array.isArray(checkpoints) && checkpoints.length > 0 ? checkpoints : PRACTICE_CHECKPOINTS;
  const maxPerStudent = cpList.reduce((sum, cp) => sum + (Number(cp.maxPoints) || 0), 0) || MAX_PRACTICE_POINTS;
  const present = students.filter(s => attendance[s.id] !== false);
  const activeRound = detectActiveRound(present, practiceScores, attendance, cpList);

  const currentScoresMap = {};
  present.forEach(s => {
    currentScoresMap[s.id] = getScoreSubsetForRound(practiceScores[s.id] || {}, roundView, cpList);
  });
  const rankedRows = rankStudentsFromScores(present, currentScoresMap, cpList);
  const hasStarted = rankedRows.some(r => r.prog.total > 0);

  let prevMap = new Map();
  let compareRanksEnabled = false;
  let baselineLabel = activeRound.baselineLabel;

  const roundPrevLookup = {
    start: { key: 'start', label: 'Start of Lesson' },
    live: { key: activeRound.previousRound, label: activeRound.baselineLabel },
  };
  cpList.forEach((cp, idx) => {
    const prev = idx > 0 ? cpList[idx - 1] : null;
    roundPrevLookup[cp.id] = {
      key: prev ? prev.id : 'start',
      label: prev ? `vs After ${cpList === PRACTICE_CHECKPOINTS ? prev.id.toUpperCase() : prev.title}` : 'Opening Round',
    };
  });

  if (roundView === 'live' && customBaseline && customBaseline.totals) {
    prevMap = rankBaselineTotals(present, customBaseline.totals);
    compareRanksEnabled = present.some(s => (Number(customBaseline.totals[s.id]) || 0) > 0);
    baselineLabel = customBaseline.label || 'Custom Snapshot';
  } else {
    const prevCfg = roundPrevLookup[roundView] || roundPrevLookup.live;
    baselineLabel = prevCfg.label;
    if (prevCfg.key !== 'start') {
      const prevScoresMap = {};
      present.forEach(s => {
        prevScoresMap[s.id] = getScoreSubsetForRound(practiceScores[s.id] || {}, prevCfg.key, cpList);
      });
      const prevRows = rankStudentsFromScores(present, prevScoresMap, cpList);
      prevRows.forEach(r => prevMap.set(r.student.id, { rank: r.rank, total: r.prog.total }));
      compareRanksEnabled = prevRows.some(r => r.prog.total > 0);
    }
  }

  const rows = rankedRows.map(row => {
    const prevEntry = prevMap.get(row.student.id);
    const prevRank = prevEntry ? prevEntry.rank : row.rank;
    const prevTotal = prevEntry ? prevEntry.total : 0;
    const pointsDelta = row.prog.total - prevTotal;
    const rankDelta = compareRanksEnabled ? prevRank - row.rank : 0;

    let movementType = 'steady';
    if (!hasStarted) movementType = 'ready';
    else if (!compareRanksEnabled) movementType = row.prog.total > 0 ? 'debut' : 'steady';
    else if (rankDelta > 0) movementType = 'up';
    else if (rankDelta < 0) movementType = 'down';

    return {
      ...row,
      prevRank,
      prevTotal,
      pointsDelta,
      rankDelta,
      movementType,
    };
  });

  let biggestClimbers = [];
  if (compareRanksEnabled) {
    const maxClimb = Math.max(0, ...rows.map(r => r.rankDelta));
    if (maxClimb > 0) {
      biggestClimbers = rows.filter(r => r.rankDelta === maxClimb);
    }
  } else if (hasStarted) {
    const maxPts = Math.max(0, ...rows.map(r => r.pointsDelta));
    if (maxPts > 0) {
      biggestClimbers = rows.filter(r => r.pointsDelta === maxPts).slice(0, 2);
    }
  }

  const totalClassPoints = rows.reduce((sum, r) => sum + r.prog.total, 0);
  const maxClassPoints = present.length * maxPerStudent;

  return {
    rows,
    podium: hasStarted ? rows.slice(0, 3) : [],
    hasStarted,
    compareRanksEnabled,
    activeRound,
    baselineLabel,
    biggestClimbers,
    totalClassPoints,
    maxClassPoints,
  };
}

/**
 * Full 34-animal Pixar mascot catalog (33 animated 8-frame sprites + newly generated Baby Unicorn).
 */
export const AVATAR_CATALOG = Object.freeze([
  Object.freeze({ id: 'arctic_fox', label: 'Arctic Fox', avatar: 'avatars/animal_arctic_fox.webp', spriteCls: 'fox', spriteSheet: 'assets/arctic_fox_wag_v2_sprite_v4.webp', isNew: false }),
  Object.freeze({ id: 'shiba_inu', label: 'Shiba Inu', avatar: 'avatars/animal_shiba_inu.webp', spriteCls: 'shiba-inu', spriteSheet: 'assets/shiba_inu_action_v3_sprite_v4.webp', isNew: false }),
  Object.freeze({ id: 'baby_dragon', label: 'Baby Dragon', avatar: 'avatars/animal_baby_dragon.webp', spriteCls: 'baby-dragon', spriteSheet: 'assets/baby_dragon_action_v3_sprite_v4.webp', isNew: false }),
  Object.freeze({ id: 'lion_cub', label: 'Lion Cub', avatar: 'avatars/animal_lion_cub.webp', spriteCls: 'lion-cub', spriteSheet: 'assets/lion_cub_action_v3_sprite_v4.webp', isNew: false }),
  Object.freeze({ id: 'red_panda', label: 'Red Panda', avatar: 'avatars/animal_red_panda.webp', spriteCls: 'red-panda', spriteSheet: 'assets/red_panda_action_v3_sprite_v4.webp', isNew: false }),
  Object.freeze({ id: 'bunny', label: 'Sunny Bunny', avatar: 'avatars/animal_bunny.webp', spriteCls: 'bunny', spriteSheet: 'assets/bunny_action_v3_sprite_v4.webp', isNew: false }),
  Object.freeze({ id: 'otter', label: 'Sea Otter', avatar: 'avatars/animal_otter.webp', spriteCls: 'otter', spriteSheet: 'assets/otter_action_v3_sprite_v4.webp', isNew: false }),
  Object.freeze({ id: 'kitten', label: 'Playful Kitten', avatar: 'avatars/animal_kitten.webp', spriteCls: 'kitten', spriteSheet: 'assets/kitten_jump_v2_sprite_v4.webp', isNew: false }),
  Object.freeze({ id: 'koala', label: 'Koala', avatar: 'avatars/animal_koala.webp', spriteCls: 'koala', spriteSheet: 'assets/koala_action_v3_sprite_v4.webp', isNew: false }),
  Object.freeze({ id: 'deer', label: 'Fawn Deer', avatar: 'avatars/animal_deer.png', spriteCls: 'deer', spriteSheet: 'assets/deer_action_v3_sprite_v4.webp', isNew: false }),
  Object.freeze({ id: 'owl', label: 'Wise Owl', avatar: 'avatars/animal_owl.webp', spriteCls: 'owl', spriteSheet: 'assets/owl_action_v3_sprite_v4.webp', isNew: false }),
  Object.freeze({ id: 'corgi', label: 'Happy Corgi', avatar: 'avatars/animal_corgi.webp', spriteCls: 'corgi', spriteSheet: 'assets/corgi_action_v4_sprite_v4.webp', isNew: false }),
  Object.freeze({ id: 'penguin', label: 'Penguin', avatar: 'avatars/animal_penguin.webp', spriteCls: 'penguin', spriteSheet: 'assets/penguin_wave_v2_sprite_v4.webp', isNew: false }),
  Object.freeze({ id: 'capybara', label: 'Capybara', avatar: 'avatars/animal_capybara.webp', spriteCls: 'capybara', spriteSheet: 'assets/capybara_action_v4_sprite_v4.webp', isNew: false }),
  Object.freeze({ id: 'bear_cub', label: 'Bear Cub', avatar: 'avatars/animal_bear_cub.webp', spriteCls: 'bear-cub', spriteSheet: 'assets/bear_cub_action_v3_sprite_v4.webp', isNew: false }),
  Object.freeze({ id: 'alpaca', label: 'Fluffy Alpaca', avatar: 'avatars/animal_alpaca.webp', spriteCls: 'alpaca', spriteSheet: 'assets/alpaca_action_v4_sprite_v4.webp', isNew: false }),
  Object.freeze({ id: 'panda', label: 'Giant Panda', avatar: 'avatars/animal_panda.webp', spriteCls: 'panda', spriteSheet: 'assets/panda_action_v4_sprite_v4.webp', isNew: false }),
  Object.freeze({ id: 'unicorn', label: 'Baby Unicorn', avatar: 'avatars/animal_unicorn.webp', spriteCls: 'portrait-bob', spriteSheet: null, isNew: true }),
  Object.freeze({ id: 'beaver', label: 'Busy Beaver', avatar: 'avatars/animal_beaver.webp', spriteCls: 'beaver', spriteSheet: 'assets/beaver_action_v4_sprite_v4.webp', isNew: true }),
  Object.freeze({ id: 'chinchilla', label: 'Chinchilla', avatar: 'avatars/animal_chinchilla.webp', spriteCls: 'chinchilla', spriteSheet: 'assets/chinchilla_action_v4_sprite_v4.webp', isNew: true }),
  Object.freeze({ id: 'duckling', label: 'Duckling', avatar: 'avatars/animal_duckling.webp', spriteCls: 'duckling', spriteSheet: 'assets/duckling_action_v4_sprite_v4.webp', isNew: true }),
  Object.freeze({ id: 'elephant', label: 'Baby Elephant', avatar: 'avatars/animal_elephant.webp', spriteCls: 'elephant', spriteSheet: 'assets/elephant_action_v4_sprite_v4.webp', isNew: true }),
  Object.freeze({ id: 'frog', label: 'Tree Frog', avatar: 'avatars/animal_frog.webp', spriteCls: 'frog', spriteSheet: 'assets/frog_action_v3_sprite_v4.webp', isNew: true }),
  Object.freeze({ id: 'giraffe', label: 'Baby Giraffe', avatar: 'avatars/animal_giraffe.webp', spriteCls: 'giraffe', spriteSheet: 'assets/giraffe_action_v4_sprite_v4.webp', isNew: true }),
  Object.freeze({ id: 'hamster', label: 'Hamster', avatar: 'avatars/animal_hamster.webp', spriteCls: 'hamster', spriteSheet: 'assets/hamster_action_v3_sprite_v4.webp', isNew: true }),
  Object.freeze({ id: 'hedgehog', label: 'Hedgehog', avatar: 'avatars/animal_hedgehog.webp', spriteCls: 'hedgehog', spriteSheet: 'assets/hedgehog_action_v4_sprite_v4.webp', isNew: true }),
  Object.freeze({ id: 'monkey', label: 'Playful Monkey', avatar: 'avatars/animal_monkey.webp', spriteCls: 'monkey', spriteSheet: 'assets/monkey_action_v3_sprite_v4.webp', isNew: true }),
  Object.freeze({ id: 'polar_bear', label: 'Polar Bear', avatar: 'avatars/animal_polar_bear.webp', spriteCls: 'polar-bear', spriteSheet: 'assets/polar_bear_action_v4_sprite_v4.webp', isNew: true }),
  Object.freeze({ id: 'raccoon', label: 'Raccoon', avatar: 'avatars/animal_raccoon.webp', spriteCls: 'raccoon', spriteSheet: 'assets/raccoon_action_v3_sprite_v4.webp', isNew: true }),
  Object.freeze({ id: 'seal', label: 'Baby Seal', avatar: 'avatars/animal_seal.webp', spriteCls: 'seal', spriteSheet: 'assets/seal_action_v3_sprite_v4.webp', isNew: true }),
  Object.freeze({ id: 'sloth', label: 'Cozy Sloth', avatar: 'avatars/animal_sloth.webp', spriteCls: 'sloth', spriteSheet: 'assets/sloth_action_v4_sprite_v4.webp', isNew: true }),
  Object.freeze({ id: 'squirrel', label: 'Squirrel', avatar: 'avatars/animal_squirrel.webp', spriteCls: 'squirrel', spriteSheet: 'assets/squirrel_action_v3_sprite_v4.webp', isNew: true }),
  Object.freeze({ id: 'tiger_cub', label: 'Tiger Cub', avatar: 'avatars/animal_tiger_cub.webp', spriteCls: 'tiger-cub', spriteSheet: 'assets/tiger_cub_action_v3_sprite_v4.webp', isNew: true }),
  Object.freeze({ id: 'wolf_pup', label: 'Wolf Pup', avatar: 'avatars/animal_wolf_pup.webp', spriteCls: 'wolf-pup', spriteSheet: 'assets/wolf_pup_action_v3_sprite_v4.webp', isNew: true }),
]);

/**
 * Animated 8-frame sprite-sheet metadata mapped by student avatar path.
 */
export const SUNDAY_SPRITES = Object.freeze({
  ...Object.fromEntries(
    AVATAR_CATALOG
      .filter(a => Boolean(a.spriteSheet))
      .map(a => [a.avatar, Object.freeze({ cls: a.spriteCls, sheet: a.spriteSheet })]),
  ),
  'avatars/animal_deer.webp': Object.freeze({ cls: 'deer', sheet: 'assets/deer_action_v3_sprite_v4.webp' }),
});

/**
 * 7 interactive adventure worlds for individual and team races.
 */
export const ADVENTURE_WORLDS = Object.freeze([
  Object.freeze({
    id: 'mountain',
    name: 'Mount Momentum',
    icon: '🏔️',
    actionLabel: '🧗 Hike Up!',
    bg: 'assets/mount_momentum_3d_bg.jpg',
    summitTitle: '🏔️ #1 Summit Peak',
    zones: Object.freeze({
      apex: '🏔️ Summit (80%+)',
      spotter: '🧭 Spotter Ridge (56–79%)',
      trail: '🥾 Trailhead (28–55%)',
      base: '🏕️ Base Camp (Start)',
    }),
    cheers: Object.freeze(['Onwards! 🚀', 'Odds looking good! 🎲', 'Summit bound! ⛰️', 'Unstoppable! ⭐', 'Keep climbing! 💪', 'Let’s gooo! 🏆']),
    particles: Object.freeze(['⭐', '✨', '🚀', '🔥', '🏔️', '🎯', '⚡', '💎', '💫']),
  }),
  Object.freeze({
    id: 'island',
    name: 'Coral Island Voyage',
    icon: '🏝️',
    actionLabel: '⛵ Set Sail!',
    bg: 'assets/world_island_3d_bg.jpg',
    summitTitle: '🗼 #1 Lighthouse Peak',
    zones: Object.freeze({
      apex: '🗼 Lighthouse Crest (80%+)',
      spotter: '🌺 Coral Bridge (56–79%)',
      trail: '🐚 Tide Trail (28–55%)',
      base: '🏖️ Lagoon Cove (Start)',
    }),
    cheers: Object.freeze(['Smooth sailing! ⛵', 'Making waves! 🌊', 'Island hopping! 🏝️', 'Lighthouse sight! 🗼', 'Sunshine boost! ☀️', 'Splash ahead! 🐬']),
    particles: Object.freeze(['🌊', '🐚', '🏝️', '⭐', '🌺', '⛵', '✨', '☀️', '🐠']),
  }),
  Object.freeze({
    id: 'jungle',
    name: 'Jungle Temple Trek',
    icon: '🌴',
    actionLabel: '🧭 Trek Up!',
    bg: 'assets/world_jungle_3d_bg.jpg',
    summitTitle: '🏛️ #1 Golden Temple',
    zones: Object.freeze({
      apex: '🏛️ Sun Temple (80%+)',
      spotter: '💦 Mist Falls (56–79%)',
      trail: '🌿 Fern Path (28–55%)',
      base: '🌺 Jungle Meadow (Start)',
    }),
    cheers: Object.freeze(['Roaring pace! 🔥', 'Temple treasure! 🏛️', 'Jungle sprint! 🌿', 'Waterfall leap! 💦', 'Trailblazer! 🧭', 'Golden idol! 🏆']),
    particles: Object.freeze(['🌿', '🌺', '✨', '💛', '💧', '🧭', '🌟', '🦜', '🔥']),
  }),
  Object.freeze({
    id: 'space',
    name: 'Cosmic Space Race',
    icon: '🚀',
    actionLabel: '🚀 Blast Off!',
    bg: 'assets/world_space_bg.svg',
    summitTitle: '👑 #1 Star Crown Planet',
    zones: Object.freeze({
      apex: '👑 Star Crown (80%+)',
      spotter: '🪐 Comet Belt (56–79%)',
      trail: '🌠 Rainbow Orbit (28–55%)',
      base: '🛸 Launch Pad (Start)',
    }),
    cheers: Object.freeze(['Liftoff! 🚀', 'Cosmic speed! 🌠', 'Orbit locked! 🪐', 'Supernova! 💥', 'To the stars! ⭐', 'Warp drive! ⚡']),
    particles: Object.freeze(['🚀', '⭐', '🌠', '🪐', '✨', '💫', '🌟', '⚡', '🌈']),
  }),
  Object.freeze({
    id: 'castle',
    name: 'Enchanted Sky Castle',
    icon: '🏰',
    actionLabel: '✨ Quest Up!',
    bg: 'assets/world_castle_bg.svg',
    summitTitle: '🏰 #1 Royal Sky Castle',
    zones: Object.freeze({
      apex: '🏰 Royal Spire (80%+)',
      spotter: '🌈 Rainbow Bridge (56–79%)',
      trail: '🪙 Golden Road (28–55%)',
      base: '🌸 Meadow Village (Start)',
    }),
    cheers: Object.freeze(['For the crown! 👑', 'Magic boost! ✨', 'Rainbow dash! 🌈', 'Castle gates! 🏰', 'Golden quest! 🌟', 'Champion! 🛡️']),
    particles: Object.freeze(['✨', '👑', '🌈', '🏰', '🌟', '💫', '💛', '🪄', '🎊']),
  }),
  Object.freeze({
    id: 'aurora',
    name: 'Polar Aurora Expedition',
    icon: '❄️',
    actionLabel: '🛷 Dash North!',
    bg: 'assets/world_aurora_bg.svg',
    summitTitle: '💎 #1 Ice Crystal Summit',
    zones: Object.freeze({
      apex: '💎 Crystal Peak (80%+)',
      spotter: '🌌 Aurora Ridge (56–79%)',
      trail: '🧊 Glacier Trail (28–55%)',
      base: '⛺ Snow Camp (Start)',
    }),
    cheers: Object.freeze(['Aurora glow! 🌌', 'Snow sprint! ❄️', 'Ice diamond! 💎', 'Polar rush! 🐻‍❄️', 'Frosty speed! 🛷', 'Northern star! ⭐']),
    particles: Object.freeze(['❄️', '💎', '🌌', '✨', '⭐', '🧊', '🫧', '🌟', '⚡']),
  }),
  Object.freeze({
    id: 'neon',
    name: 'Neon Sky Tower',
    icon: '🌆',
    actionLabel: '⚡ Power Up!',
    bg: 'assets/world_neon_bg.svg',
    summitTitle: '⚡ #1 Sky Observatory',
    zones: Object.freeze({
      apex: '⚡ Observatory (80%+)',
      spotter: '🚝 Skywalk Upper (56–79%)',
      trail: '🌉 Neon Bridge (28–55%)',
      base: '🌳 Garden Plaza (Start)',
    }),
    cheers: Object.freeze(['Hyper boost! ⚡', 'Neon surge! 💫', 'Skywalk dash! 🌆', 'Overdrive! 🔥', 'Top floor! 🏆', 'Level max! 🌟']),
    particles: Object.freeze(['⚡', '💫', '🌟', '✨', '🔥', '🚀', '💎', '🎆', '🎯']),
  }),
]);

export const TEAM_PALETTE = Object.freeze([
  Object.freeze({ id: 't1', name: 'Team Thunder', icon: '⚡', color: '#2563eb' }),
  Object.freeze({ id: 't2', name: 'Team Blaze', icon: '🔥', color: '#ea580c' }),
  Object.freeze({ id: 't3', name: 'Team Wave', icon: '🌊', color: '#0891b2' }),
  Object.freeze({ id: 't4', name: 'Team Nova', icon: '🌟', color: '#7c3aed' }),
  Object.freeze({ id: 't5', name: 'Team Emerald', icon: '🌿', color: '#059669' }),
  Object.freeze({ id: 't6', name: 'Team Sakura', icon: '🌸', color: '#db2777' }),
]);

/**
 * Create a mutable default team array of 2..6 teams.
 */
export function createDefaultTeams(count = 4) {
  const safeCount = Math.max(2, Math.min(TEAM_PALETTE.length, Number(count) || 4));
  return TEAM_PALETTE.slice(0, safeCount).map(t => ({ ...t }));
}

/**
 * Distribute students evenly across teams (round-robin).
 */
export function assignBalancedTeams(students = [], teams = []) {
  const teamIds = teams.map(t => t.id).filter(Boolean);
  if (teamIds.length === 0) return {};
  const map = {};
  students.forEach((student, idx) => {
    if (student?.id) map[student.id] = teamIds[idx % teamIds.length];
  });
  return map;
}

/**
 * Aggregate individual leaderboard rows into ranked team standings.
 */
export function computeTeamLeaderboard({ teams = [], rows = [], scoringMode = 'average', studentTeams = {} } = {}) {
  const mode = scoringMode === 'total' ? 'total' : 'average';
  const buckets = new Map();
  teams.forEach((team, idx) => {
    buckets.set(team.id, { team, index: idx, members: [], totalPoints: 0, maxPoints: 0, hasExplicitMax: false });
  });

  rows.forEach((row, idx) => {
    const fallbackTeamId = teams.length > 0 ? teams[idx % teams.length]?.id : null;
    const assignedId = row.teamId || studentTeams[row.student?.id] || fallbackTeamId;
    const bucket = buckets.get(assignedId) || (teams[0] ? buckets.get(teams[0].id) : null);
    if (!bucket) return;
    bucket.members.push(row);
    const pts = Number(row.prog?.total ?? row.points ?? row.totalPoints) || 0;
    bucket.totalPoints += pts;
    const rowMax = Number(row.prog?.maxTotal);
    if (Number.isFinite(rowMax) && rowMax > 0) {
      bucket.hasExplicitMax = true;
      bucket.maxPoints += rowMax;
    } else {
      bucket.maxPoints += MAX_PRACTICE_POINTS;
    }
  });

  const preliminary = Array.from(buckets.values()).map(b => {
    const memberCount = b.members.length;
    const avgPoints = memberCount > 0 ? Math.round((b.totalPoints / memberCount) * 10) / 10 : 0;
    const scoreValue = mode === 'total' ? b.totalPoints : avgPoints;
    return { ...b, memberCount, avgPoints, scoreValue };
  });

  const maxTeamScore = preliminary.reduce((mx, b) => Math.max(mx, b.scoreValue), 0);

  const decorated = preliminary.map(b => {
    const avgPercent = b.hasExplicitMax && b.maxPoints > 0
      ? Math.min(100, Math.round((b.totalPoints / b.maxPoints) * 100))
      : (maxTeamScore > 0 ? Math.min(100, Math.round((b.scoreValue / maxTeamScore) * 100)) : 0);
    const topMember = b.members[0] || null;
    return {
      team: b.team,
      index: b.index,
      members: b.members,
      memberCount: b.memberCount,
      totalPoints: b.totalPoints,
      maxPoints: b.maxPoints,
      avgPoints: b.avgPoints,
      avgPercent,
      scoreValue: b.scoreValue,
      topMember,
    };
  });

  decorated.sort((a, b) => {
    if (b.scoreValue !== a.scoreValue) return b.scoreValue - a.scoreValue;
    if (b.totalPoints !== a.totalPoints) return b.totalPoints - a.totalPoints;
    if (b.avgPercent !== a.avgPercent) return b.avgPercent - a.avgPercent;
    return a.index - b.index;
  });

  const rankCounts = new Map();
  decorated.forEach((row, i) => {
    const rank = i === 0 ? 1 : row.scoreValue === decorated[i - 1].scoreValue ? decorated[i - 1].rank : i + 1;
    row.rank = rank;
    rankCounts.set(rank, (rankCounts.get(rank) || 0) + 1);
  });

  const teamRows = decorated.map(r => ({
    ...r,
    isTied: (rankCounts.get(r.rank) || 0) > 1,
  }));
  const hasStarted = teamRows.some(r => r.totalPoints > 0);
  return {
    teamRows,
    podium: hasStarted ? teamRows.slice(0, 3) : [],
    hasStarted,
    scoringMode: mode,
  };
}

const TEAM_TRAIL_SLOTS = Object.freeze({
  active: Object.freeze([
    Object.freeze([50, 19.5, 'apex']),
    Object.freeze([28, 35, 'spotter']),
    Object.freeze([72, 38, 'spotter']),
    Object.freeze([30, 56, 'trail']),
    Object.freeze([70, 60, 'trail']),
    Object.freeze([50, 72, 'trail']),
  ]),
  base: Object.freeze([
    Object.freeze([18, 84, 'base']),
    Object.freeze([39, 85, 'base']),
    Object.freeze([61, 84, 'base']),
    Object.freeze([82, 85, 'base']),
    Object.freeze([30, 77, 'base']),
    Object.freeze([70, 77, 'base']),
  ]),
});

/**
 * Computes percentage (x, y) trail coordinates for each team crest on the 3D adventure stage.
 */
export function calculateTeamWorldPositions(teamRows = []) {
  const positions = new Map();
  let activeCursor = 0;
  let baseCursor = 0;

  teamRows.forEach(row => {
    const id = row?.team?.id;
    if (!id) return;
    if ((Number(row.totalPoints) || 0) > 0 && activeCursor < TEAM_TRAIL_SLOTS.active.length) {
      const [x, y, tier] = TEAM_TRAIL_SLOTS.active[activeCursor];
      activeCursor += 1;
      positions.set(id, { x, y, tier });
    } else {
      const slot = TEAM_TRAIL_SLOTS.base[baseCursor % TEAM_TRAIL_SLOTS.base.length];
      baseCursor += 1;
      positions.set(id, { x: slot[0], y: slot[1], tier: slot[2] });
    }
  });
  return positions;
}

/**
 * Parse a pasted student roster string, stripping trailing year-level numbers and duplicates.
 */
export function parseStudentNames(rawText = '') {
  const lines = String(rawText || '').includes('\n')
    ? String(rawText).split(/\r?\n/)
    : String(rawText).split(',');
  const seen = new Set();
  const names = [];

  for (const raw of lines) {
    let clean = raw
      .replace(/\t+/g, ' ')
      .replace(/^\s*(?:\d+[.)]\s*|[-•*]\s+)/, '')
      .replace(/\s+\d{1,2}\s*$/, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
    if (!clean) continue;
    const key = clean.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    names.push(clean);
  }
  return names;
}

/**
 * Encode a class template payload (without private notes/scores) into a URL-safe base64 string.
 */
export function encodeClassSharePayload(classConfig = {}) {
  const payload = {
    v: 2,
    name: String(classConfig.name || 'Shared Class').slice(0, 80),
    subtitle: String(classConfig.subtitle || '').slice(0, 120),
    enableProbabilityTools: Boolean(classConfig.enableProbabilityTools),
    worldId: classConfig.worldId || 'mountain',
    teamScoringMode: classConfig.teamScoringMode === 'total' ? 'total' : 'average',
    checkpoints: (classConfig.checkpoints || PRACTICE_CHECKPOINTS).map(cp => ({
      id: cp.id,
      shortLabel: cp.shortLabel,
      title: cp.title,
      bookletSets: cp.bookletSets || cp.title,
      maxPoints: Number(cp.maxPoints) || 5,
    })),
    students: (classConfig.students || []).map(s => ({
      id: s.id,
      name: s.name,
      avatar: s.avatar,
    })),
    teams: (classConfig.teams || []).map(t => ({
      id: t.id,
      name: t.name,
      icon: t.icon,
      color: t.color,
    })),
    studentTeams: { ...(classConfig.studentTeams || {}) },
  };
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 1) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/**
 * Decode a URL-safe shared class payload string (with or without leading `#import=`).
 */
export function decodeClassSharePayload(encoded = '') {
  const raw = String(encoded || '').replace(/^#?import=/, '').trim();
  if (!raw) throw new Error('Empty share payload');
  const padded = raw.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((raw.length + 3) % 4);
  const bin = atob(padded);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
  const data = JSON.parse(new TextDecoder().decode(bytes));
  if (!data || !Array.isArray(data.students)) throw new Error('Invalid class share payload');
  return data;
}

const MOUNTAIN_TIER_SLOTS = Object.freeze({
  apex: Object.freeze([
    Object.freeze([50, 19.5]),
    Object.freeze([31, 25]),
    Object.freeze([69, 25]),
  ]),
  spotter: Object.freeze([
    Object.freeze([19, 37]),
    Object.freeze([50, 36]),
    Object.freeze([81, 37]),
    Object.freeze([33, 48]),
    Object.freeze([67, 48]),
  ]),
  trail: Object.freeze([
    Object.freeze([17, 60]),
    Object.freeze([50, 61]),
    Object.freeze([83, 60]),
    Object.freeze([31, 71]),
    Object.freeze([69, 71]),
  ]),
  base: Object.freeze([
    Object.freeze([17, 83]),
    Object.freeze([39, 85]),
    Object.freeze([61, 84]),
    Object.freeze([83, 82]),
    Object.freeze([10, 77]),
    Object.freeze([26, 76]),
    Object.freeze([43, 78]),
    Object.freeze([59, 76]),
    Object.freeze([75, 77]),
    Object.freeze([90, 76]),
    Object.freeze([11, 90]),
    Object.freeze([25, 92]),
    Object.freeze([39, 90]),
    Object.freeze([52, 92]),
    Object.freeze([66, 90]),
    Object.freeze([79, 92]),
    Object.freeze([90, 89]),
  ]),
});

/**
 * Computes percentage (x, y) trail coordinates for each leaderboard row on the 3D mountain stage.
 * Returns a Map from studentId to `{ x, y, tier }`, grounding `#1` at `(50, 17.5)` when active.
 */
export function calculateSundayMountainPositions(rows = []) {
  const positions = new Map();
  const cursors = { apex: 0, spotter: 0, trail: 0, base: 0 };
  const tierCascade = ['apex', 'spotter', 'trail', 'base'];

  const claimSlot = (preferredTier) => {
    const startIdx = tierCascade.indexOf(preferredTier);
    for (let i = Math.max(0, startIdx); i < tierCascade.length; i += 1) {
      const candidateTier = tierCascade[i];
      const pool = MOUNTAIN_TIER_SLOTS[candidateTier];
      if (cursors[candidateTier] < pool.length) {
        const [x, y] = pool[cursors[candidateTier]];
        cursors[candidateTier] += 1;
        return { x, y, tier: candidateTier };
      }
    }
    const basePool = MOUNTAIN_TIER_SLOTS.base;
    const overflowIdx = cursors.base % basePool.length;
    const [x, y] = basePool[overflowIdx];
    cursors.base += 1;
    return { x, y, tier: 'base' };
  };

  rows.forEach((row, idx) => {
    const id = row?.student?.id;
    if (!id) return;

    const totalPoints = Number(row.prog?.total ?? row.points ?? row.totalPoints) || 0;
    const percent = Number(row.prog?.percent ?? row.percent) || 0;

    let preferredTier = 'base';
    if (totalPoints > 0) {
      if (idx === 0 || percent >= 80) {
        preferredTier = 'apex';
      } else if (percent >= 56) {
        preferredTier = 'spotter';
      } else if (percent >= 28) {
        preferredTier = 'trail';
      }
    }

    positions.set(id, claimSlot(preferredTier));
  });

  return positions;
}
