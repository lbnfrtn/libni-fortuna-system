// Alpha Human Training and Coaching section of libni.co (/alphahumantraining).
// Every word on these pages lives here, so Libni (or we) can change copy in one place.
//
// Sources are marked on each item:
//   HER  = her own words, copied as written (source named)
//   MINE = written by Claude for this site — Libni to approve or rewrite
// Nothing here is invented as a fact: dates, prices, venues and testimonials are left out
// until Libni gives them (see docs/ALPHA-HUMAN.md → "Waiting on Libni").

export const SITE = {
  name: "Alpha Human Training and Coaching",
  short: "Alpha Human",
  url: "https://libni.co/alphahumantraining",
  appUrl: "https://app.alphahumantraining.com",
  // MINE
  description:
    "Certification trainings in Neuro-Linguistic Programming and hypnotherapy, led by Libni Fortuna.",
};

// Where the Apply form posts: libni.co's own API (app/api/alpha-human) — enquiries land in the admin leads list.
export const ENQUIRY_URL = "/api/alpha-human";

// HER — libni.co config/channels.ts
export const CHANNELS = {
  instagram: "https://instagram.com/libnifortuna",
  tiktok: "https://www.tiktok.com/@libnifortuna",
  youtube: "https://www.youtube.com/@libnifortuna_",
  tedx: "https://www.youtube.com/watch?v=IOoemi9qO9g",
  personal: "/",
};

export const HOME = {
  eyebrow: "Alpha Human Training and Coaching",
  // HER — her line from the speaking deck
  headline: ["Information inspires.", "Experience transforms."],
  // MINE
  lede: "Certification trainings in Neuro-Linguistic Programming and hypnotherapy, led by Libni Fortuna.",
  // MINE
  photoCaption: "Your trainer, Libni Fortuna",
  // MINE — section headings
  trainingsHeadline: ["Learn the tools.", "Live the change."],
  appHeadline: ["Your training,", "in your pocket."],
  appLede: "Every student gets the Alpha Human app, so the learning continues long after the room empties.",
};

// HER — facts from her bio (libni.co media kit): "U.S.-Certified Master Practitioner of
// Neuro-Linguistic Programming (NLP) and Certified Hypnotherapist", "TEDx Speaker",
// "guided over 1,000 individuals".
export const CREDENTIALS: { big: string; small: string }[] = [
  { big: "Master NLP", small: "U.S.-Certified Master Practitioner" },
  { big: "Hypnotherapist", small: "Certified" },
  { big: "TEDx", small: "Speaker" },
  { big: "1,000+", small: "Individuals guided" },
];

export type Training = {
  slug: string;
  href?: string; // only trainings with a detail page
  name: string;
  kicker: string;
  summary: string;
  facts?: string[];
  badge?: string;
  open: boolean; // false = "Next intake to be announced"
};

// Order = launch order from the app brief (ALPHA-HUMAN-APP-HANDOFF.md).
export const TRAININGS: Training[] = [
  {
    slug: "nlp-practitioner",
    href: "/alphahumantraining/trainings/nlp-practitioner",
    // HER — program name from the app brief
    name: "Integrated NLP Practitioner",
    kicker: "Certification training",
    // MINE
    summary:
      "The foundations of Neuro-Linguistic Programming: how language, thought and behaviour create the results you get, and how to change them.",
    // From the course outline (content/inlp/OUTLINE.md)
    facts: ["20 modules", "161 recorded lessons", "21 hours of pre-study"],
    open: true,
  },
  {
    slug: "master-nlp",
    // HER — program name from the app brief
    name: "Master NLP Practitioner",
    kicker: "Advanced certification",
    // MINE
    summary: "The next level after NLP Practitioner. Join the interest list to hear first when the next intake opens.",
    open: false,
  },
  {
    slug: "hypnotherapy",
    href: "/alphahumantraining/trainings/hypnotherapy",
    // HER — title slide of her hypnotherapy deck
    name: "Hypnotherapist Certification",
    kicker: "Certification training",
    // MINE
    summary:
      "Learn to guide another person into trance safely and skilfully: the pre-talk, inductions, deepening, suggestion and scope of practice.",
    // HER — title slide of her hypnotherapy deck
    badge: "Approved by The American Board of Hypnotherapy",
    open: true,
  },
  {
    slug: "speaker",
    // HER — program name from the app brief
    name: "Speaker Training",
    kicker: "Training",
    // MINE
    summary: "Train with a TEDx speaker. Join the interest list to hear first when the next intake opens.",
    open: false,
  },
];

export const trainingBySlug = (slug: string) => TRAININGS.find((t) => t.slug === slug);

// MINE — Trainings overview page
export const TRAININGS_PAGE = {
  eyebrow: "Trainings",
  headline: ["Train with", "Alpha Human"],
  lede: "Practical certification trainings in how the mind works, and how to work with it.",
};

// Detail pages. Headlines are the training names; overview paragraphs are MINE.
export const TRAINING_PAGES: Record<
  string,
  {
    eyebrow: string;
    headline: [string, string];
    overview: string;
    meta: { k: string; v: string }[];
    photo: { src: string; alt: string; ratio: string; position?: string };
    curriculumTitle: string;
    included: string[];
  }
> = {
  "nlp-practitioner": {
    eyebrow: "Certification training",
    headline: ["Integrated NLP", "Practitioner"],
    // MINE
    overview:
      "Neuro-Linguistic Programming studies how we think, speak and act, and how those patterns shape the results we get. In this practitioner training you learn the core models and techniques of NLP, and how to use them with yourself and with the people you work with.",
    meta: [
      { k: "Level", v: "Practitioner" },
      { k: "Pre-study", v: "20 modules · 161 lessons" },
      { k: "Next intake", v: "Ask for dates" },
    ],
    photo: { src: "/photos/stage-goalgetters.jpg", alt: "Libni teaching at Goal-Getters Academy", ratio: "620/357" },
    curriculumTitle: "The 20 modules",
    // From the course outline + what the app holds (MINE wording)
    included: [
      "The full pre-study course in the Alpha Human app: 161 recorded lessons, about 21 hours",
      "Lesson notes and PDFs beside the recordings",
      "A private community wall for your cohort",
      "A resources library of books, documents and links",
    ],
  },
  hypnotherapy: {
    eyebrow: "Certification training",
    // HER — title slide of her hypnotherapy deck
    headline: ["The Hypnotherapist", "Certification Training"],
    // MINE
    overview:
      "Hypnosis is a natural state of focused attention, and a powerful way to help people change. This certification training teaches you to lead a session from the first conversation to the last suggestion, with care and within a clear scope of practice.",
    meta: [
      { k: "Approved by", v: "The American Board of Hypnotherapy" },
      { k: "Presented by", v: "Libni Fortuna" },
      { k: "Next intake", v: "Ask for dates" },
    ],
    photo: { src: "/photos/liberate-libni-thought.jpg", alt: "Libni Fortuna", ratio: "4/5", position: "50% 20%" },
    curriculumTitle: "What you’ll learn",
    // MINE wording
    included: [
      "Your training materials in the Alpha Human app",
      "A private community wall for your cohort",
      "A resources library of books, documents and links",
    ],
  },
};

// MINE — the "next intake" box on detail pages
export const NEXT_INTAKE = {
  title: "Next intake",
  body: "Dates and investment are shared on request. Ask, and we’ll reply by email with the next intake and how to join.",
};

// HER — module topics from the INLP course outline (official lesson contents; Programs 1–20).
export const NLP_MODULES: string[] = [
  "Introduction to NLP",
  "The Communication Model, Goals & Outcomes",
  "Presuppositions of NLP",
  "Sensory Acuity & Rapport",
  "Representational Systems & Eye Patterns",
  "Submodalities",
  "Language & the Hierarchy of Ideas",
  "Milton Model, Metaphors & Meta Model",
  "Anchoring",
  "Strategies",
  "Installing Strategies & Learning",
  "Reframing",
  "Parts Integration",
  "Time Line Therapy®",
  "Time Line Therapy®: Emotions, Goals & Phobias",
  "The 5-Step Sales Process",
  "Objections & Closing",
  "NLP in Business, Education & Therapy",
  "Your Time Line Journey",
  "Using NLP in the Future",
];

// Topics from her hypnotherapy deck (Prac-Hypno-2022_AlphaHuman.pptx). Titles are the deck's;
// the one-line notes paraphrase what each slide covers (MINE).
export const HYPNO_TOPICS: { title: string; note: string }[] = [
  { title: "The Learning State", note: "Hakalau: moving from foveal to peripheral vision." },
  { title: "Prime Directives", note: "How the unconscious mind works, and why you “say it the way you want it.”" },
  { title: "The Pre-talk", note: "Helping the client feel comfortable with hypnosis and defining the relationship." },
  { title: "Depths of Trance", note: "The signs of light, medium and deep trance." },
  { title: "Suggestibility Tests", note: "The Book & Balloon, the Finger Vise and the Sway Test." },
  { title: "Inductions", note: "Questions for induction, and pacing the client’s breathing." },
  { title: "Convincers", note: "Showing a client they have been in trance, including arm levitation." },
  { title: "Deepening Techniques", note: "Direct, indirect and Elman methods." },
  { title: "Post-Hypnotic Suggestions", note: "Suggestions that work later, and multiple embedding." },
  { title: "The Pendulum", note: "Working with the unconscious mind’s signals for yes and no." },
  { title: "The General Paradigm", note: "A clear sequence for every client session." },
  { title: "Scope of Practice", note: "Working only with the clients you are capable of helping." },
];

// MINE — what the student app does (all of it is live at app.alphahumantraining.com).
export const APP_FEATURES: { title: string; body: string }[] = [
  { title: "Every recording", body: "Your training lessons in one place. Listen on your phone and pick up where you left off." },
  { title: "Notes and workbooks", body: "Lesson notes and PDFs sit right beside the recordings." },
  { title: "Your cohort’s wall", body: "A private community wall for the people training with you." },
  { title: "Resources", body: "A library of books, documents and links chosen for your training." },
];

export const ABOUT = {
  // HER — libni.co media kit (longBio), copied as written
  bio: [
    "Libni Fortuna is a Life Strategist, TEDx Speaker, entrepreneur, podcast host, transformational mentor, and founder of The Safe Space PH and the Essence Community, where she has guided over 1,000 individuals across the Philippines and internationally through transformational retreats, keynote experiences, corporate workshops, and private mentorships.",
    "Recognized as one of the Philippines’ emerging voices in subconscious transformation, nervous system regulation, and emotional resilience, Libni combines science-backed modalities with deeply human experiences to create lasting change.",
    "As a U.S.-Certified Master Practitioner of Neuro-Linguistic Programming (NLP) and Certified Hypnotherapist, her work integrates neuroscience, psychology, subconscious reprogramming, breathwork, meditation, somatic practices, sound healing, and energy work to help individuals move beyond limiting beliefs and into authentic leadership.",
    "Committed to lifelong learning, Libni continues to train with internationally respected facilitators and practitioners across Australia and the Philippines. Her studies span breathwork, meditation, nervous system regulation, trauma-informed facilitation, hypnotherapy, sound healing, quantum healing, energy work, and transformational coaching, reflecting her belief that the most impactful facilitators are those who never stop learning themselves.",
    "Her work has been featured in Vogue Philippines, Manila Bulletin, Bilyonaryo, PhilSTAR, NET25, Rise & Shine Pilipinas, and other national media platforms. She has partnered with organizations including Sun Life Grepa, Dove Philippines, Manulife, Women’s Fitness Asia, Amare Global, KMC Solutions, Vida Yoga, Longevity Labs, and many more to deliver experiences that inspire deeper connection, stronger leadership, and lasting personal transformation.",
    "Beyond the stage, Libni is the creator and host of the Anyway, Moving Forward with Libni podcast, where she sits down with entrepreneurs, psychologists, founders, creatives, and thought leaders to explore healing, leadership, entrepreneurship, relationships, and the inner work that shapes meaningful success.",
  ],
  // HER — first sentence of her short bio (libni.co media kit)
  intro:
    "Libni Fortuna is a Life Strategist, TEDx Speaker, entrepreneur, podcast host, transformational mentor, and founder of The Safe Space PH and the Essence Community, where she has guided over 1,000 individuals across the Philippines and internationally through transformational retreats, keynote experiences, corporate workshops, and private mentorships.",
  // HER — closing lines of her long bio (leading “Because” dropped for the pull quote)
  quote:
    "Lasting transformation doesn’t happen by changing what people do. It happens by changing who they believe they are.",
  // HER — libni.co credentials line
  roles: ["Master NLP Practitioner", "Certified Hypnotherapist", "Breathwork & Somatic Facilitator", "TEDx Speaker"],
  // MINE — heading over the TEDx block
  stageHeadline: ["A TEDx speaker", "who teaches."],
  // HER — libni.co speaking page, “The science behind every experience”
  scienceTitle: "The science behind every experience",
  science: [
    "Neuro-Linguistic Programming (NLP)",
    "Therapeutic Hypnotherapy",
    "Behavioural Psychology",
    "Emotional Intelligence",
    "Energy Work",
    "Inner Child Work",
    "Nervous System Regulation",
    "Somatic Practices",
    "Trauma-Informed Facilitation",
  ],
};

// HER — press logos from libni.co (public/logos); names match her bio.
export const PRESS: { file: string; name: string; h: number }[] = [
  { file: "tedx", name: "TEDx", h: 34 },
  { file: "vogue", name: "Vogue Philippines", h: 24 },
  { file: "manila-bulletin", name: "Manila Bulletin", h: 18 },
  { file: "bilyonaryo", name: "Bilyonaryo News Channel", h: 26 },
  { file: "net25", name: "NET25", h: 26 },
  { file: "preview", name: "Preview", h: 22 },
  { file: "dove", name: "Dove", h: 34 },
  { file: "sunstar", name: "SunStar", h: 20 },
  { file: "abante", name: "Abante", h: 20 },
  { file: "when-in-manila", name: "When in Manila", h: 36 },
  { file: "rptv", name: "RPTV", h: 30 },
];

// MINE — Apply page
export const APPLY = {
  eyebrow: "Apply",
  headline: ["Apply,", "or ask a question."],
  lede: "Tell us which training you’re interested in and a little about yourself. We’ll reply by email with the next dates and how to join.",
  privacy: "We use these details only to reply to you about Alpha Human trainings.",
  thanks: "Your message is in, and we’ll reply by email soon.",
  error: "That didn’t send. Please check your connection and try again.",
};

// MINE — closing call to action used on several pages
export const CTA = {
  headline: ["Begin with", "a conversation."],
  lede: "Tell us which training you’re drawn to. We’ll reply with the next dates and how to join.",
};
