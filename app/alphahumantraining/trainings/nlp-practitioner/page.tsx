import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CHANNELS, PRESS } from "@/config/alpha-human";
import { IMMERSIVE as P, IMMERSIVE_CHECKOUT, IMMERSIVE_OFFER } from "@/config/alpha-human-immersive";
import { getOffer } from "@/config/offers";
import { peso } from "@/lib/util";
import { Display, Eyebrow } from "@/app/components/alpha-human/blocks";
import { IconArrow, IconCheck, IconPlay } from "@/app/components/alpha-human/icons";
import { CertEmblem, LevelsClimb, StickyReserve, UsesTabs } from "@/app/components/alpha-human/immersive";
import { PhotoButton } from "@/app/components/alpha-human/lightbox";
import { Shot } from "@/app/components/alpha-human/shot";
import { Testimonies } from "@/app/components/alpha-human/testimonies";

export const metadata: Metadata = {
  title: P.name,
  description: P.description,
  openGraph: { title: `${P.name} · Alpha Human`, description: P.description },
};

// The price lives in config/offers.ts only.
/**
 * Split photos into n columns that end level: tallest photos are placed first, each into the
 * shortest column so far; then each column keeps the config order (so graduation sits at the end).
 */
function galleryColumns<T extends { w: number; h: number }>(photos: readonly T[], n: number): T[][] {
  const tall = (ph: T) => ph.h / ph.w + 0.2; // + caption and gap
  const cols: number[][] = Array.from({ length: n }, () => []);
  const height = new Array(n).fill(0);
  const order = photos.map((_, i) => i).sort((x, y) => tall(photos[y]) - tall(photos[x]) || x - y);
  for (const i of order) {
    const c = height.indexOf(Math.min(...height));
    cols[c].push(i);
    height[c] += tall(photos[i]);
  }
  return cols.map((col) => col.sort((x, y) => x - y).map((i) => photos[i]));
}

const PRICE_PHP = getOffer(IMMERSIVE_OFFER)?.pricePHP;
const PRICE = PRICE_PHP ? peso(PRICE_PHP) : null;
/** FAQ answers may say {price}; without a price the sentence is left out. */
const withPrice = (s: string) => (PRICE ? s.replaceAll("{price}", PRICE) : s.replace(/[^.]*\{price\}[^.]*\.\s*/g, ""));

const SPOTIFY = "https://open.spotify.com/show/0RkZ89N1whSGJYEmLIIv1a"; // libni.co config/channels.ts

export default function ImmersiveNlp() {
  const featured = P.trainer.featured.map((f) => PRESS.find((p) => p.file === f)).filter((p) => p !== undefined);
  return (
    <>
      {/* ───────────── HERO ───────────── */}
      <section data-ah-hero className="ah-on-ink relative overflow-hidden bg-ah-ink text-ah-cream">
        <Image
          src="/alphahuman/alpha-human-symbol-gold.svg"
          alt=""
          aria-hidden
          width={271}
          height={312}
          className="pointer-events-none absolute -top-16 -left-48 w-[560px] opacity-[0.045]"
        />
        <div className="ah-wrap relative grid items-end gap-12 pt-12 md:grid-cols-[1.2fr_.8fr] md:gap-14 md:pt-20">
          <div className="md:pb-20">
            <div className="ah-rise">
              <Link href="/alphahumantraining/trainings" className="ah-eyebrow !text-ah-taupe hover:!text-ah-cream">
                ← All trainings
              </Link>
            </div>
            <div className="ah-rise mt-9">
              <Eyebrow>{P.name}</Eyebrow>
            </div>
            <h1 className="ah-display ah-rise ah-rise-2 mt-8 text-[clamp(2.35rem,5.4vw,4.5rem)]">
              <span className="ah-lt">{P.headline[0]}</span>
              <span className="ah-bd">{P.headline[1]}</span>
            </h1>
            <p className="ah-lede ah-rise ah-rise-3 mt-8 max-w-[36rem]">{P.lede}</p>
            <div className="ah-rise ah-rise-4 mt-10 flex flex-wrap gap-4">
              <a href="#reserve" className="ah-btn ah-btn-gold">
                Reserve your seat <IconArrow />
              </a>
              <a href="#levels" className="ah-btn ah-btn-line">
                See the three levels
              </a>
            </div>
          </div>

          <figure className="ah-rise ah-rise-3 relative mx-auto w-full max-w-[400px] md:mx-0 md:justify-self-end">
            <div className="ah-arch relative aspect-[4/5] w-full bg-ah-ink-2">
              <Image
                src="/photos/liberate-libni-table.jpg"
                alt="Libni Fortuna, your trainer"
                fill
                priority
                sizes="(min-width: 768px) 400px, 90vw"
                className="object-cover object-[50%_12%]"
              />
            </div>
            <span aria-hidden className="ah-arch absolute -top-4 -right-4 bottom-10 left-4 border border-ah-gold/40" />
            <figcaption className="flex items-center gap-4 py-5">
              <span className="ah-rule !w-8" />
              <span className="font-ah-display text-[10.5px] font-semibold uppercase tracking-[0.26em] text-ah-soft-gold">
                Taught live by Libni Fortuna
              </span>
            </figcaption>
          </figure>
        </div>

        {/* The cohort, at a glance */}
        <div className="ah-wrap relative">
          <dl className="grid border-t border-white/12 md:grid-cols-3">
            {P.facts.map((f, i) => (
              <div key={f.k} className={`py-7 md:py-9 ${i ? "border-t border-white/12 md:border-t-0 md:border-l md:pl-9" : "md:pr-9"}`}>
                <dt className="font-ah-display text-[17px] font-semibold text-ah-cream">{f.k}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-[#bfb6a8]">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ───────────── MAXIMS ───────────── */}
      <section aria-label="The presuppositions of NLP" className="overflow-hidden border-y border-white/8 bg-ah-ink-2 py-5 text-ah-cream">
        <div className="ah-marquee flex w-max gap-10">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center gap-10">
              {P.maxims.map((m) => (
                <li key={m} className="flex items-center gap-10 whitespace-nowrap font-ah-display text-[17px] font-light text-ah-cream/80 md:text-[19px]">
                  {m}
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-ah-gold" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* ───────────── START HERE: WHAT NLP IS ───────────── */}
      <section className="ah-sec">
        <div className="ah-wrap">
          <div className="grid gap-12 md:grid-cols-2 md:gap-20">
            <div className="md:sticky md:top-28 md:self-start">
              <Eyebrow>{P.start.eyebrow}</Eyebrow>
              <Display lines={["The user manual", "for your own mind."]} className="mt-8 !text-[clamp(2rem,3.7vw,3.1rem)]" />
              <Shot id="small-group" pos="50% 40%" aspect="aspect-[5/4]" corner="left" className="mt-10" />
            </div>
            <div>
              <p className="font-ah-display text-[clamp(1.2rem,2vw,1.5rem)] leading-[1.5] font-light">{P.start.lead}</p>
              {P.start.body.map((b) => (
                <p key={b} className="mt-6 text-[17px] leading-[1.75] text-ah-dark-taupe">
                  {b}
                </p>
              ))}
              <p className="mt-8 border-l-2 border-ah-sand pl-5 text-[14px] leading-relaxed text-ah-taupe">{P.start.note}</p>
            </div>
          </div>

          {/* N · L · P */}
          <ol className="mt-20 grid gap-px bg-ah-sand md:mt-28 md:grid-cols-3">
            {P.start.letters.map((l) => (
              <li key={l.word} className="ah-reveal bg-ah-cream py-8 md:px-10 md:py-4 md:first:pl-0">
                <span aria-hidden className="block font-ah-display text-[88px] leading-[.9] font-extralight text-ah-gold md:text-[112px]">
                  {l.word[0]}
                </span>
                <p className="mt-5 font-ah-display text-[13px] font-semibold uppercase tracking-[0.26em]">{l.word}</p>
                <p className="mt-3 text-[16px] leading-relaxed text-ah-dark-taupe">{l.body}</p>
              </li>
            ))}
          </ol>

          {/* Same event, two different experiences */}
          <figure className="ah-reveal mt-20 md:mt-28">
            <figcaption className="text-center">
              <p className="ah-eyebrow">{P.start.event.title}</p>
              <p className="mx-auto mt-6 max-w-2xl font-ah-display text-[clamp(1.4rem,2.8vw,2.1rem)] leading-snug font-light">
                {P.start.event.prompt}
              </p>
            </figcaption>
            <div className="mt-10 grid md:grid-cols-2">
              <div className="bg-ah-sand/60 p-8 md:p-12">
                <p className="font-ah-display text-[11px] font-semibold uppercase tracking-[0.26em] text-ah-taupe">{P.start.event.a.who}</p>
                <p className="mt-5 font-ah-display text-[clamp(1.3rem,2.4vw,1.75rem)] leading-snug font-semibold">{P.start.event.a.says}</p>
                <p className="mt-4 text-[16px] leading-relaxed text-ah-dark-taupe">{P.start.event.a.feels}</p>
              </div>
              <div className="ah-on-ink bg-ah-ink p-8 text-ah-cream md:p-12">
                <p className="font-ah-display text-[11px] font-semibold uppercase tracking-[0.26em] text-ah-soft-gold">{P.start.event.b.who}</p>
                <p className="mt-5 font-ah-display text-[clamp(1.3rem,2.4vw,1.75rem)] leading-snug font-semibold">{P.start.event.b.says}</p>
                <p className="mt-4 text-[16px] leading-relaxed text-[#d9d2c6]">{P.start.event.b.feels}</p>
              </div>
            </div>
            <p className="mx-auto mt-10 max-w-2xl text-center text-[17px] leading-[1.75] text-ah-dark-taupe">{P.start.event.close}</p>
          </figure>
        </div>
      </section>

      {/* ───────────── WHERE IT SHOWS UP ───────────── */}
      <section className="ah-on-ink bg-ah-ink text-ah-cream">
        <div className="ah-wrap ah-sec">
          <div className="grid gap-8 md:grid-cols-[1.25fr_.75fr] md:items-end md:gap-16">
            <div>
              <Eyebrow>{P.uses.eyebrow}</Eyebrow>
              <Display lines={P.uses.title} className="mt-8" />
            </div>
            <p className="ah-lede max-w-md">{P.uses.lede}</p>
          </div>
          <UsesTabs />
        </div>
      </section>

      {/* ───────────── IS THIS FOR YOU · WHO IT IS FOR ───────────── */}
      <section className="ah-sec">
        <div className="ah-wrap">
          <div className="grid gap-12 md:grid-cols-[.85fr_1.15fr] md:gap-20">
            <div className="md:sticky md:top-28 md:self-start">
              <Eyebrow>{P.forYou.eyebrow}</Eyebrow>
              <h2 className="ah-display ah-h2 mt-8 !text-[clamp(1.85rem,3.6vw,2.75rem)] font-light">
                If you nodded at any of these, <b className="font-bold">this training is for you.</b>
              </h2>
              <div className="mt-10 flex flex-wrap gap-4">
                <a href="#reserve" className="ah-btn ah-btn-ink">
                  Reserve your seat <IconArrow />
                </a>
                <a href="#levels" className="ah-link-arrow self-center">
                  See what you will learn <IconArrow />
                </a>
              </div>
              <Shot id="listening" pos="20% 50%" corner="left" className="mt-12" />
            </div>
            <ul>
              {P.forYou.nods.map((n) => (
                <li key={n} className="ah-reveal flex gap-5 border-b border-ah-sand py-5 font-ah-display text-[clamp(1.05rem,1.6vw,1.2rem)] leading-snug font-light first:border-t">
                  <IconCheck size={20} className="mt-0.5 shrink-0 text-ah-gold" />
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-24 md:mt-32">
            <p className="ah-eyebrow text-center">Who it is for</p>
            <p className="mx-auto mt-6 max-w-2xl text-center font-ah-display text-[clamp(1.4rem,2.6vw,2rem)] leading-snug font-light">
              {P.forYou.whoTitle}
            </p>
            <ul className="mt-12 grid gap-px bg-ah-sand sm:grid-cols-2 lg:grid-cols-4">
              {P.forYou.who.map((w, i) => (
                <li key={w.t} className="ah-reveal bg-ah-paper p-7 md:p-8">
                  <span className="font-ah-display text-[13px] font-semibold tracking-[0.2em] text-ah-bronze">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-6 font-ah-display text-[18px] leading-snug font-semibold">{w.t}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ah-dark-taupe">{w.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────────── THE METHOD ───────────── */}
      <section className="ah-sec bg-ah-sand/45">
        <div className="ah-wrap">
          <div className="grid items-center gap-14 md:grid-cols-[.7fr_1.3fr] md:gap-20">
            <ThreePlaces />
            <div>
              <Eyebrow>{P.method.eyebrow}</Eyebrow>
              <Display lines={["Change that holds happens", "in three places at once."]} className="mt-8 !text-[clamp(1.8rem,3.1vw,2.6rem)]" />
              <ol className="mt-12">
                {P.method.pillars.map((p, i) => (
                  <li key={p.t} className="ah-reveal grid grid-cols-[3rem_1fr] border-t border-ah-taupe/25 py-6">
                    <span className="font-ah-display text-[13px] font-semibold tracking-[0.2em] text-ah-bronze">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="font-ah-display text-[20px] font-semibold">{p.t}</h3>
                      <p className="mt-2 text-[16px] leading-relaxed text-ah-dark-taupe">{p.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── THE IDEA UNDERNEATH ───────────── */}
      <section className="ah-sec">
        <div className="ah-wrap">
          <Eyebrow>{P.method.ideaEyebrow}</Eyebrow>
          <Display lines={P.method.ideaTitle} className="mt-8" />
          <div className="mt-10 grid items-center gap-10 md:mt-14 md:grid-cols-2 md:gap-16 lg:gap-20">
            <Shot id="class-skyline" pos="50% 60%" corner="left" className="ah-reveal" />
            <div>
              {P.method.idea.map((t, i) => (
                <p key={t} className={`text-[17px] leading-[1.75] text-ah-dark-taupe md:text-[18px] ${i ? "mt-7" : ""}`}>
                  {t}
                </p>
              ))}
            </div>
          </div>
          <ol className="relative mt-16 grid gap-10 md:mt-20 md:grid-cols-4 md:gap-8">
            <span aria-hidden className="absolute top-[7px] right-[12%] left-[1%] hidden h-px bg-ah-gold/60 md:block" />
            <span aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px bg-ah-gold/60 md:hidden" />
            {P.method.steps.map((s, i) => (
              <li key={s.t} className="ah-reveal relative pl-10 md:pl-0">
                <span
                  aria-hidden
                  className={`absolute top-0 left-0 block h-[15px] w-[15px] rounded-full border border-ah-gold ${i === 3 ? "bg-ah-gold" : "bg-ah-cream"}`}
                />
                <p className="font-ah-display text-[12px] font-semibold uppercase tracking-[0.22em] text-ah-bronze md:mt-9">
                  {i + 1} · {s.t}
                </p>
                <p className="mt-3 text-[16px] leading-relaxed text-ah-dark-taupe">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── THE THREE LEVELS ───────────── */}
      <section id="levels" className="ah-on-ink scroll-mt-20 bg-ah-ink text-ah-cream">
        <div className="ah-wrap ah-sec">
          <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:items-end md:gap-20">
            <div>
              <Eyebrow>{P.levels.eyebrow}</Eyebrow>
              <Display lines={P.levels.title} className="mt-8" />
            </div>
            <p className="ah-lede max-w-md">{P.levels.lede}</p>
          </div>
          <LevelsClimb />

          <div className="mt-20 grid items-center gap-12 md:mt-28 md:grid-cols-[1.15fr_.85fr] md:gap-20">
            <div>
              <p className="ah-eyebrow">What you earn</p>
              <Display lines={P.levels.earnTitle} className="mt-6 !text-[clamp(2rem,4vw,3.3rem)]" />
              <p className="mt-6 max-w-lg text-[15.5px] leading-relaxed text-[#bfb6a8]">{P.reserve.certs}</p>
            </div>
            <figure className="ah-reveal relative mx-auto w-full max-w-[380px]">
              <PhotoButton id="graduates" className="aspect-[4/5]">
                <Image
                  src="/alphahuman/training/graduates.jpg"
                  alt="Graduates holding up their certificates, with Libni behind them and a classmate joining on a laptop"
                  fill
                  sizes="(min-width: 768px) 380px, 90vw"
                  className="object-cover object-[50%_62%]"
                />
              </PhotoButton>
              <span aria-hidden className="absolute -right-4 -bottom-4 h-20 w-20 border-r border-b border-ah-gold" />
            </figure>
          </div>

          <ol className="mt-20 grid gap-16 md:mt-24 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/10">
            {P.levels.list.map((l) => (
              <li key={l.title} className="ah-reveal flex flex-col items-center text-center md:px-8 lg:px-12">
                <CertEmblem label={l.badge} className="w-[184px] drop-shadow-[0_22px_34px_rgba(0,0,0,.45)] md:w-[212px]" />
                <span aria-hidden className="mt-9 h-[2px] w-9 bg-ah-gold" />
                <p className="mt-5 font-ah-display text-[11px] font-semibold tracking-[0.2em] text-ah-soft-gold uppercase">{P.levels.earnTag}</p>
                <h3 className="mt-3 font-ah-display text-[clamp(1.45rem,2.1vw,1.8rem)] leading-tight font-light">{l.certName}</h3>
                <p className="mt-4 max-w-[30ch] text-[15.5px] leading-relaxed text-[#bfb6a8]">{l.cert}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── YOUR TRAINER ───────────── */}
      <section className="ah-sec">
        <div className="ah-wrap grid items-center gap-14 md:grid-cols-[.85fr_1.15fr] md:gap-24">
          <div className="ah-reveal relative mx-auto w-full max-w-[440px]">
            <PhotoButton id="libni-teaching" className="aspect-[773/1080] bg-ah-sand">
              <Image
                src="/alphahuman/training/libni-teaching.jpg"
                alt="Libni laughing with the room while teaching the Immersive NLP Practitioner Training"
                fill
                sizes="(min-width: 768px) 440px, 90vw"
                className="object-cover object-[50%_35%]"
              />
            </PhotoButton>
            <span aria-hidden className="absolute -top-5 -right-5 h-28 w-28 border-t border-r border-ah-gold" />
          </div>
          <div className="ah-reveal">
            <Eyebrow>{P.trainer.eyebrow}</Eyebrow>
            <Display lines={["Libni", "Fortuna"]} className="mt-8" />
            <p className="mt-7 font-ah-display text-[11px] leading-[2] font-semibold uppercase tracking-[0.2em] text-ah-bronze">
              {P.trainer.roles}
            </p>
            {P.trainer.body.map((b) => (
              <p key={b} className="mt-6 text-[17px] leading-[1.75] text-ah-dark-taupe">
                {b}
              </p>
            ))}
            <p className="ah-eyebrow mt-10 !text-ah-taupe">Featured in</p>
            <ul className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-5">
              {featured.map((p) => (
                <li key={p.file}>
                  <Image src={`/logos/${p.file}.png`} alt={p.name} width={240} height={80} className="ah-press-logo w-auto" style={{ height: Math.round(p.h * 0.85) }} />
                </li>
              ))}
              <li className="font-ah-display text-[12px] font-semibold uppercase tracking-[0.18em] text-ah-taupe">Women’s Fitness Asia</li>
            </ul>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-5">
              <a href={CHANNELS.tedx} target="_blank" rel="noopener noreferrer" className="ah-link-arrow">
                <IconPlay size={16} /> Watch the TEDx talk
              </a>
              <a href={SPOTIFY} target="_blank" rel="noopener noreferrer" className="ah-link-arrow">
                Listen to the podcast <IconArrow />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── IN THEIR OWN WORDS (graduates' videos) ───────────── */}
      <Testimonies cta={{ href: IMMERSIVE_CHECKOUT, label: "Reserve your seat" }} />

      {/* ───────────── HOW YOU WILL BE TAUGHT ───────────── */}
      <section className="ah-sec bg-ah-sand/45">
        <div className="ah-wrap">
          <div className="mx-auto max-w-2xl text-center">
            <p className="ah-eyebrow">{P.teaching.eyebrow}</p>
            <h2 className="ah-display ah-h2 mt-8">
              <span className="ah-bd">{P.teaching.title}</span>
            </h2>
            <p className="ah-lede mt-6">{P.teaching.lede}</p>
          </div>

          {/* The five-beat arc */}
          <div className="relative mt-16 md:mt-20">
            <svg viewBox="0 0 1000 120" aria-hidden className="hidden w-full text-ah-gold md:block">
              <path d="M10 110 Q500 -90 990 110" fill="none" stroke="currentColor" strokeWidth="1" />
              {[
                [108, 74],
                [304, 26],
                [500, 10],
                [696, 26],
                [892, 74],
              ].map(([x, y], i) => (
                <circle key={x} cx={x} cy={y} r="6" fill={i === 4 ? "currentColor" : "#f3eee5"} stroke="currentColor" strokeWidth="1" />
              ))}
            </svg>
            <ol className="grid gap-8 md:-mt-4 md:grid-cols-5 md:gap-6">
              {P.teaching.beats.map((b, i) => (
                <li key={b.t} className="ah-reveal border-t border-ah-taupe/25 pt-5 md:border-0 md:pt-0 md:text-center">
                  <span className="font-ah-display text-[12px] font-semibold tracking-[0.22em] text-ah-bronze">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 font-ah-display text-[21px] font-semibold">{b.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ah-dark-taupe">{b.d}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* A day in the room */}
          <div className="mt-24 grid gap-14 md:mt-32 md:grid-cols-[.9fr_1.1fr] md:gap-20">
            <div>
              <Eyebrow>{P.teaching.dayEyebrow}</Eyebrow>
              <h2 className="ah-display mt-8 text-[clamp(1.85rem,3.6vw,2.75rem)] font-light">
                Eight until six, <b className="font-bold">never just listening.</b>
              </h2>
              <p className="mt-6 text-[17px] leading-[1.75] text-ah-dark-taupe">{P.teaching.dayLede}</p>
              <figure className="relative mt-10 hidden max-w-[460px] md:block">
                <PhotoButton id="day-teaching" className="aspect-[4/5]">
                  <Image src="/alphahuman/training/day-teaching.jpg" alt="Libni teaching from the front of the room by the windows while the class listens" fill sizes="460px" className="object-cover object-[50%_55%]" />
                </PhotoButton>
                <span aria-hidden className="absolute -bottom-4 -left-4 h-20 w-20 border-b border-l border-ah-gold" />
              </figure>
            </div>
            <ol>
              {P.teaching.day.map((d) => (
                <li key={d.time} className="ah-reveal grid grid-cols-[4.5rem_1fr] gap-4 border-t border-ah-taupe/25 py-6 md:grid-cols-[6rem_1fr]">
                  <span className="font-ah-display text-[clamp(1.35rem,2.4vw,1.85rem)] leading-none font-extralight text-ah-bronze">{d.time}</span>
                  <div>
                    <h3 className="font-ah-display text-[18px] font-semibold">{d.t}</h3>
                    <p className="mt-1.5 text-[15.5px] leading-relaxed text-ah-dark-taupe">{d.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ───────────── INSIDE THE TRAINING ───────────── */}
      <section className="ah-sec">
        <div className="ah-wrap">
          <Eyebrow>{P.inside.eyebrow}</Eyebrow>
          <Display lines={P.inside.title} className="mt-8" />
          {/* Even columns: each photo goes to the shortest column so far (2 on phones, 3 on computers). */}
          {([
            [2, "mt-14 flex gap-3 md:hidden"],
            [3, "mt-16 hidden gap-6 md:flex"],
          ] as const).map(([n, cls]) => (
            <div key={n} className={cls}>
              {galleryColumns(P.inside.photos, n).map((col, c) => (
                <div key={c} className="flex min-w-0 flex-1 flex-col gap-6 md:gap-9">
                  {col.map((ph) => (
                    <figure key={ph.src} className="ah-reveal">
                      <PhotoButton id={ph.id} className="bg-ah-sand">
                        <Image
                          src={ph.src}
                          alt={ph.alt}
                          width={ph.w}
                          height={ph.h}
                          sizes={n === 3 ? "(min-width: 1200px) 360px, 30vw" : "48vw"}
                          className="h-auto w-full"
                        />
                      </PhotoButton>
                      <figcaption className="mt-2.5 font-ah-display text-[10px] leading-snug font-semibold uppercase tracking-[0.18em] text-ah-taupe md:mt-3 md:text-[11px] md:tracking-[0.2em]">
                        {ph.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ───────────── HOW TO JOIN · INCLUDED · RESERVE ───────────── */}
      <section className="ah-on-ink bg-ah-ink text-ah-cream">
        <div className="ah-wrap ah-sec">
          <Eyebrow>{P.join.eyebrow}</Eyebrow>
          <Display lines={P.join.title} className="mt-8" />
          <ul className="mt-14 grid gap-14 md:grid-cols-2 md:gap-10 lg:gap-14">
            {P.join.formats.map((f) => (
              <li key={f.t} className="ah-reveal">
                <Shot id={f.photo} pos={f.photoPos} sizes="(min-width: 768px) 540px, 92vw" />
                <div className="mt-8">
                  <FormatIcon online={f.t === "Online"} />
                </div>
                <p className="ah-eyebrow mt-6">{f.kicker}</p>
                <h3 className="mt-3 font-ah-display text-[24px] font-semibold">{f.t}</h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-[#bfb6a8]">{f.d}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-[14px] text-ah-taupe">{P.join.hoursNote}</p>

          <div className="mt-20 grid gap-14 md:mt-28 md:grid-cols-[1.05fr_.95fr] md:gap-16">
            <div>
              <Eyebrow>{P.join.includedEyebrow}</Eyebrow>
              <h2 className="ah-display mt-8 text-[clamp(1.75rem,3.2vw,2.5rem)] font-light">{P.join.includedTitle}</h2>
              <p className="mt-6 max-w-lg text-[16px] leading-[1.75] text-[#bfb6a8]">{P.join.includedLede}</p>
              <ol className="mt-10">
                {P.join.included.map((x, i) => (
                  <li key={x} className="grid grid-cols-[2.75rem_1fr] border-t border-white/12 py-5 text-[16px] leading-relaxed">
                    <span className="font-ah-display text-[13px] font-semibold tracking-[0.16em] text-ah-gold">{String(i + 1).padStart(2, "0")}</span>
                    <span>{x}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Reserve card */}
            <aside id="reserve" data-ah-quiet className="ah-on-cream scroll-mt-24 self-start bg-ah-cream p-7 text-ah-ink sm:p-10">
              <p className="ah-eyebrow">{P.reserve.eyebrow}</p>
              <p className="mt-7 font-ah-display text-[12px] font-semibold uppercase tracking-[0.2em] text-ah-taupe">Next cohort</p>
              <p className="mt-2 font-ah-display text-[clamp(1.75rem,3vw,2.3rem)] leading-tight font-semibold">{P.cohort.dates}</p>
              <dl className="mt-7 text-[15px]">
                {[
                  ["Where", P.cohort.place],
                  ["Format", P.cohort.formats],
                  ...(PRICE ? [["Investment", PRICE]] : []),
                  ["Ways to pay", P.reserve.ways],
                  ["Every day", P.cohort.hours],
                  ["Seats", P.cohort.seats],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[6.75rem_1fr] gap-3 border-t border-ah-sand py-3.5">
                    <dt className="font-ah-display text-[11px] font-semibold uppercase tracking-[0.18em] text-ah-taupe">{k}</dt>
                    <dd className={k === "Investment" ? "font-ah-display text-[17px] font-semibold" : undefined}>{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-[15px] leading-relaxed text-ah-dark-taupe">{P.reserve.howTo}</p>
              <Link href={IMMERSIVE_CHECKOUT} className="ah-btn ah-btn-ink mt-8 w-full">
                Reserve your seat <IconArrow />
              </Link>
              <a href={P.close.mailto} className="mt-5 block text-center text-[14px] text-ah-dark-taupe underline decoration-ah-gold underline-offset-4 hover:text-ah-ink">
                Have a question first? Write to us
              </a>
              <p className="mt-6 border-t border-ah-sand pt-5 text-center text-[13px] text-ah-taupe">{P.cohort.later}</p>
            </aside>
          </div>
        </div>
      </section>

      {/* ───────────── QUESTIONS ───────────── */}
      <section className="ah-sec">
        <div className="ah-wrap grid gap-12 md:grid-cols-[.8fr_1.2fr] md:gap-20">
          <div className="md:sticky md:top-28 md:self-start">
            <Eyebrow>{P.faq.eyebrow}</Eyebrow>
            <h2 className="ah-display mt-8 text-[clamp(1.75rem,3vw,2.4rem)] font-light">
              Things people ask <b className="font-bold">before they say yes.</b>
            </h2>
            <Shot id="libni-smiling" pos="50% 26%" aspect="aspect-[3/2] md:aspect-[4/5]" corner="left" sizes="(min-width: 768px) 420px, 92vw" className="mt-10" />
          </div>
          <div className="border-t border-ah-sand">
            {P.faq.items.map((f, i) => (
              <details key={f.q} className="group border-b border-ah-sand" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-ah-display text-[17px] font-semibold [&::-webkit-details-marker]:hidden md:text-[18px]">
                  {f.q}
                  <span aria-hidden className="relative h-4 w-4 shrink-0 text-ah-bronze transition-transform duration-300 group-open:rotate-45">
                    <span className="absolute top-1/2 left-0 h-px w-4 bg-current" />
                    <span className="absolute top-0 left-1/2 h-4 w-px bg-current" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-7 text-[16px] leading-[1.75] text-ah-dark-taupe">{withPrice(f.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── CLOSE ───────────── */}
      <section data-ah-quiet className="ah-on-ink relative overflow-hidden bg-ah-ink text-ah-cream">
        <Image
          src="/alphahuman/alpha-human-symbol-gold.svg"
          alt=""
          aria-hidden
          width={271}
          height={312}
          className="pointer-events-none absolute -right-24 -bottom-24 w-[420px] opacity-[0.07] md:w-[560px]"
        />
        <div className="ah-wrap ah-sec relative">
          <div className="max-w-3xl">
            <Eyebrow>{P.cohort.dates}</Eyebrow>
            <h2 className="ah-display ah-h2 mt-8">
              <span className="ah-bd">{P.close.title}</span>
            </h2>
            <p className="ah-lede mt-8 max-w-xl">{P.close.lede}</p>
            <div className="mt-11 flex flex-wrap gap-4">
              <Link href={IMMERSIVE_CHECKOUT} className="ah-btn ah-btn-gold">
                Reserve your seat <IconArrow />
              </Link>
              <a href={P.close.mailto} className="ah-btn ah-btn-line">
                Ask a question
              </a>
            </div>
            <p className="mt-10 text-[14px] text-ah-taupe">
              Or write to <a href={`mailto:${P.close.email}`} className="text-ah-soft-gold underline underline-offset-4">{P.close.email}</a>
            </p>
            <p className="mt-16 font-ah-display text-[11px] font-semibold uppercase tracking-[0.3em] text-ah-taupe">{P.tagline}</p>
          </div>
        </div>
      </section>

      <StickyReserve />
    </>
  );
}

/** Mind · Nervous system · Meaning, drawn as three overlapping circles. */
function ThreePlaces() {
  return (
    <figure className="ah-reveal mx-auto w-full max-w-[380px]">
      <svg viewBox="0 0 320 300" role="img" aria-label="Mind, nervous system and meaning overlap" className="w-full text-ah-gold">
        <circle cx="160" cy="104" r="88" fill="currentColor" fillOpacity="0.07" stroke="currentColor" strokeWidth="1" />
        <circle cx="111" cy="190" r="88" fill="currentColor" fillOpacity="0.07" stroke="currentColor" strokeWidth="1" />
        <circle cx="209" cy="190" r="88" fill="currentColor" fillOpacity="0.07" stroke="currentColor" strokeWidth="1" />
        <circle cx="160" cy="160" r="5" fill="#171717" />
        <g fill="#171717" fontFamily="var(--font-ah-mont)" fontSize="12" fontWeight="600" letterSpacing="2.6" textAnchor="middle">
          <text x="160" y="62">MIND</text>
          <text x="86" y="230">NERVOUS</text>
          <text x="86" y="246">SYSTEM</text>
          <text x="234" y="238">MEANING</text>
        </g>
      </svg>
    </figure>
  );
}

function FormatIcon({ online }: { online: boolean }) {
  const common = { width: 40, height: 40, viewBox: "0 0 40 40", fill: "none", "aria-hidden": true, className: "text-ah-gold" } as const;
  if (!online)
    return (
      <svg {...common}>
        <circle cx="14" cy="13" r="5" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="27" cy="13" r="5" stroke="currentColor" strokeWidth="1.3" />
        <path d="M5 33c0-5 4-9 9-9s9 4 9 9M18 33c0-5 4-9 9-9s9 4 9 9" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    );
  return (
    <svg {...common}>
      <rect x="5" y="8" width="30" height="20" stroke="currentColor" strokeWidth="1.3" />
      <path d="M15 33h10M20 28v5" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="20" cy="18" r="3.5" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}
