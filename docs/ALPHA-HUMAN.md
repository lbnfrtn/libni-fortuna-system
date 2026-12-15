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
data stripped, in `public/alphahuman/training/`: `libni-teaching` (trainer, R0021476), `graduation` (What you
earn, DSC01274), `libni-day` (A day in the room, IMG_0484), and her "Inside the training" trio `room`
(DSC01176), `practice` (R0021338), `demonstration` (IMG_0496). The folder has ~450 photos and ~185 videos.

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

## Waiting on Libni
1. Approve or rewrite every `MINE` line in `config/alpha-human.ts` and `config/alpha-human-immersive.ts`
   (on the NLP page: the "Send us your details…" line in the Reserve card, and the FAQ answer
   "How do I pay and reserve my seat?").
2. **NLP training, from her own page's placeholders:** number of seats, venue details, payment link +
   payment methods + payment deadline, refund policy, and whether the ₱70,000 and the certification are
   the same for every format (in person / hybrid / online) — shown as one price for now.
   (Price given 2026-12-15: "the price is 70,000" → `config/offers.ts`, offer `alpha-human-nlp`, which
   also lets the Payment Desk send a ₱70,000 link. Instalments/deposit left off until she says.)
3. Which body certifies each of the three certificates and what each certificate states (her page:
   "ADD ACCREDITATION OR REGISTRATION NOTE"); whether the site may name Tad James Co. / ABNLP / The American
   Board of Hypnotherapy.
4. Three graduate testimonials (name + role, with their permission) for a "From the room" section.
5. Included item 06: "a preparation call or pre-reading before day one" — confirm or drop.
6. A WhatsApp or phone number, and links for a privacy policy, terms and refund policy (her footer).
7. Speaker Training details, when ready. **The Master NLP Practitioner training is off the site for now**
   (2026-12-15: "dont put the master nlp yet"). Her title stays "Master NLP Practitioner" ("Yes, put it back").
8. Whether to add a link from libni.co's own menu (e.g. under "Work with Me").
9. Whether alphahumantraining.com should forward here (keep the `app`, `send`, `resend._domainkey`
    and `_dmarc` DNS records — the students' app and its email depend on them).
