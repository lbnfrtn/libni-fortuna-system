// Graduates' video testimonies (Immersive NLP Practitioner Training).
//
// Videos: Libni's Vimeo, sent 2026-12-16 ("can you please add these testimonies!! add a write up too").
// `quote` = THEIR words, from Vimeo's automatic transcript of each video (only trimmed, never reworded).
// `theme`, `story` and the section words below are MINE (the write-up she asked for), and only
// say what the person says in their video. Libni to check names and quotes.
//
// Posters are Vimeo's own thumbnails (i.vimeocdn.com). Change a thumbnail in Vimeo → update the
// `poster` link here (Vimeo → video → Share/Embed, or https://vimeo.com/api/oembed.json?url=<video link>).

export type Testimony = {
  vimeo: string;
  name: string;
  /** Video shape, so it plays at the right size. */
  w: number;
  h: number;
  seconds: number;
  poster: string;
  /** Where the face sits in the poster when it's cropped into the card. */
  focus?: string;
  theme: string;
  /** Their exact words. Left out until we have the transcript; never made up. */
  quote?: string;
  story: string;
};

const thumb = (id: string, width: number) => `https://i.vimeocdn.com/video/${id}-d_${width}?region=us`;

export const TESTIMONIES_INTRO = {
  eyebrow: "In their own words",
  title: ["Seven days,", "in their own words."] as [string, string],
  // Libni, 2026-12-16: "emphasize that they are american board certified nlp". Shown on every card.
  credential: "American Board Certified NLP Practitioner",
  lede:
    "Eight American Board certified NLP Practitioners, trained in the room and online, on what the seven days changed for them: finding their voice, healing old patterns, speaking to their community with more clarity, and bringing it all home.",
};

export const TESTIMONIES: Testimony[] = [
  {
    vimeo: "1255593358",
    name: "Dani",
    w: 640,
    h: 1138,
    seconds: 182,
    poster: thumb("2237891200-187608e2cff34fa0571310741ee5f2f0ec31f113cd2fe83ad83909f6e665dad4", 720),
    focus: "50% 30%",
    theme: "Confidence",
    quote: "This is very transformative, this is very healing, and I've never been this confident in my entire life.",
    story:
      "Dani set aside a hectic creator schedule for the seven days. She talks about delivering her message more clearly, and about a trainer who listens, answers every question, and is firm but nurturing.",
  },
  {
    vimeo: "1255593360",
    name: "Mykee",
    w: 640,
    h: 1138,
    seconds: 169,
    poster: thumb("2237890925-2ed2f96a4bc6a51d433fe87feb8cdc892de7ca59a11586a2c1bc3a21858dbcf3", 720),
    focus: "50% 30%",
    theme: "Time Line Therapy",
    quote: "All I'm going to say is, this is going to change your game.",
    story:
      "Mykee talks about Time Line Therapy and healing what is stored in the unconscious mind, bringing NLP into the girl community she is building, and why she is grateful for a trainer who doesn't gatekeep.",
  },
  {
    // Libni's dad ("this is king (my dad)", 2026-12-16): the write-up says so, so visitors know.
    vimeo: "1255594504",
    name: "King",
    w: 640,
    h: 360,
    seconds: 326,
    poster: thumb("2237893079-74ff7a5979b9c02ba019801e4d9a57f88d037a1ca8bc11b0189afd66bd7e4377", 1280),
    theme: "A student of life",
    quote: "I'm a student of life, and here in NLP, it has broadened my understanding.",
    story:
      "King is Libni's dad, and the most senior in the batch. He talks about limiting beliefs that were deeply rooted, learning compassion for ourselves, and a passion that stays regardless of age.",
  },
  {
    vimeo: "1255593361",
    name: "Anna",
    w: 640,
    h: 360,
    seconds: 68,
    poster: thumb("2237890756-6f29283cafd393c930eb3aed27e7466506ea8157a564bd3ed0b803b4e250c2bb", 1280),
    theme: "Finding her voice",
    quote: "I'm not scared anymore to show myself and to speak up.",
    story: "Anna talks about no longer making herself smaller to fit in, and about learning to draw boundaries.",
  },
  {
    vimeo: "1255593359",
    name: "Cris",
    w: 640,
    h: 360,
    seconds: 83,
    poster: thumb("2237890986-6631c89f6183fa6eb2bcbceb4fd54395ec4f5e566ff114deb8b6fb17af31e509", 1280),
    theme: "Purpose",
    quote: "Seven days of unstoppable reprogramming of my mind, my emotions, my belief, and my potential.",
    story:
      "For Cris, the seven days were a reminder that age, background and circumstances should never stop anyone from pursuing a meaningful purpose.",
  },
  {
    vimeo: "1255593626",
    name: "Zyra",
    w: 640,
    h: 360,
    seconds: 54,
    poster: thumb("2237891176-aa7e0df0473c8877c3526180b0c82ebf7fbc5e0384b97d285500b4faa64b7ed4", 1280),
    theme: "Learning from home",
    quote: "I made it to day seven. I made it to the graduation.",
    story:
      "A new mom joining from the province, Zyra talks about learning alongside her practice partners and how excited she is to share it with her family.",
  },
  {
    // No transcript on Vimeo yet (2026-12-16): add `quote`, a real `theme` and `story` once there is.
    vimeo: "1255596390",
    name: "Jerome",
    w: 640,
    h: 1138,
    seconds: 153,
    poster: thumb("2237896422-33643a60ad81c7f777a413e3b51920a2aac19aa2474742af34678415d2373a9a", 720),
    focus: "50% 45%",
    theme: "In the room",
    story: "Watch Jerome's video, filmed in the training room.",
  },
  {
    vimeo: "1255596389",
    name: "Aira",
    w: 640,
    h: 1138,
    seconds: 73,
    poster: thumb("2237896433-2aab345039a6360882ef823da3f4df75587c5a0f32ff84b096bb7f50538b2e75", 720),
    focus: "50% 45%",
    theme: "Beginning again",
    quote: "I would say this is also an answered prayer.",
    story:
      "Aira arrived in the middle of rebuilding a career and a life, and talks about wanting to expand again, learning from each person in the room, and creating change that starts with ourselves.",
  },
];

export const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
