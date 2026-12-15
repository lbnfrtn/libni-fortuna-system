# Alpha Human Training — libni.co/alphahumantraining

The public pages for **Alpha Human Training and Coaching** (Libni's NLP + hypnotherapy certification
trainings) live inside libni.co, at Libni's request (2026-12-04): *"i'd want it to be libni.co/alphahumantraining"*.

They keep Alpha Human's own brand (Montserrat + DM Sans; Ink / Gold / Cream) and their own header and
footer — no libni.co nav on these pages, and no libni.co nav link points to them yet (Libni to decide).

The students' app stays separate at **app.alphahumantraining.com** (repo `~/alpha-human-app`); the
"Student login" links go there.

## Pages
| URL | File |
| --- | --- |
| `/alphahumantraining` | `app/alphahumantraining/page.tsx` |
| `/alphahumantraining/trainings` | `app/alphahumantraining/trainings/page.tsx` |
| `/alphahumantraining/trainings/nlp-practitioner` | `app/alphahumantraining/trainings/nlp-practitioner/page.tsx` (own layout; words in `config/alpha-human-immersive.ts`) |
| `/alphahumantraining/about` | `app/alphahumantraining/about/page.tsx` |
| `/alphahumantraining/apply` (`?training=<slug>` preselects) | `app/alphahumantraining/apply/page.tsx` |

## The NLP training page (2026-12-15)
Libni sent her own page, "Alpha Human — Immersive NLP Practitioner Training - Website.html", and asked us to
"redo this, curate this beautifully". She chose **Tighten it**: her 22 sections became 11, merged where they
repeated (Is this for you + Who it is for; Three levels + Curriculum + Time Line Therapy in three moves +
What you earn). Her words are kept as written in `config/alpha-human-immersive.ts`; only the lines marked MINE
are ours. Her placeholders are not shown until she sends the real thing (list below).

She also said Hypnotherapy is **"all one training now"**: Home, Trainings, the footer and the Apply form now
show one 7-day Immersive NLP Practitioner Training (with Hypnotherapy and Time Line Therapy) plus the two
interest-list trainings. The old Hypnotherapist Certification page was removed on her yes (2026-12-15); its address redirects to the
NLP page (`next.config.mjs`).

## Training photos (2026-12-15)
From her folder ~/Downloads/NLP ("please use images from here"), resized to 1800 px with camera/location
data stripped, in `public/alphahuman/training/`: `libni-teaching` (trainer, R0021476), `graduates` (What you
earn, IMG_0638 — her pick 2026-12-16; the DSC01274 one-graduate photo removed), `day-teaching` (A day in the room, IMG_0490; was the raised-hand IMG_0484, removed at her request 2026-12-16), and her "Inside the training" trio `room`
(DSC01176), `practice` (R0021338), `demonstration` (IMG_0496). The folder has ~450 photos and ~185 videos.

2026-12-16, from ~/Downloads/NLP/website ("also photos come from here too"): the "Inside the training"
gallery is now 11 photos in even columns (`galleryColumns` in the NLP page): + `welcome` (IMG_0435),
`flipchart` (R0021317 2), `pairs` (R0021434), `online-class` (IMG_0105), `graduation-online` (DSC01250),
`graduation-group` (DSC01256), `graduates` (IMG_0638), `certificates` (R0021485). Captions on these are MINE.
Not used: the Zoom screenshot (shows participants' full names), near-duplicates of photos already in use.
Two graduates' names are readable on their certificates (`graduation-online`, `certificates`).

## Checkout alerts and reminders (2026-12-16)
Libni gets an email (NOTIFY_OWNER_EMAIL, default hello@libni.co) when someone starts checkout, when the
payment page can't open, on every payment, when a link expires unpaid and when an instalment is overdue.
Reply goes straight to the student. Needs RESEND_API_KEY on Vercel.
Fixed: payment reminders were blocked by the "same sequence once in 30 days" rule (weekly payers missed
most of them); overdue letters now carry a fresh link; people who never paid are not called overdue; a
failed payment returns to /pay/<order>, not the welcome page.

## Graduates' video testimonies (2026-12-16)
Libni sent 8 Vimeo videos (Dani, Mykee, Anna, Cris, Zyra, then King = her dad, Jerome, Aira; Jerome's quote waits for a transcript): "can you please add these testimonies!! add a
write up too". `config/alpha-human-testimonies.ts` holds them; `app/components/alpha-human/testimonies.tsx`
shows them ("Seven days, in their own words.") on the NLP page (after Your trainer) and the Alpha Human
home (after the trainer). Quotes are THEIR words from Vimeo's automatic transcripts; themes, write-ups and
the section intro are MINE. Tap a card → the Vimeo player opens full screen (loaded only on tap, dnt=1).
Posters are Vimeo's thumbnails; to change one, change it in Vimeo and update the `poster` link.

## Two ways to join (2026-12-16)
Libni: "online and hybrid are the same". Hybrid is gone everywhere; it is In person or Online
(`AH_FORMATS`). The Online card keeps the Hybrid card's words (live by video, same days, same teaching).

## Photos you can tap (2026-12-16)
Libni: "please put photos so it can be interactive in different areas of the website". One album,
`config/alpha-human-photos.ts` (13 photos, story order). Any photo wrapped in `<PhotoButton id>`
opens it full screen (`app/components/alpha-human/lightbox.tsx`, mounted once in the layout):
swipe / arrows / ← → to move, Esc, ✕ or swipe down to close. Hover zoom on computers.
Where: NLP page (gallery, trainer, A day in the room, What you earn), swipeable `PhotoStrip` on the
Alpha Human home (after the trainings) and on About ("In the training room"), and a photo across the
top of the training card (`Training.photo`). Captions are MINE.

## Photos inside the wordy sections (2026-12-16)
Libni: "add some photos too on some sections so its not wordy!" 14 new photos from ~/Downloads/NLP, placed
with `<Shot id>` (`app/components/alpha-human/shot.tsx`): Start here, each "Use it everywhere" tab, Is this
for you, The idea underneath, each of the three levels, In person / Online, Questions. Tab, level
and format photos are set by `photo` + `photoPos` in `config/alpha-human-immersive.ts`. No words removed.
Libni swapped five of them the same day: she chose R0021395 (the group by candlelight) for Start here, and asked for something "more
professional" than the makeup-table pair, the red mirror, the laptop at the flip chart, and her peace sign. Keep
backgrounds tidy and poses proper. Do not bring those back.
Left out on purpose: photos of people crying or lying in trance, and the Zoom screenshot (shows surnames).

## "American Board certified" (2026-12-16)
Libni: "also emphasize that they are american board certified nlp". Every graduate card carries
"American Board Certified NLP Practitioner"; also in the testimonies intro, the page's facts strip, "What you
earn", the training card and the included list. Text only, no ABNLP/ABH seal. Her certificates (photo
`certificates.jpg`) carry the ABNLP seal on the NLP one and the American Board of Hypnotherapy seal on the
hypnosis one; the seal on the Time Line Therapy one isn't visible there.

## Certification badges + checkout cards (2026-12-16)
- "What you earn" shows a gold arch emblem per certification (`CertEmblem` in
  `app/components/alpha-human/immersive.tsx`; engraved mark `public/alphahuman/alpha-human-symbol-engraved.svg`).
  Inspired by a reference she sent, deliberately in Alpha Human's own shapes; no American Board name or seal on it.
- Checkout: four payment cards in one row; "Best value" ribbon = lowest total (MINE wording).

## Where things are
- **All the words:** `config/alpha-human.ts`. Each item is marked `HER` (Libni's own words, source named)
  or `MINE` (written by Claude — Libni to approve or rewrite).
- **Components:** `app/components/alpha-human/` (header, footer, blocks, training page, apply form, icons).
- **Look:** `app/alphahumantraining/ah.css` + the `--color-ah-*` / `--font-ah-display` tokens in
  `app/globals.css` (`@theme inline`). Fonts are loaded in `app/alphahumantraining/layout.tsx`.
- **Images:** `public/alphahuman/` (logo marks, favicon). Photos and press logos reuse `public/photos` and `public/logos`.

### Styling gotcha
libni.co's `globals.css` styles `h1–h4`, `p`, `a`, `label` and form fields **outside any CSS layer**, so
those rules beat Tailwind classes. Inside `.ah` we roll them back with `all: revert-layer` (bottom of
`ah.css`), and every Alpha Human class is `ah-` prefixed inside `@layer components`. Keep new styles there,
or headings will suddenly turn serif/plum.

## Apply form → admin
`/alphahumantraining/apply` posts to **`/api/alpha-human`** (`app/api/alpha-human/route.ts`, logic in `lib/alphaHuman.ts`):
1. Spam check: hidden `ah_trap` field + under 2 seconds to fill = dropped quietly. 5 posts/hour per IP.
2. Saved in the lead log → **admin → Leads / Pipeline**, offer shown as `alpha-human`, source `alpha-human`,
   detail = the training chosen, tags `lead:alpha-human` + `alpha-human:<training>`.
   Answers (training, "about you", how they heard) are admin-only like every other form.
3. One email to Libni (`NOTIFY_OWNER_EMAIL`, default hello@libni.co), subject
   `Alpha Human enquiry: <training> — <name>`, **reply-to = the person**, so hitting Reply answers them.

Nothing is sent to the person and nobody is enrolled in an email sequence — Libni replies herself.
Training choices come from `TRAININGS` in `config/alpha-human.ts`; closed ones say "(interest list)".

Tests: `test/alphaHuman.test.ts`.

## Checkout (2026-12-15)
`/alphahumantraining/checkout` — every Reserve button on the NLP page (and the sticky bar) leads here.
The buyer picks one of her four options (`config/offers.ts` → `alpha-human-nlp.plans`), gives name,
email, WhatsApp and how they will join (In person / Online), ticks consent, and goes straight to
the Xendit payment page for the first payment (`/api/alpha-human/checkout` → `intakeLead` +
`checkoutWithPlan` in `lib/lead.ts`). Later payments: the daily reminders cron emails a fresh link 3 days
before each one and on the day (weekly plan = every week). After paying: `/welcome/alpha-human-nlp`
(copy in `config/onboarding.ts`, MINE) and the generic "paid-general" letter unless she writes a
`paid:alpha-human-nlp` one in /admin/email. Tested end to end in test mode (weekly plan, ₱11,200 deposit,
27 payments to 15 Jun 2027). The Apply form stays for questions.

## Waiting on Libni
1. Approve or rewrite every `MINE` line in `config/alpha-human.ts`, `config/alpha-human-immersive.ts`
   and the `alpha-human-nlp` welcome page in `config/onboarding.ts` (on the NLP page: the "Choose how you
   would like to pay…" line in the Reserve card, and the FAQ answer "How do I pay and reserve my seat?").
2. **NLP training, from her own page's placeholders:** number of seats, venue details, payment deadline,
   refund policy, and whether the ₱70,000 and the certification are the same for every format
   (in person / online) — shown as one price for now.
   (Price + her 4 payment options given 2026-12-15 → `config/offers.ts`, offer `alpha-human-nlp`, `plans`.
   **When the 2nd Split payment falls is not set by her — it is one month after the first for now.**)
3. Which body certifies each of the three certificates and what each certificate states (her page:
   "ADD ACCREDITATION OR REGISTRATION NOTE"); whether the site may name Tad James Co. / ABNLP / The American
   Board of Hypnotherapy.
4. Three graduate testimonials (name + role, with their permission) for a "From the room" section.
5. Included item 06: "a preparation call or pre-reading before day one" — confirm or drop.
6. A WhatsApp or phone number, and links for a privacy policy, terms and refund policy (her footer).
7. **Speaker Training is off the site** (2026-12-15: "remove speaker training because it's not gonna be
   there"). **The Master NLP Practitioner training is off the site for now**
   (2026-12-15: "dont put the master nlp yet"). Her title stays "Master NLP Practitioner" ("Yes, put it back").
8. Whether to add a link from libni.co's own menu (e.g. under "Work with Me").
9. Whether alphahumantraining.com should forward here (keep the `app`, `send`, `resend._domainkey`
    and `_dmarc` DNS records — the students' app and its email depend on them).
