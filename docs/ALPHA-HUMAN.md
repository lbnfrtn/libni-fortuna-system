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
| `/alphahumantraining/trainings/nlp-practitioner` | `app/alphahumantraining/trainings/nlp-practitioner/page.tsx` |
| `/alphahumantraining/trainings/hypnotherapy` | `app/alphahumantraining/trainings/hypnotherapy/page.tsx` |
| `/alphahumantraining/about` | `app/alphahumantraining/about/page.tsx` |
| `/alphahumantraining/apply` (`?training=<slug>` preselects) | `app/alphahumantraining/apply/page.tsx` |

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
1. Approve or rewrite every `MINE` line in `config/alpha-human.ts`.
2. Next dates, investment and format (in person / online) for NLP Practitioner and Hypnotherapy, if she wants them shown.
   (Prices would go in `config/offers.ts` only if these become paid checkouts.)
3. Which body certifies the NLP Practitioner, and whether the site may name Tad James Co. / FasTrak™ / ABNLP.
4. Master NLP Practitioner and Speaker Training details, when ready.
5. Real testimonials from Alpha Human graduates (with their permission).
6. A privacy notice for the form (Philippines Data Privacy Act): her own or her lawyer's wording.
7. Larger photos of her teaching (the stage shots are small; largest is 620 px wide).
8. FAQ questions and answers, if she wants an FAQ.
9. Whether to add a link from libni.co's own menu (e.g. under "Work with Me").
10. Whether alphahumantraining.com should forward here (keep the `app`, `send`, `resend._domainkey`
    and `_dmarc` DNS records — the students' app and its email depend on them).
