export interface FlipSpread {
  pageNum: string;
  sectionTag: string;
  heading: string;
  body: string;
  items: { label: string; detail: string }[];
  footerNote: string;
}

export type CoverVariant = 'silver' | 'obsidian' | 'split' | 'black' | 'deck';

export interface YogaBook {
  id: string;
  suit: string;
  eyebrow: string;
  title: string;
  coverLabel: string;
  coverVariant: CoverVariant;
  description: string;
  priceUsd: number;
  priceFormatted: string;
  weeklyNote: string;
  weeks: string;
  daysPerWeek: string;
  pageCount: string;
  isFullDeck?: boolean;
  features: { title: string; copy: string }[];
  spreads: FlipSpread[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: { label: string; disqualify?: boolean }[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CoachingPlan {
  id: 'membership' | 'protocol';
  eyebrow: string;
  title: string;
  tagline: string;
  bullets: string[];
  priceUsd?: number;
  priceLabel: string;
  stats: { value: string; label: string }[];
  soundLikeYou: string[];
  whatYouGet: { title: string; copy: string }[];
  phases?: { week: string; title: string; copy: string }[];
  guarantee?: string;
}

export const HERO_VIDEO_FALLBACK_POSTER = '/media/proof-after.jpg';

export const YOGA_BOOKS: YogaBook[] = [
  {
    id: 'hatha',
    suit: '♦',
    eyebrow: '12 WEEKS · ALIGN & LENGTHEN',
    title: 'HATHA BLUEPRINT',
    coverLabel: 'HATHA\nBLUEPRINT',
    coverVariant: 'silver',
    description:
      'My 12-week foundational alignment plan. Your posture cues, breath holds and every sequence.',
    priceUsd: 49,
    priceFormatted: '$49',
    weeklyNote: 'less than $5 a week',
    weeks: '12 weeks',
    daysPerWeek: '3–5 days a week, your pick',
    pageCount: '54 pages',
    features: [
      {
        title: 'Your mobility baseline',
        copy: 'Joint-by-joint alignment cues for hips, thoracic spine, and shoulders without forcing range.',
      },
      {
        title: 'Every sequence written',
        copy: 'Hold durations in breaths (5–8 rounds), prop swaps, and warm-up progressions.',
      },
      {
        title: 'Breath & nervous system',
        copy: 'Ujjayi pacing and post-session Savasana downshift built into every day.',
      },
      {
        title: 'Zero stiffness guilt',
        copy: 'Designed for tight desk-workers, runners, and beginners starting from zero.',
      },
    ],
    spreads: [
      {
        pageNum: '01',
        sectionTag: '♦ CHAPTER 01 · FOUNDATION',
        heading: 'THE HATHA GRID',
        body: 'Hatha is not rushing through shapes. It is holding clean geometry while your breath stays calm.',
        items: [
          { label: 'Mon / Thu', detail: 'Spine & Posterior Chain (35 min)' },
          { label: 'Tue / Fri', detail: 'Hip Flexor & Shoulder Openers (30 min)' },
          { label: 'Saturday', detail: 'Full Balancing & Standing Holds (45 min)' },
        ],
        footerNote: 'Weeks 1–4 · 5-Breath Standard Hold',
      },
      {
        pageNum: '02',
        sectionTag: '♦ SEQUENCE A · STANDING',
        heading: 'SUN & WARRIOR LINE',
        body: 'Press into the four corners of the feet before lengthening the crown upward.',
        items: [
          { label: 'Tadasana → Ardha Uttanasana', detail: '5 breaths · flat thoracic line' },
          { label: 'Virabhadrasana I (Warrior I)', detail: '6 breaths/side · back heel anchored' },
          { label: 'Trikonasana (Triangle)', detail: '6 breaths/side · block under shin' },
        ],
        footerNote: 'Props: 2 cork blocks + 1 cotton strap',
      },
      {
        pageNum: '03',
        sectionTag: '♦ SEQUENCE B · FLOOR',
        heading: 'SPINAL DECOMPRESSION',
        body: 'Release lower-back compression built up from long hours seated at a desk.',
        items: [
          { label: 'Baddha Konasana', detail: '8 slow nasal breaths · tall spine' },
          { label: 'Janu Sirsasana', detail: '6 breaths/side · micro-bent knee ok' },
          { label: 'Setu Bandha Sarvangasana', detail: '2 × 30s · glutes engaged lightly' },
        ],
        footerNote: 'Exhale longer than inhale (4s in / 6s out)',
      },
    ],
  },
  {
    id: 'power',
    suit: '♥',
    eyebrow: '12 WEEKS · BUILD STRENGTH',
    title: 'POWER BLUEPRINT',
    coverLabel: 'POWER\nBLUEPRINT',
    coverVariant: 'obsidian',
    description:
      'My 12-week plan to build yoga strength. Core compression, long holds and every flow.',
    priceUsd: 49,
    priceFormatted: '$49',
    weeklyNote: 'less than $5 a week',
    weeks: '12 weeks',
    daysPerWeek: '3–5 days a week, your pick',
    pageCount: '54 pages',
    features: [
      {
        title: 'Isometric strength',
        copy: 'Long chair holds, dolphin planks, and slow eccentric push-aways using bodyweight alone.',
      },
      {
        title: 'Arm balance ladder',
        copy: 'Crow (Bakasana), Side Crow, and L-sit jump-back drills broken into clear progressions.',
      },
      {
        title: 'Core compression',
        copy: 'Boat pose pulses, hollow-body holds, and knee-to-nose planks in every session.',
      },
      {
        title: 'Trackers & progress',
        copy: 'Weekly hold benchmarks, balance timers, and progression swaps written out.',
      },
    ],
    spreads: [
      {
        pageNum: '01',
        sectionTag: '♥ CHAPTER 01 · HEAT & FORCE',
        heading: 'THE ATHLETIC MAT',
        body: 'Power Yoga strips away fluff and pairs classic Ashtanga intensity with modern strength.',
        items: [
          { label: 'Day 1 · Upper & Push', detail: 'Dolphin holds + Chaturanga tempo (40 min)' },
          { label: 'Day 2 · Legs & Glutes', detail: 'Utkatasana pulses + Skandasana (40 min)' },
          { label: 'Day 4 · Arm Balances', detail: 'Crow + core compression drills (45 min)' },
        ],
        footerNote: 'No weights required · 100% mat work',
      },
      {
        pageNum: '02',
        sectionTag: '♥ CORE ENGINE',
        heading: 'NAVEL TO SPINE',
        body: 'True yoga float-forwards come from hip-flexor compression, not momentum.',
        items: [
          { label: 'Navasana (Boat) Hold', detail: '3 × 30s · chest lifted, toes at eye level' },
          { label: 'Tiger Curl Planks', detail: '8 slow reps/side · knee kisses nose' },
          { label: 'L-Sit Prep Blocks', detail: '4 × 10s · press floor away strongly' },
        ],
        footerNote: 'Rest 30s between compression sets',
      },
      {
        pageNum: '03',
        sectionTag: '♥ PEAK SKILL · CROW',
        heading: 'BAKASANA PROTOCOL',
        body: 'Master the shelf on the back of your triceps and learn to shift weight forward calmly.',
        items: [
          { label: 'Toe-Tap Crow', detail: 'Lift one heel at a time · 3 × 20s' },
          { label: 'Full Bakasana Hold', detail: '5 steady breaths · gaze 12 in. ahead' },
          { label: 'Cooldown Pigeon', detail: '90s/side · reset heart rate' },
        ],
        footerNote: 'YOGNIX · Power Blueprint PDF',
      },
    ],
  },
  {
    id: 'vinyasa',
    suit: '♣',
    eyebrow: '12 WEEKS · FLOW AND BREATHE',
    title: 'VINYASA BLUEPRINT',
    coverLabel: 'VINYASA\nBLUEPRINT',
    coverVariant: 'split',
    description:
      'Flow smoothly, breathe deep, move like an athlete. Every transition and every breath.',
    priceUsd: 49,
    priceFormatted: '$49',
    weeklyNote: 'less than $5 a week',
    weeks: '12 weeks',
    daysPerWeek: '4 or 6 days a week, your pick',
    pageCount: '32 pages',
    features: [
      {
        title: 'Every sun salutation',
        copy: 'Exact inhale/exhale markers on every Surya Namaskar A & B transition.',
      },
      {
        title: 'Every flow ladder',
        copy: 'Weeks 1–4 rhythm, Weeks 5–8 creative ladders, Weeks 9–12 peak-pose flows.',
      },
      {
        title: 'Wrist & shoulder prep',
        copy: 'Dedicated 4-minute joint priming before high-plank and Chaturanga transitions.',
      },
      {
        title: 'Tested twice',
        copy: 'Baseline breath-hold and flow endurance benchmarks at Week 1 and Week 12.',
      },
    ],
    spreads: [
      {
        pageNum: '01',
        sectionTag: '♣ CHAPTER 01 · FLOW ENGINE',
        heading: 'BREATH CADENCE',
        body: 'In Vinyasa, the breath leads and the limb arrives at the exact end of the inhale or exhale.',
        items: [
          { label: 'Surya Namaskar A', detail: '4 rounds · build internal agni heat' },
          { label: 'Surya Namaskar B', detail: '3 rounds · Chair to Warrior I flow' },
          { label: 'Peak Ladder', detail: '20 min · breath-linked standing wave' },
        ],
        footerNote: 'Tempo: 4s inhale · 4s exhale Ujjayi',
      },
      {
        pageNum: '02',
        sectionTag: '♣ LADDER FLOW · ROUND 1',
        heading: 'CRESCENT TO HALF MOON',
        body: 'Move cleanly between grounded lunge stability and open-hip balance.',
        items: [
          { label: 'Inhale · Anjaneyasana', detail: 'Sweep arms overhead, ribs knitted' },
          { label: 'Exhale · Warrior II', detail: 'Spin back heel down, gaze forward' },
          { label: 'Inhale · Ardha Chandrasana', detail: 'Float back leg level with hip' },
        ],
        footerNote: 'Repeat left & right · 2 seamless rounds',
      },
      {
        pageNum: '03',
        sectionTag: '♣ TRANSITION LAB',
        heading: 'CLEAN CHATURANGA',
        body: 'Save your shoulders forever by shifting forward past the wrists before lowering halfway.',
        items: [
          { label: 'Scapular Push-Ups', detail: '2 × 10 reps in warm-up' },
          { label: 'Knees-Chest-Chin Swap', detail: 'Use whenever elbows flare outward' },
          { label: 'Urdhva Mukha Svanasana', detail: 'Thighs lifted, chest pulled through' },
        ],
        footerNote: 'Shoulder safety checklist included',
      },
    ],
  },
  {
    id: 'restorative',
    suit: '♠',
    eyebrow: '8 WEEKS · RESTORE BODY, CALM MIND',
    title: 'RESTORATIVE BLUEPRINT',
    coverLabel: 'RESTORATIVE\nBLUEPRINT',
    coverVariant: 'black',
    description:
      'My 8-week recovery & pranayama plan as a PDF. Buy it tonight, start Monday.',
    priceUsd: 35,
    priceFormatted: '$35',
    weeklyNote: 'less than $5 a week',
    weeks: '8 weeks',
    daysPerWeek: '3–5 days a week, your pick',
    pageCount: '40 pages',
    features: [
      {
        title: 'Every floor sequence',
        copy: 'Bolster and cushion-supported floor postures held 3–5 minutes for deep release.',
      },
      {
        title: 'Pranayama ratios',
        copy: 'Step-by-step Nadi Shodhana, Box Breathing, and Bhramari for daily nervous-system reset.',
      },
      {
        title: 'Simple sleep protocol',
        copy: '20-minute evening wind-down and 10-point Yoga Nidra body scan before bed.',
      },
      {
        title: 'Trackers',
        copy: 'Printable 8-week stillness, sleep quality, and mobility progress log.',
      },
    ],
    spreads: [
      {
        pageNum: '01',
        sectionTag: '♠ CHAPTER 01 · RECOVERY',
        heading: 'EFFORTLESS RELEASE',
        body: 'Stretch only to 40% sensation. When your brain stops bracing, your fascia softens.',
        items: [
          { label: 'Supported Matsyasana', detail: '4 min · rolled towel under shoulder blades' },
          { label: 'Viparita Karani', detail: '6 min · legs up the wall before bed' },
          { label: 'Nadi Shodhana', detail: '12 rounds · alternate nostril breath' },
        ],
        footerNote: 'Evening protocol · 20 minutes before sleep',
      },
      {
        pageNum: '02',
        sectionTag: '♠ BREATH · PRANA',
        heading: 'STILLNESS PROTOCOL',
        body: 'You cannot argue a racing mind into silence. Change the breath, and the mind follows.',
        items: [
          { label: 'Morning (6 min)', detail: 'Kapalbhati + Nadi Shodhana balance' },
          { label: 'Midday Reset (3 min)', detail: '4–4–4–4 Box Breathing at desk' },
          { label: 'Night (6 min)', detail: 'Bhramari (Humming Bee) + Silence' },
        ],
        footerNote: 'Zero strain · breath stays completely silent',
      },
      {
        pageNum: '03',
        sectionTag: '♠ DEEP SLEEP · NIDRA',
        heading: 'YOGA NIDRA SCAN',
        body: 'A guided 10-point body scan that switches off racing thoughts in under eight minutes.',
        items: [
          { label: 'Weighted Eye Pillow', detail: 'Softens optic nerve & brow tension' },
          { label: '61-Point Scan', detail: 'Right thumb → crown → toes' },
          { label: '4–7–8 Drift', detail: '6 gentle cycles into stillness' },
        ],
        footerNote: 'YOGNIX · Restorative Blueprint PDF',
      },
    ],
  },
  {
    id: 'full-deck',
    suit: '♠',
    eyebrow: '4 PDFS · 44 WEEKS',
    title: 'THE FULL DECK',
    coverLabel: 'THE FULL\nDECK',
    coverVariant: 'deck',
    description: 'Every Blueprint in one download.',
    priceUsd: 99,
    priceFormatted: '$99',
    weeklyNote: 'less than $3 a week',
    weeks: '44 weeks of practice',
    daysPerWeek: '4 complete programs',
    pageCount: '180 pages',
    isFullDeck: true,
    features: [
      {
        title: 'Stiff back or tight hips?',
        copy: 'Start with ♦ Hatha Blueprint to rebuild alignment and range safely.',
      },
      {
        title: 'Want core & strength?',
        copy: 'Run ♥ Power Blueprint for bodyweight isometric strength and arm balances.',
      },
      {
        title: 'Somewhere in between?',
        copy: 'Start with ♠ Restorative Blueprint for 8 weeks of release and pranayama.',
      },
      {
        title: 'Want flow & endurance too?',
        copy: 'Add ♣ Vinyasa Blueprint. Breath-linked movement, 4 or 6 days.',
      },
    ],
    spreads: [
      {
        pageNum: '01',
        sectionTag: '♠ FULL DECK · MASTER ATLAS',
        heading: 'FOUR BOOKS. ONE SYSTEM.',
        body: 'Everything you need to go from stiff beginner to strong, calm, breath-led practitioner across 44 weeks.',
        items: [
          { label: '♠ Restorative Blueprint', detail: '8 wks · Recovery & Pranayama ($35)' },
          { label: '♦ Hatha + ♥ Power', detail: '24 wks · Alignment & Strength ($98)' },
          { label: '♣ Vinyasa Blueprint', detail: '12 wks · Dynamic Flow & Breath ($49)' },
        ],
        footerNote: 'One by one: $182 · The Full Deck: $99',
      },
      {
        pageNum: '02',
        sectionTag: '♦ ROADMAP · START HERE',
        heading: 'WHICH BOOK FIRST?',
        body: 'Follow the exact starting lane matched to your current body and energy.',
        items: [
          { label: 'Tight back or beginner?', detail: 'Start with ♦ Hatha Blueprint (12 wks)' },
          { label: 'Want sweat & strength?', detail: 'Run ♥ Power or ♣ Vinyasa 4x/week' },
          { label: 'Stressed or poor sleep?', detail: 'Run ♠ Restorative nightly (20 min)' },
        ],
        footerNote: 'Printable 44-Week Practice Calendar included',
      },
      {
        pageNum: '03',
        sectionTag: '♣ COMPLETE LIBRARY',
        heading: '180 PAGES UNLOCKED',
        body: 'All four PDFs in one download. Instant Stripe-style checkout and lifetime access.',
        items: [
          { label: '4 Full Blueprints', detail: 'Zero recurring fees · Pay once' },
          { label: 'Sanskrit + English Glossary', detail: '65+ foundational & advanced poses' },
          { label: 'Save $83 Instantly', detail: '$182 value bundled at $99' },
        ],
        footerNote: 'YOGNIX · The Full Deck Master Bundle',
      },
    ],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'goal',
    question: "What's your main goal right now?",
    options: [
      { label: 'Build flexibility & unlock tight hips/back' },
      { label: 'Lose fat & tone naturally through flow' },
      { label: 'Build yoga strength, core & balance' },
      { label: 'Reduce stress, anxiety & sleep deeper' },
      { label: 'Master breathwork & daily stillness' },
    ],
  },
  {
    id: 'obstacle',
    question: "What's gotten in the way so far?",
    options: [
      { label: 'My schedule' },
      { label: 'Staying consistent' },
      { label: 'Feeling too stiff to keep up' },
      { label: "I've hit a plateau" },
      { label: 'Not sure what to do' },
    ],
  },
  {
    id: 'why_now',
    question: 'Why now?',
    options: [
      { label: "I've got a trip, wedding or event coming up" },
      { label: "I'm tired of starting over" },
      { label: 'I want my energy and calm back' },
      { label: 'I want to see what my body is capable of' },
    ],
  },
  {
    id: 'age',
    question: 'How old are you?',
    options: [
      { label: 'Under 18', disqualify: true },
      { label: '18 to 24' },
      { label: '25 to 34' },
      { label: '35 to 44' },
      { label: '45 or older' },
    ],
  },
  {
    id: 'readiness',
    question:
      "Plans start at $199 a month. I'll text you the one I'd put you on and what it costs. Ready to start?",
    options: [
      { label: "Yes, I'm ready to start" },
      { label: 'Yes, in the next month or two' },
      { label: 'Just looking for now' },
    ],
  },
];

export const COACHING_PLANS: CoachingPlan[] = [
  {
    id: 'membership',
    eyebrow: 'No application',
    title: 'The Membership',
    tagline: 'Practice on my plan. Send me your week. I tell you what to change.',
    bullets: ['Plan in the app', 'Weekly check-in', 'Message me', 'Month to month'],
    priceUsd: 199,
    priceLabel: '$199 a month',
    stats: [
      { value: '1', label: 'check-in every week' },
      { value: '3–5', label: 'mat days, your pick' },
      { value: '0', label: 'calls to book' },
    ],
    soundLikeYou: [
      'You want structured daily yoga & pranayama without commuting to crowded studios.',
      'You start strong on Mondays, then miss two days and lose momentum.',
      'You want a coach checking your consistency and adjusting tight-area sequences weekly.',
    ],
    whatYouGet: [
      {
        title: 'Your custom weekly split',
        copy: 'Matched to your stiffness, energy, and time (20, 35, or 50-minute sessions).',
      },
      {
        title: 'Weekly check-in',
        copy: 'Send your completed sessions, mobility notes, and posture clip every Sunday.',
      },
      {
        title: 'Direct coach feedback',
        copy: 'I tell you exactly which holds to lengthen, which props to drop, and next week’s focus.',
      },
      {
        title: 'Cancel anytime',
        copy: 'Month-to-month. No lock-in contracts.',
      },
    ],
  },
  {
    id: 'protocol',
    eyebrow: 'With the guarantee',
    title: 'The Protocol',
    tagline: '12 weeks with me in your corner. I check your alignment and breath every week.',
    bullets: [
      'Program built for you',
      'Weekly call',
      'Form checks',
      'Price after you apply',
    ],
    priceLabel: 'By application',
    stats: [
      { value: '12', label: 'weeks with me' },
      { value: '1', label: 'call every week' },
      { value: '24h', label: 'replies on weekdays' },
    ],
    soundLikeYou: [
      'You want rapid, measurable transformation in posture, flexibility, and calm energy.',
      'You have old stiffness, desk posture, or balance blocks that need live eyes.',
      'You want full accountability so skipping is off the table for 90 days.',
    ],
    whatYouGet: [
      {
        title: 'Program built for you',
        copy: 'Asanas, breathwork ratios, and recovery habits built solely around your schedule.',
      },
      {
        title: 'Weekly 1:1 call',
        copy: 'Live posture correction, transition cues, and weekly habit calibration.',
      },
      {
        title: 'Unlimited form reviews',
        copy: 'Drop a 15-second video of your forward fold, Chaturanga, or balance anytime.',
      },
      {
        title: 'Lifestyle & evening sleep reset',
        copy: 'Simple hydration, meal timing, and wind-down pranayama protocols.',
      },
    ],
    phases: [
      { week: 'WK 1–2', title: 'Set up', copy: 'Joint baseline, breath cadence, and daily 20m anchor.' },
      { week: 'WK 3–6', title: 'Open', copy: 'Decompress spine, lengthen hamstrings, steady transitions.' },
      { week: 'WK 7–10', title: 'Push', copy: 'Core holds, Warrior stamina, deeper pranayama retention.' },
      { week: 'WK 11–12', title: 'Test', copy: 'Peak flow mastery & sustainable post-program rhythm.' },
    ],
    guarantee:
      'Complete 80% of your scheduled sessions and weekly check-ins: if you do not hit your mobility & consistency benchmark in 12 weeks, I coach you free for up to 3 extra months.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How much does it cost?',
    answer:
      'Self-guided YOGNIX books start at $35 once (Restorative Blueprint), $49 each (Hatha, Power, Vinyasa Blueprints), or $99 for The Full Deck (all 4 books together, saving $83). The Membership is $199/month cancel anytime, and The Protocol price is quoted by text after you apply.',
  },
  {
    question: 'Which plan should I pick?',
    answer:
      'If you like practicing independently with clear written sequences and breath counts, pick one of the 4 Books (or The Full Deck). If you want weekly check-ins and adjustments without calls, choose The Membership ($199/mo). If you want weekly live 1:1 coaching and posture form checks for 12 weeks, apply for The Protocol.',
  },
  {
    question: 'What if I change my mind?',
    answer:
      'The Membership is strictly month-to-month—cancel anytime. For 1:1 Protocol, you get a full refund before your onboarding call. Plus, The Protocol includes our 12-week guarantee when you log 80% of your sessions.',
  },
  {
    question: 'What happens after I apply?',
    answer:
      'You get a same-day text with your matched plan and price, a simple checkout option if you want to start, and your onboarding call.',
  },
  {
    question: "I've never really practiced yoga. Is that okay?",
    answer:
      'Yes—stiff joints are the exact reason to start. Every sequence includes block, strap, and bent-knee modifications plus video form checks.',
  },
  {
    question: 'What props or equipment do I need?',
    answer:
      'Just a yoga mat and a quiet 6×3 ft floor space. Two cork blocks, a strap (or towel), and a firm pillow/cushion are helpful for Hatha and Restorative sessions.',
  },
];
